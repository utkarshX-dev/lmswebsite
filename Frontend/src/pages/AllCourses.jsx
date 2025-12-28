import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import { FaArrowLeft } from "react-icons/fa";
import ai from "../assets/SearchAi.png";
import { useEffect, useState } from "react";
import axios from "axios";
import { serverUrl } from "../App";
import { useDispatch, useSelector } from "react-redux";
import { setCourseData } from "../redux/courseSlice";
import Card from "../components/Card"; 

function AllCourses() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { courseData } = useSelector((state) => state.course);

  const [selectedCategories, setSelectedCategories] = useState([]);

  const categories = [
    "Web Development",
    "UI / UX Designing",
    "App Development",
    "Ethical Hacking",
    "AI / ML",
    "Data Science",
    "Data Analytics",
    "Data Structures and Algorithms",
    "Others",
  ];

  const fetchPublishedCourses = async () => {
    try {
      const res = await axios.get(
        `${serverUrl}/course/getpublished`,
        { withCredentials: true }
      );
      dispatch(setCourseData(res.data));
    } catch (error) {
      console.log("Fetch published courses error", error);
    }
  };

  useEffect(() => {
    fetchPublishedCourses();
  }, []);

  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const filteredCourses =
    selectedCategories.length === 0
      ? courseData
      : courseData?.filter((course) =>
          selectedCategories.includes(course.category)
        );

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Navbar />

      {/* Sidebar */}
      <aside className="w-[260px] fixed top-0 left-0 h-screen bg-gray-100 pt-[120px] px-5 border-r border-gray-200 shadow-md overflow-y-auto">
        <div className="flex items-center gap-3 mb-6 sticky top-0 bg-gray-100 pb-4 z-10">
          <FaArrowLeft
            className="cursor-pointer text-gray-600 hover:text-black transition"
            onClick={() => navigate("/")}
          />
          <h2 className="text-lg font-semibold">Filter Courses</h2>
        </div>

        <button className="w-full flex items-center justify-center gap-3 bg-black text-white rounded-xl py-3 text-sm font-medium mb-6 hover:scale-102 transition" onClick={()=>navigate('/search-with-ai')}>
          <span>Search</span>
          <img src={ai} alt="AI" className="w-6 h-6" />
        </button>

        <form className="space-y-4 text-sm pb-10">
          <p className="text-gray-800 text-xs uppercase">Categories</p>
          <div className="space-y-3">
            {categories.map((cat, idx) => (
              <label
                key={idx}
                className="flex items-center gap-3 cursor-pointer text-gray-700"
              >
                <input
                  type="checkbox"
                  className="w-4 h-4 accent-black"
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                />
                {cat}
              </label>
            ))}
          </div>
        </form>
      </aside>

      
      <main className="ml-[260px] flex-1 p-6 sm:p-8">
        <h2 className="text-2xl font-semibold mb-6">All Courses</h2>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses?.map((course) => (
            <Card
              key={course._id}
              id={course._id}
              title={course.title}
              price={course.price || "Free"}
              thumbnail={course.thumbnail}
              category={course.category}
            />
          ))}
        </div>

        {!filteredCourses?.length && (
          <p className="text-gray-500 mt-10 text-center">
            No courses found for selected category
          </p>
        )}
      </main>
    </div>
  );
}

export default AllCourses;
