import { FaArrowLeft, FaEdit } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import img from "../../assets/empty.jpg";
import { useSelector } from "react-redux";
import getCreatorCourse from "../../hooks/getCreatorCourse";

function Courses() {
  const navigate = useNavigate();
  getCreatorCourse();
  const { creatorCourseData } = useSelector((state) => state.course);

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-full min-h-screen p-4 sm:p-6 bg-gray-100">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-3">
          <div className="flex items-center gap-3">
            <FaArrowLeft onClick={() => navigate("/dashboard")} />
            <h1 className="text-2xl font-semibold">All Courses</h1>
          </div>

          <button
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-500"
            onClick={() => navigate("/create-course")}
          >
            Create a new course
          </button>
        </div>

        {/* DESKTOP TABLE */}
        <div className="hidden md:block bg-white rounded-xl shadow p-4 overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="border-b bg-gray-50">
              <tr>
                <th className="text-left py-3 px-4">Courses</th>
                <th className="text-left py-3 px-4">Prices</th>
                <th className="text-left py-3 px-4">Status</th>
                <th className="text-left py-3 px-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {creatorCourseData?.map((course, index) => (
                <tr
                  key={index}
                  className="border-b hover:bg-gray-50 transition duration-200"
                >
                  <td className="py-3 px-4 flex items-center gap-4">
                    <img
                      src={course?.thumbnail || img}
                      alt="thumbnail"
                      className="w-24 h-14 object-cover rounded-md"
                    />
                    <span>{course.title}</span>
                  </td>

                  <td className="px-4 py-3">
                      {course?.price ? "Rs. " + course.price : "Price not selected"}
                  </td>

                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        course.isPublished
                          ? "bg-green-100 text-green-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {course.isPublished ? "Published" : "Draft"}
                    </span>
                  </td>

                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 text-gray-600 hover:text-blue-600 cursor-pointer" onClick={()=>navigate(`/edit-course/${course?._id}`)}>
                      <FaEdit className="text-sm" />
                      <span className="text-sm font-medium">Edit</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="text-center text-sm text-gray-400 mt-6">
            A list of your recent courses.
          </p>
        </div>

        {/* MOBILE CARDS */}
        <div className="md:hidden space-y-4">
          {creatorCourseData?.map((course, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow p-4 flex flex-col gap-3"
            >
              <div className="flex gap-4 items-center">
                <img
                  src={course?.thumbnail || img}
                  alt="thumbnail"
                  className="w-16 h-16 rounded-md object-cover"
                />

                <div className="flex-1">
                  <h2 className="font-medium text-sm">{course.title}</h2>
                  <p className="text-gray-600 text-xs mt-1">
                    Rs. {course?.price ? course.price : "N.A."}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-gray-600 hover:text-blue-600 cursor-pointer" onClick={()=>navigate(`/edit-course/${course?._id}`)}>
                  <FaEdit className="text-sm" />
                  <span className="text-sm font-medium">Edit</span>
                </div>
              </div>

              <span
                className={`w-fit px-3 py-1 text-xs rounded-full ${
                  course.isPublished
                    ? "bg-green-100 text-green-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {course.isPublished ? "Published" : "Draft"}
              </span>
            </div>
          ))}

          <p className="text-center text-sm text-gray-400 mt-4">
            A list of your recent courses.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Courses;
