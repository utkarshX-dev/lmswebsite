import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
function CreateCourse() {
    const navigate = useNavigate();
    return ( 
        <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-10">
            <div className="max-w-xl w-[600px] mx-auto p-6 bg-white shadow-md rounded-md mt-10 relative">
                <FaArrowLeft className="top-[8%] absolute left-[5%] w-[22px] h-[22px] cursor-pointer mt-2 text-gray-600 hover:text-black transition duration-200" onClick={()=>navigate('/courses')}/>
                <h2 className="text-2xl font-semibold mb-6 text-center">Create Course</h2>
            </div>
        </div>
     );
}

export default CreateCourse;