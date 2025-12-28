import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Card from "./Card";

function CardPage() {
  const { courseData } = useSelector((state) => state.course);
  const [popularCourses, setPopularCourses] = useState([]);

  useEffect(() => {
    if (courseData?.length) {
      setPopularCourses(courseData.slice(0, 6));
    }
  }, [courseData]);

  return (
    <div className="flex flex-col items-center w-full bg-white">
      {/* Heading */}
      <h1 className="md:text-[45px] text-[28px] font-semibold text-center mt-8 px-4 text-gray-800">
        Our Popular Courses
      </h1>

      {/* Subheading */}
      <p className="lg:w-[50%] md:w-[80%] w-full text-[14px] text-center mt-6 mb-12 px-4 text-gray-600">
        Explore top rated courses designed to boost your skills, enhance careers
        and unlock opportunities in tech, AI, business and beyond.
      </p>

      {/* Cards Grid */}
      <div className="w-full max-w-7xl mx-auto px-4 pb-12">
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
          {popularCourses.map((course, index) => (
            <Card
              key={index}
              title={course.title}
              price={course.price}
              thumbnail={course.thumbnail}
              category={course.category}
              id={course._id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default CardPage;
