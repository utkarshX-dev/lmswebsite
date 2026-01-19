import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { serverUrl } from "../../App";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import axios from "axios";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { setLectureData } from "../../redux/lectureSlice.js";
import { FaEdit } from "react-icons/fa";

function CreateLecture() {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { courseId } = useParams();
    const [lectureTitle, setLectureTitle] = useState("");
    const [loading, setLoading] = useState(false);
    const { lectureData } = useSelector((state) => state.lecture);

    const handleCreateLecture = async () => {
            setLoading(true);
            try {
                const res = await axios.post(`${serverUrl}/course/createLecture/${courseId}`, {
                    lectureTitle: lectureTitle,
                }, {
                    withCredentials: true,
                });
                console.log("Lecture created:", res.data);
                dispatch(setLectureData([...lectureData, res.data.lecture]));
                toast.success("Lecture created successfully");
                setLoading(false);
                setLectureTitle("");
            } catch (error) {
                toast.error(error.response.data.message || "Failed to create lecture. Please try again.");
                setLoading(false);
                return;
            }
        }

      useEffect(() => {
  const getCourseLectures = async () => {
    try {
      const res = await axios.get(
        `${serverUrl}/course/courseLecture/${courseId}`,
        { withCredentials: true }
      );
      console.log("Lectures fetched:", res.data);
      dispatch(setLectureData(res.data));
    } catch (error) {
      console.log("Error fetching lectures:", error);
    }
  };

  getCourseLectures();
}, []);


    return (

        <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
            <div className="bg-white shadow-xl rounded-xl w-full max-w-2xl p-6">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-2xl font-semibold text-gray-800 mb-1 text-center">
                        Create New Lecture
                    </h1>
                    <p className="text-sm text-center text-gray-500">
                        Enter the title and your video lecture to enhance your course content.
                    </p>
                </div>
                {/* Form */}
                <input type="text" placeholder="Enter your lecture title" className="w-full border border-gray-400 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-black mb-4" onChange={(e) => setLectureTitle(e.target.value)} value={lectureTitle}/>
               <div className="flex gap-4 mb-6">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-sm font-medium" onClick={()=> navigate("/dashboard")}>
                        <FaArrowLeft /> Back to Course
                    </button>
                    <button className="px-4 py-2 rounded-md bg-black text-white hover:bg-gray-800 text-sm font-medium transition" onClick={handleCreateLecture} disabled={loading}>
                        {loading ? <ClipLoader color="white" size={20} /> : "Create Lecture"}
                    </button>
               </div>
               <div className="space-y-2">
                {/*List of Lectures */}
                {lectureData?.map((lecture, index) => (
                    <div key={lecture._id} className="bg-gray-100 rounded-md flex justify-between items-center p-3 text-sm font-medium text-gray-700"><span>Lecture {index + 1}: {lecture.lectureTitle}</span>
                    <span className="text-gray-500 hover:text-black cursor-pointer" onClick={() => navigate(`/edit-lecture/${courseId}/${lecture._id}`)}><FaEdit/></span>
                    </div>
                ))}
               </div>
            </div>
        </div>
     );
}

export default CreateLecture;