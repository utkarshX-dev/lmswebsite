import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Card from "./Card";

function CardPage() {
    const {courseData} = useSelector(state=>state.course)
    const [PopularCourses, setPopularCourses] = useState([]);
    useEffect(()=>{
        setPopularCourses((courseData.slice(0, 6)));        
    }, [courseData])
    return ( 
        <div className="relative flex items-center justify-center flex-col">
            <h1 className="md:text-[45px] text-[30px] font-semibold text-center mt-[30px] px-[20px]">Our Popular Courses</h1>
            <span className="lg:w-[50%] md:w-[80%] text-[15px] text-center mt-[30px] mb-[30px] px-[20px]">Explore top rated courses designed to boost your skills, enhance careers and unlock oppurtunities in tech, AI, bussiness and beyond.</span>
            <div className="w-[100%] min-h-[100vh] flex items-center justify-center flex-wrap gap-[50px] lg:p-[50px] md:p-[30px] p-[10px] mb-[40px]">
                {PopularCourses?.map((course, index)=>{
                    return <Card key={index} title={course.title} price={course.price} thumbnail={course.thumbnail} category={course.category} id={course._id}/>
                })}
            </div>
        </div>
     );
}

export default CardPage;