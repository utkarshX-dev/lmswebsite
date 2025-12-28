import { TbDeviceDesktopAnalytics } from "react-icons/tb";
import { LiaUikit } from "react-icons/lia";
import {
  FaMobileAlt,
  FaUserSecret,
  FaBrain,
  FaDatabase,
  FaChartLine,
  FaRobot,
} from "react-icons/fa";
import { SiViaplay } from "react-icons/si";
import { useNavigate } from "react-router-dom";

const courses = [
  { title: "Web Development", icon: TbDeviceDesktopAnalytics, bg: "#fbd9fb" },
  { title: "UI / UX Designing", icon: LiaUikit, bg: "#e0f2fe" },
  { title: "App Development", icon: FaMobileAlt, bg: "#dcfce7" },
  { title: "Ethical Hacking", icon: FaUserSecret, bg: "#fee2e2" },
  { title: "AI / ML", icon: FaBrain, bg: "#ede9fe" },
  { title: "Data Science", icon: FaDatabase, bg: "#fef9c3" },
  { title: "Data Analytics", icon: FaChartLine, bg: "#ecfeff" },
  { title: "AI Tools", icon: FaRobot, bg: "#f1f5f9" },
];

function ExploreCourses() {
  const navigate = useNavigate();

  return (
    <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-10 px-4 md:px-8 py-12">
      
      {/* Left Section */}
      <div className="w-full lg:w-[350px] flex flex-col gap-4 text-center lg:text-left items-center lg:items-start">
        <h2 className="text-[36px] font-semibold leading-tight">
          Start <br /> Learning
        </h2>

        <p className="text-[16px] text-gray-600">
          Industry focused courses designed to build real skills and practical
          knowledge.
        </p>

        <button
          onClick={() => navigate("/all-courses")}
          className="
            px-5 py-3 bg-black text-white rounded-xl
            text-[17px] flex items-center gap-2 mt-4
            hover:bg-gray-900 hover:scale-105
            transition active:scale-95
          "
        >
          Explore Courses
          <SiViaplay className="w-5 h-5" />
        </button>
      </div>

      {/* Courses Grid */}
      <div className="w-full max-w-[720px] grid grid-cols-2 sm:grid-cols-3 gap-6">
        {courses.map((course, index) => {
          const Icon = course.icon;
          return (
            <div
              key={index}
              className="w-[90px] sm:w-[100px] h-[120px] text-[12px] flex flex-col gap-2 text-center justify-self-center cursor-pointer"
            >
              <div
                className="w-full h-[90px] rounded-lg flex items-center justify-center hover:shadow-md transition"
                style={{ backgroundColor: course.bg }}
              >
                <Icon className="w-[50px] h-[50px] text-gray-600" />
              </div>
              {course.title}
            </div>
          );
        })}

        {/* Much More */}
        <div className="w-[90px] sm:w-[100px] h-[120px] text-[13px] font-medium flex flex-col gap-2 text-center justify-self-center cursor-pointer">
          <div className="w-full h-[90px] rounded-lg flex items-center justify-center bg-black text-white hover:opacity-90 transition">
            <span>
              + Much <br /> More
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExploreCourses;
