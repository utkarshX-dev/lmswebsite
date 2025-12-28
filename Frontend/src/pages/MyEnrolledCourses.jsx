import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Card from "../components/Card";

function MyEnrolledCourses() {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen w-full bg-gray-50 px-4 py-9 relative">
      {/* Back Button */}
      <FaArrowLeft
        className="absolute top-[3%] md:top-[6%] left-[5%] w-[22px] h-[22px] cursor-pointer text-gray-700 hover:text-black transition"
        onClick={() => navigate("/")}
      />

      {/* Heading */}
      <h1 className="text-3xl text-center font-bold text-gray-800 mb-10">
        My Enrolled Courses
      </h1>

      {/* Content */}
      {userData?.enrolledCourses?.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">
          You have not enrolled in any courses yet.
        </p>
      ) : (
        <div className="max-w-7xl mx-auto">
          <div
            className="
              grid 
              grid-cols-1 
              md:grid-cols-2 
              lg:grid-cols-3 
              gap-8 
              justify-items-center
            "
          >
            {userData.enrolledCourses.map((course) => (
              <Card
                key={course._id}
                thumbnail={course.thumbnail}
                price={course.price}
                category={course.category}
                title={course.title}
                id={course._id}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default MyEnrolledCourses;
