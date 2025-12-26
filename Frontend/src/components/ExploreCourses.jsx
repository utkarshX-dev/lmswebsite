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
    <div className="w-full min-h-[50vh] flex flex-col lg:flex-row items-center justify-center gap-8 px-[30px]">

      {/* Left Section */}
      <div
        className="
          w-full lg:w-[350px] h-[400px]
          flex flex-col justify-center gap-3
          px-[20px] md:px-[40px]
          text-center lg:text-left
          items-center lg:items-start
        "
      >
        <span className="text-[35px] font-semibold">Start</span>
        <span className="text-[35px] font-semibold">Learning</span>

        <p className="text-[17px] text-gray-600">
          Industry focused courses designed to build real skills and practical knowledge.
        </p>

        <button className="px-[20px] py-[10px] bg-black text-white rounded-[10px] text-[18px] flex items-center gap-2 mt-[30px] w-fit hover:opacity-90 transition hover:bg-gray-900
    hover:scale-[1.04]
    hover:shadow-lg hover:shadow-black/30
    active:scale-[0.98]" onClick={()=>navigate('/all-courses')}>
          Explore Courses
          <SiViaplay className="w-[22px] h-[22px]" />
        </button>
      </div>

      {/* Courses Grid */}
      <div className="w-[720px] max-w-full grid grid-cols-2 lg:grid-cols-3 gap-[40px]">

        {courses.map((course, index) => {
          const Icon = course.icon;
          return (
            <div
              key={index}
              className="w-[100px] h-[130px] text-[13px] font-light flex flex-col gap-3 text-center justify-self-center cursor-pointer"
            >
              <div
                className="w-[100px] h-[90px] rounded-lg flex items-center justify-center hover:shadow-md transition"
                style={{ backgroundColor: course.bg }}
              >
                <Icon className="w-[55px] h-[55px] text-[#6d6c6c]" />
              </div>
              {course.title}
            </div>
          );
        })}

        {/* Much More */}
        <div className="w-[100px] h-[130px] text-[13px] font-medium flex flex-col gap-3 text-center justify-self-center cursor-pointer">
          <div className="w-[100px] h-[90px] rounded-lg flex items-center justify-center bg-black text-white hover:opacity-90 transition">
            <span className="text-[16px] leading-tight">
              + Much <br /> More
            </span>
          </div>
        </div>

      </div>
    </div>
  );
}

export default ExploreCourses;
