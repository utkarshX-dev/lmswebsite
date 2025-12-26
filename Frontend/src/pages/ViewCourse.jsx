import {
  FaArrowLeft,
  FaLock,
  FaPlayCircle,
  FaUsers,
  FaStar,
  FaShareAlt,
} from "react-icons/fa";
import { MdVideoLibrary } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { useEffect, useState } from "react";
import { setSelectedCourse } from "../redux/courseSlice";
import fallBackImg from "../assets/empty.jpg";
import axios from "axios";
import { serverUrl } from "../App.jsx";
import { ClipLoader } from "react-spinners";
import Card from "../components/Card.jsx";
import {
  FaCheckCircle,
  FaUserGraduate,
  FaLaptopCode,
  FaInfinity,
  FaClock,
  FaCertificate,
} from "react-icons/fa";

function ViewCourse() {
  const navigate = useNavigate();
  const { courseId } = useParams();
  const dispatch = useDispatch();

  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [creatorData, setCreatorData] = useState(null);
  const [creatorCourses, setCreatorCourses] = useState([]);

  const { courseData, selectedCourse } = useSelector(
    (state) => state.course
  );
  

  /* ------------------ SHARE COURSE ------------------ */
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
      alert("Course link copied!");
    }
  };

  /* ------------------ SUBMIT REVIEW ------------------ */
  const handleSubmitReview = async () => {
    console.log("Submit review", { rating, reviewText });
  };

  /* ------------------ SELECT COURSE ------------------ */
  useEffect(() => {
    if (!courseData?.length) return;
    const course = courseData.find((c) => c._id === courseId);
    if (course) dispatch(setSelectedCourse(course));
  }, [courseData, courseId, dispatch]);

  /* ------------------ FETCH CREATOR ------------------ */
  useEffect(() => {
    if (!selectedCourse?.creator) return;

    const fetchCreator = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/course/creator/${selectedCourse.creator}`
        );
        setCreatorData(res.data);
      } catch (err) {
        console.error("Failed to fetch creator:", err);
      }
    };

    fetchCreator();
  }, [selectedCourse?.creator]);

  /* ------------------ FETCH CREATOR COURSES ------------------ */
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
        console.error("Failed to fetch creator courses:", err);
      }
    };

    fetchCreatorCourses();
  }, [selectedCourse?.creator, selectedCourse?._id]);

  /* ------------------ SCROLL TO TOP ------------------ */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [courseId]);

  if (!selectedCourse) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Loading course details...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-6 space-y-12">

        {/* BACK */}
        <FaArrowLeft
          className="text-gray-500 w-6 h-6 cursor-pointer hover:text-black"
          onClick={() => navigate("/")}
        />

        {/* HEADER */}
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
                  Instructor: {creatorData.name}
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
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-4 items-center">
              <button className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800">
                Enroll Now
              </button>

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

        {/* DESCRIPTION */}
        <div>
          <h2 className="text-xl font-semibold mb-2">About this course</h2>
          <p className="text-gray-700">{selectedCourse.description}</p>
        </div>
            <div className="mt-6">
  <h3 className="text-lg font-semibold mb-3">
    This course includes
  </h3>

  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-700">
    <li className="flex items-center gap-2">
      <FaCheckCircle className="text-green-600" />
      No prerequisites required
    </li>

    <li className="flex items-center gap-2">
      <FaUserGraduate className="text-blue-600" />
      Learn from industry experts
    </li>

    <li className="flex items-center gap-2">
      <FaLaptopCode className="text-purple-600" />
      Hands-on projects & real-world examples
    </li>

    <li className="flex items-center gap-2">
      <FaInfinity className="text-orange-600" />
      Lifetime access to course content
    </li>

    <li className="flex items-center gap-2">
      <FaClock className="text-teal-600" />
      Learn at your own pace
    </li>

    <li className="flex items-center gap-2">
      <FaCertificate className="text-yellow-600" />
      Certificate of completion
    </li>
  </ul>
</div>

        {/* CURRICULUM */}
        <div>
          <h2 className="text-xl font-semibold mb-2">Course curriculum</h2>

          <div className="space-y-3">
            {selectedCourse.lectures.map((lecture, index) => (
              <div
                key={lecture._id}
                className="flex items-center justify-between p-4 border rounded-lg"
              >
                <span>
                  {index + 1}. {lecture.lectureTitle}
                </span>

                {lecture.isPreviewFree ? (
                  <a
                    href={lecture.videoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-green-600"
                  >
                    <FaPlayCircle /> Preview
                  </a>
                ) : (
                  <span className="flex items-center gap-1 text-gray-400">
                    <FaLock /> Locked
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* REVIEW */}
        <div className="border-t pt-6">
          <h2 className="text-xl font-semibold mb-3">Write a review</h2>

          <div className="flex gap-1 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <FaStar
                key={star}
                className={`cursor-pointer text-xl ${
                  star <= (hoverRating || rating)
                    ? "text-yellow-500"
                    : "text-gray-300"
                }`}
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
            className={`mt-3 px-6 py-2 rounded-lg text-white ${
              submitting ? "bg-gray-400" : "bg-black hover:bg-gray-800"
            }`}
          >
            {submitting ? <ClipLoader size={20} color="#fff" /> : "Submit Review"}
          </button>
        </div>

        {/* OTHER COURSES */}
        {creatorCourses.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-semibold mb-6">
              More courses by {creatorData?.name}
            </h2>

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
