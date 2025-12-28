import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function Dashboard() {
  const navigate = useNavigate();

  const { userData } = useSelector((state) => state.user);
  const { creatorCourseData } = useSelector((state) => state.course);


  const courses = creatorCourseData || [];

  const totalEarning = courses.reduce((sum, course) => {
    const students = course.enrolledStudents?.length || 0;
    return sum + course.price * students;
  }, 0);

  const totalCourses = courses.length;

  const totalStudents = courses.reduce(
    (sum, course) => sum + (course.enrolledStudents?.length || 0),
    0
  );

  const totalLectures = courses.reduce(
    (sum, course) => sum + (course.lectures?.length || 0),
    0
  );

  const studentsChartData = {
    labels: courses.map((course) => course.title),
    datasets: [
      {
        label: "Students Enrolled",
        data: courses.map(
          (course) => course.enrolledStudents?.length || 0
        ),
        backgroundColor: "#000000",
        borderRadius: 6,
      },
    ],
  };

  const lecturesChartData = {
    labels: courses.map((course) => course.title),
    datasets: [
      {
        label: "Total Lectures",
        data: courses.map(
          (course) => course.lectures?.length || 0
        ),
        backgroundColor: "#4b5563",
        borderRadius: 6,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
          precision: 0,
        },
      },
    },
    plugins: {
      legend: {
        position: "top",
      },
    },
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-full px-6 py-10 bg-gray-50 space-y-10">

      
        <FaArrowLeft
          className="w-[22px] absolute top-[10%] left-[10%] cursor-pointer text-gray-700 hover:text-black transition"
          onClick={() => navigate("/")}
        />

        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row items-center gap-6">
          {userData?.photoURL ? (
            <img
              src={userData.photoURL}
              alt="educator_avatar"
              className="w-28 h-28 rounded-full object-cover border-4 border-black shadow-md"
            />
          ) : (
            <div className="w-28 h-28 rounded-full border-4 border-black shadow-md bg-gray-200 flex items-center justify-center text-4xl font-semibold">
              {userData?.name?.[0]?.toUpperCase()}
            </div>
          )}

          <div className="text-center md:text-left space-y-2">
            <h1 className="text-2xl font-bold text-gray-800">
              Welcome, {userData?.name || "Educator"} 👋
            </h1>

            <h2 className="text-xl font-semibold text-gray-800">
              Total Earning: ₹{totalEarning}
            </h2>

            <p className="text-gray-600 text-sm">
              {userData?.description ||
                "Start creating courses for students"}
            </p>

            <button
              onClick={() => navigate("/courses")}
              className="inline-block px-5 py-2 rounded bg-black text-white active:bg-gray-700 transition text-sm font-medium"
            >
              Edit or Create Courses
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <p className="text-sm text-gray-500">Total Courses</p>
            <p className="text-3xl font-bold">{totalCourses}</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <p className="text-sm text-gray-500">Total Students</p>
            <p className="text-3xl font-bold">{totalStudents}</p>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 text-center">
            <p className="text-sm text-gray-500">Total Lectures</p>
            <p className="text-3xl font-bold">{totalLectures}</p>
          </div>
        </div>

  
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4 text-center">
            Students Enrolled per Course
          </h2>

          {courses.length === 0 ? (
            <p className="text-gray-500 text-sm text-center">
              No courses found
            </p>
          ) : (
            <Bar data={studentsChartData} options={chartOptions} />
          )}
        </div>


        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6">
          <h2 className="text-lg font-semibold mb-4 text-center">
            Lectures per Course
          </h2>

          {courses.length === 0 ? (
            <p className="text-gray-500 text-sm text-center">
              No courses found
            </p>
          ) : (
            <Bar data={lecturesChartData} options={chartOptions} />
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
