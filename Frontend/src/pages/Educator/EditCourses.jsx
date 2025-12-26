import { useEffect, useRef, useState } from "react";
import { FaArrowLeft, FaEdit } from "react-icons/fa";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import axios from "axios";
import img from "../../assets/empty.jpg";
import { serverUrl } from "../../App";
import ConfirmModal from "../../components/ConfirmModal";
import { useDispatch, useSelector } from "react-redux";
import { setCourseData } from "../../redux/courseSlice";

function EditCourse() {
  const dispatch = useDispatch();
  const {courseData} = useSelector(state=>state.course);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const thumb = useRef();
  const { courseId } = useParams();

  const [isPublished, setIsPublished] = useState(false);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [level, setLevel] = useState("");
  const [price, setPrice] = useState("");
  const [frontendImage, setFrontendImage] = useState(img);
  const [backendImage, setBackendImage] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleThumbnail = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setBackendImage(file);
    setFrontendImage(URL.createObjectURL(file));
  };

  const getCourseById = async () => {
    try {
      const result = await axios.get(
        `${serverUrl}/course/getcourse/${courseId}`,
        { withCredentials: true }
      );

      const data = result.data;

      setTitle(data.title || "");
      setSubTitle(data.subTitle || "");
      setDescription(data.description || "");
      setCategory(data.category || "");
      setLevel(data.level || "");
      setPrice(data.price || "");
      setIsPublished(data.isPublished || false);
      setFrontendImage(data.thumbnail || img);
    } catch (error) {
      console.log("Course Fetching Error:", error);
    }
  };

  useEffect(() => {
    getCourseById();
  }, [courseId]);

  const handleEditCourse = async () => {
    setLoading(true);
    try {
      const formData = new FormData();

      formData.append("title", title);
      formData.append("subTitle", subTitle);
      formData.append("description", description);
      formData.append("category", category);
      formData.append("level", level);
      formData.append("price", price);
      formData.append("isPublished", isPublished);

      if (backendImage) {
        formData.append("thumbnail", backendImage);
      }

      const res = await axios.post(
        `${serverUrl}/course/editcourse/${courseId}`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      const updateData = res.data;
      if(updateData.isPublished){
        const updateCourses = courseData.map(c => c._id == courseId ? updateData : c);
        if (!courseData.some(c => c._id == courseId)) {
          updateCourses.push(updateData)
        }
        dispatch(setCourseData(updateCourses));
      }else{
        const filterCourses = courseData.filter(c => c._id !== courseId);
        dispatch(setCourseData(filterCourses));
      }
      toast.success("Course updated successfully");
      setLoading(false);
      navigate("/courses");
    } catch (error) {
      setLoading(false);
      console.log("Edit course error:", error);
      toast.error(error.response?.data?.message || "Failed to update course");
    }
  };
  const handleDeleteCourse = async () => {
    try {
      setLoading(true);

      await axios.delete(`${serverUrl}/course/remove/${courseId}`, {
        withCredentials: true,
      });

      toast.success("Course deleted successfully");
      const filterCourse = courseData.filter(c => c._id !== courseId)
      dispatch(setCourseData(filterCourse));
      navigate("/courses");
    } catch (error) {
      console.log("Delete course error:", error);
      toast.error(error.response?.data?.message || "Failed to delete course");
    } finally {
      setLoading(false);
      setShowDeleteModal(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-6 mt-10 bg-white rounded-lg shadow-md">
      {/* top bar */}
      <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between mb-6 relative">
        <FaArrowLeft
          className="absolute left-0 md:left-[2%] w-[22px] h-[22px] cursor-pointer"
          onClick={() => navigate("/courses")}
        />
        <h2 className="text-2xl font-semibold md:pl-[60px]">
          Edit Your Course
        </h2>
        <button className="bg-black text-white px-4 py-2 rounded-md" onClick={()=>navigate(`/create-lecture/${courseId}`)}>
          Go to lecture page
        </button>
      </div>

      <div className="bg-gray-50 p-6 rounded-md">
        <h2 className="text-lg font-medium mb-4">Basic Course Details</h2>

        <div className="space-x-2 space-y-2 mb-6">
          <button
            className={`px-4 py-2 rounded-md ${
              isPublished
                ? "bg-red-100 text-red-600"
                : "bg-green-100 text-green-600"
            }`}
            onClick={() => setIsPublished((prev) => !prev)}
          >
            {isPublished
              ? "Click To Unpublish Course"
              : "Click To Publish Course"}
          </button>
          <button
            type="button"
            onClick={() => setShowDeleteModal(true)}
            className="bg-red-600 text-white px-4 py-2 rounded-md"
          >
            Delete Course
          </button>
        </div>

        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              className="w-full border px-4 py-2 rounded-md"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Course Title"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Subtitle</label>
            <input
              type="text"
              className="w-full border px-4 py-2 rounded-md"
              value={subTitle}
              onChange={(e) => setSubTitle(e.target.value)}
              placeholder="Course Subtitle"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Description
            </label>
            <textarea
              className="w-full border px-4 py-2 rounded-md h-24 resize-none"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Course Description"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Course Category
              </label>
              <select
                className="w-full border px-4 py-2 rounded-md bg-white"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option value="">Select Category</option>
                <option value="Web Development">Web Development</option>
                <option value="UI / UX Designing">UI / UX Designing</option>
                <option value="App Development">App Development</option>
                <option value="Ethical Hacking">Ethical Hacking</option>
                <option value="AI / ML">AI / ML</option>
                <option value="Data Science">Data Science</option>
                <option value="Data Analytics">Data Analytics</option>
                <option value="Data Structures and Algorithms">Data Structures and Algorithms</option>

                <option value="Others">Others</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Course Level
              </label>
              <select
                className="w-full border px-4 py-2 rounded-md bg-white"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
              >
                <option value="">Select Level</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
            </div>

            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Course Price
              </label>
              <input
                type="number"
                className="w-full border px-4 py-2 rounded-md"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="Price in INR"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Course Thumbnail
            </label>

            <input
              type="file"
              hidden
              ref={thumb}
              accept="image/*"
              onChange={handleThumbnail}
            />

            <div className="relative w-[300px] h-[170px] cursor-pointer">
              <img
                src={frontendImage}
                alt="thumbnail"
                className="w-full h-full border rounded-md object-cover"
                onClick={() => thumb.current.click()}
              />
              <FaEdit
                className="absolute top-2 right-2 w-5 h-5"
                onClick={() => thumb.current.click()}
              />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              className="border px-4 py-2 rounded-md"
              onClick={() => navigate("/courses")}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleEditCourse}
              disabled={loading}
              className="bg-black text-white px-7 py-2 rounded-md flex items-center justify-center"
            >
              {loading ? <ClipLoader size={22} color="white" /> : "Save"}
            </button>
          </div>
        </form>
        <ConfirmModal
          open={showDeleteModal}
          title="Delete Course"
          description="Are you sure you want to delete this course? This action cannot be undone."
          confirmText="Delete"
          loading={loading}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDeleteCourse}
        />
      </div>
    </div>
  );
}

export default EditCourse;
