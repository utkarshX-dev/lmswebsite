import {
  FaArrowLeft,
  FaLock,
  FaPlayCircle,
  FaUsers,
  FaStar,
  FaShareAlt,
  FaCheckCircle,
  FaUserGraduate,
  FaLaptopCode,
  FaInfinity,
  FaClock,
  FaCertificate,
} from "react-icons/fa";
import { MdNotStarted, MdVideoLibrary } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { setSelectedCourse } from "../redux/courseSlice";
import { setUserData } from "../redux/userSlice";
import fallBackImg from "../assets/empty.jpg";
import axios from "axios";
import { serverUrl } from "../App.jsx";
import { ClipLoader } from "react-spinners";
import Card from "../components/Card.jsx";
import { toast } from "react-toastify";


// Helper to safely extract ID string whether it's an object or string
const getSafeId = (item) => {
  if (!item) return null;
  if (typeof item === 'string') return item;
  if (typeof item === 'object' && item._id) return item._id;
  return item.toString();
};

function ViewCourse() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const dispatch = useDispatch();

  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [creatorData, setCreatorData] = useState(null);
  const [creatorCourses, setCreatorCourses] = useState([]);

  const userData = useSelector((state) => state.user);
  const { courseData, selectedCourse } = useSelector((state) => state.course);
  const { reviewData } = useSelector((state) => state.review);
  const [isEnrolled, setIsEnrolled] = useState(false);

  // Robust Enrollment Check
  useEffect(() => {
    if (!selectedCourse || !userData?.userData?._id) return;

    const enrolled =
      selectedCourse.enrolledStudents?.some(
        (id) => getSafeId(id) === getSafeId(userData.userData._id)
      ) || userData.userData._id === selectedCourse.creator;

    setIsEnrolled(enrolled);
  }, [selectedCourse, userData]);

  const handleShareCourse = async () => {
    const shareUrl = `${window.location.origin}/view-course/${selectedCourse._id}`;
    if (navigator.share && window.isSecureContext) {
      try {
        await navigator.share({
          title: selectedCourse.title,
          text: `Check out this course: ${selectedCourse.title}`,
          url: shareUrl,
        });
      } catch {
        console.log("Share cancelled");
      }
    } else {
      await navigator.clipboard.writeText(shareUrl);
      toast.success("Link copied!");
    }
  };

  const handleSubmitReview = async () => {
    if (reviewText.trim().length === 0) {
      return toast.error("Review text cannot be empty");
    }
    try {
      const formData = {
        courseId: selectedCourse._id,
        rating,
        comment: reviewText,
      };
      setSubmitting(true);
      const res = await axios.post(
        `${serverUrl}/review/add-review`,
        formData,
        { withCredentials: true }
      );
      console.log(res.data);
      toast.success("Review submitted successfully");
      setRating(5);
      setReviewText("");
      setSubmitting(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to submit review");
      setSubmitting(false);
    }
  };

  useEffect(() => {
    if (!courseData?.length) return;
    const course = courseData.find((c) => c._id === courseId);
    if (course) dispatch(setSelectedCourse(course));
  }, [courseData, courseId, dispatch]);

  useEffect(() => {
    if (!selectedCourse?.creator) return;
    const fetchCreator = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/course/creator/${selectedCourse.creator}`
        );
        setCreatorData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCreator();
  }, [selectedCourse?.creator]);

  useEffect(() => {
    if (!selectedCourse?.creator) return;
    const fetchCreatorCourses = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/course/creator/${selectedCourse.creator}/courses`
        );
        setCreatorCourses(
          res.data.filter((c) => c._id !== selectedCourse._id)
        );
      } catch (err) {
        console.error(err);
      }
    };
    fetchCreatorCourses();
  }, [selectedCourse?.creator, selectedCourse?._id]);

  const handleEnroll = async (courseId) => {
    if (!userData.userData) return toast.error("Please login to enroll");

    try {
      const userId = userData.userData._id;
      const order = await axios.post(
        `${serverUrl}/order/create-order`,
        { courseId, userId },
        { withCredentials: true }
      );

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: order.data.amount,
        currency: 'INR',
        name: 'Vincentra Courses',
        description: 'Course Enrollment',
        order_id: order.data.id,
        handler: async function (response) {
          try {
            await axios.post(
              `${serverUrl}/order/verify-payment`,
              { ...response, userId, courseId },
              { withCredentials: true }
            );

            toast.success("Enrollment successful!");

            // Immediate UI update
            setIsEnrolled(true);

            // Update user data in Redux
            const userRes = await axios.get(
              `${serverUrl}/user/getcurrentuser`,
              { withCredentials: true }
            );
            dispatch(setUserData(userRes.data));

            // 🔥 FIX: Update selectedCourse with fresh enrollment data
            // Option 1: Fetch updated course from server (recommended)
            try {
              const courseRes = await axios.get(
                `${serverUrl}/course/${courseId}`,
                { withCredentials: true }
              );
              dispatch(setSelectedCourse(courseRes.data));
            } catch (err) {
              // Option 2: Update Redux directly if fetch fails
              console.warn("Could not fetch updated course, updating locally:", err);
              dispatch(setSelectedCourse({
                ...selectedCourse,
                enrolledStudents: [...selectedCourse.enrolledStudents, userId]
              }));
            }

          } catch (error) {
            toast.error("Payment verification failed.");
            console.error(error);
            // Revert UI on failure
            setIsEnrolled(false);
          }
        },
      };
      const rzp1 = new window.Razorpay(options);
      rzp1.open();
    } catch (error) {
      console.error(error);
      toast.error("Enrollment failed");
    }
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [courseId]);


  const calculateAverageRating = (reviews) => {
    if (!reviews || reviews.length === 0) return 0;
    const total = reviews.reduce((sum, review) => sum + review.rating, 0);
    return (total / reviews.length).toFixed(1);
  }
  const courseReviews = reviewData?.filter(
    (review) => review.course === selectedCourse?._id
  );
  const averageRating = calculateAverageRating(courseReviews);
  if (!selectedCourse) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 space-y-12">
        <FaArrowLeft
          className="text-gray-500 w-6 h-6 cursor-pointer hover:text-black"
          onClick={() => navigate("/")}
        />

        <div className="flex flex-col md:flex-row gap-8">
          <img
            src={selectedCourse.thumbnail || fallBackImg}
            alt={selectedCourse.title}
            className="w-full md:w-1/2 h-[320px] rounded-xl object-contain bg-gray-100"
          />

          <div className="flex-1 space-y-4">
            <h1 className="text-3xl font-bold">{selectedCourse.title}</h1>
            <p className="text-gray-600">{selectedCourse.subTitle}</p>

            {creatorData && (
              <div className="flex items-center gap-3">
                <span className="font-medium text-lg">
                  Instructor: {creatorData.name}{userData.userData?._id === selectedCourse?.creator ? " (You)" : ""}
                </span>
                <img
                  src={creatorData.photoURL || fallBackImg}
                  alt={creatorData.name}
                  className="w-9 h-9 rounded-full object-cover border"
                />
              </div>
            )}

            <div className="flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                {selectedCourse.category}
              </span>
              <span className="px-3 py-1 bg-gray-100 rounded-full text-sm">
                {selectedCourse.level}
              </span>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-3xl font-semibold">
                ₹ {selectedCourse.price}
              </span>
              <span className="line-through text-gray-400 text-sm">₹5000</span>
            </div>

            <div className="flex gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-1">
                <MdVideoLibrary />
                {selectedCourse.lectures.length} Lectures
              </div>
              <div className="flex items-center gap-1">
                <FaUsers />
                {selectedCourse.enrolledStudents.length} Enrolled
              </div>
              <div className="flex items-center gap-1 text-sm text-gray-700">
                <span className="font-semibold">{averageRating}</span>
                <FaStar className="text-yellow-500" />
                <span className="text-gray-500">
                  ({courseReviews.length}{" "}
                  {courseReviews.length === 1 ? "Review" : "Reviews"})
                </span>
              </div>
            </div>

            <div className="flex gap-4 items-center">
              <div className="flex gap-4 items-center">
                {isEnrolled || userData.userData?._id === selectedCourse?.creator ? (
                  <button
                    className="group flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white font-semibold px-7 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 hover:scale-[1.02]"
                    onClick={() => navigate(`/view-lecture/${selectedCourse._id}`)}
                  >
                    Watch Now
                    <MdNotStarted size={24} className="text-white group-hover:scale-110 transition-transform" />
                  </button>
                ) : (
                  <button
                    className="group flex items-center gap-2 bg-black text-white px-7 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:bg-gray-900 hover:scale-[1.02]"
                    onClick={() => handleEnroll(selectedCourse._id)}
                  >
                    Enroll Now
                    <FaLock size={18} className="text-gray-300 group-hover:text-white transition-colors" />
                  </button>
                )}
              </div>

              <button
                onClick={handleShareCourse}
                className="flex items-center gap-2 px-4 py-2 border rounded-lg hover:bg-gray-100"
              >
                <FaShareAlt />
                Share
              </button>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">About this course</h2>
          <p className="text-gray-700">{selectedCourse.description}</p>
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-3">This course includes</h3>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
            <li className="flex items-center gap-2"><FaCheckCircle className="text-green-600" /> No prerequisites required</li>
            <li className="flex items-center gap-2"><FaUserGraduate className="text-blue-600" /> Learn from industry experts</li>
            <li className="flex items-center gap-2"><FaLaptopCode className="text-purple-600" /> Hands-on projects</li>
            <li className="flex items-center gap-2"><FaInfinity className="text-orange-600" /> Lifetime access</li>
            <li className="flex items-center gap-2"><FaClock className="text-teal-600" /> Learn at your own pace</li>
            <li className="flex items-center gap-2"><FaCertificate className="text-yellow-600" /> Certificate of completion</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">Course Curriculum</h2>
          <div className="space-y-3">
            {selectedCourse.lectures.map((lecture, index) => (
              <div key={lecture._id} className="flex items-center justify-between p-4 border rounded-lg">
                <span>{index + 1}. {lecture.lectureTitle}</span>
                {lecture.isPreviewFree || isEnrolled ? (
                  <a href={lecture.videoUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1 text-green-600">
                    <FaPlayCircle /> Preview
                  </a>
                ) : (
                  <span className="flex items-center gap-1 text-gray-400"><FaLock /> Locked</span>
                )}
              </div>
            ))}
            {selectedCourse.lectures.length === 0 && <p className="text-gray-500">No lectures available.</p>}
          </div>
        </div>

        <div className="border-t pt-6">
          <h2 className="text-xl font-semibold mb-3">Write a review</h2>
          <div className="flex gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                className={`cursor-pointer text-xl ${star <= (hoverRating || rating) ? "text-yellow-500" : "text-gray-300"}`}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
              />
            ))}
          </div>
          <textarea
            rows="4"
            className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            placeholder="Share your experience..."
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
          />
          <button
            onClick={handleSubmitReview}
            disabled={submitting}
            className={`mt-3 px-6 py-2 rounded-lg text-white ${submitting ? "bg-gray-400" : "bg-black hover:bg-gray-800"}`}
          >
            {submitting ? <ClipLoader size={20} color="#fff" /> : "Submit Review"}
          </button>
        </div>

        <div className="border-t pt-8">
          <h2 className="text-2xl font-semibold mb-6">
            Student Reviews ({courseReviews.length})
          </h2>

          {courseReviews.length === 0 ? (
            <p className="text-gray-500">No reviews yet. Be the first to review!</p>
          ) : (
            <div className="space-y-6">
              {courseReviews.map((review) => (
                <div
                  key={review._id}
                  className="p-5 border rounded-xl bg-gray-50"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <img
                      src={review.user?.photoUrl || fallBackImg}
                      alt={review.user?.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />

                    <div>
                      <p className="font-semibold">{review.user?.name}</p>
                      <p className="text-xs text-gray-500">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mb-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <FaStar
                        key={star}
                        className={`text-sm ${star <= review.rating
                          ? "text-yellow-500"
                          : "text-gray-300"
                          }`}
                      />
                    ))}
                  </div>

                  <p className="text-gray-700 text-sm">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>


        {creatorCourses.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-6">More courses by {creatorData?.name}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {creatorCourses.map((course) => (
                <Card
                  key={course._id}
                  id={course._id}
                  thumbnail={course.thumbnail || fallBackImg}
                  title={course.title}
                  category={course.category}
                  price={course.price}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ViewCourse;