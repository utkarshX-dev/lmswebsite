import Navbar from "../components/Navbar";
import home from "../assets/home1.jpg";
import { FaLaptop } from "react-icons/fa";
import ai from "../assets/ai.png";
import ai1 from "../assets/SearchAi.png";
import Logos from "../components/Logos";
import ExploreCourses from "../components/ExploreCourses";
import CardPage from "../components/CardPage";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import AboutPage from "../components/About";
import ReviewPage from "../components/ReviewPage";

function Home() {
  const navigate = useNavigate();
  return (
    <div className="text-2xl">
      <div className="w-full overflow-hidden">
        <div className="w-full lg:h-[140vh] h-[70vh] relative">
          <Navbar />

          <img
            src={home}
            className="object-cover md:object-fill w-full lg:h-full h-[50vh]"
            alt="home"
          />

          <span className="lg:text-[70px] absolute md:text-[40px] lg:top-[10%] top-[15%] w-full flex items-center justify-center text-white font-bold text-[20px]">
            Grow your skills to Advance
          </span>

          <span className="lg:text-[70px] text-[20px] md:text-[40px] absolute lg:top-[18%] top-[20%] w-full flex items-center justify-center text-white font-bold">
            Your Career path
          </span>

          <div className="absolute lg:top-[30%] top-[75%] md:top-[80%] w-full flex items-center justify-center gap-3 flex-wrap">

            {/* View All Courses */}
            <button
              className="
                px-[20px] py-[10px]
                border-2 lg:border-white border-black
                lg:text-white text-black
                rounded-[10px]
                text-[18px] font-light
                flex gap-2 cursor-pointer
                transition-transform duration-300 ease-in-out
                hover:scale-105
              " onClick={()=>navigate('/all-courses')}
            >
              View All Courses
              <FaLaptop className="w-[30px] h-[30px] lg:fill-white fill-black" />
            </button>

            {/* Search with AI */}
            <button
              className="
                px-[20px] py-[10px]
                lg:bg-white bg-black
                lg:text-black text-white
                rounded-[10px]
                text-[18px] font-light
                flex gap-2 cursor-pointer items-center justify-center
                transition-transform duration-300 ease-in-out
                hover:scale-105
              " onClick={()=>navigate('/search-with-ai')}>
            
              Search with AI
              <img
                src={ai}
                className="w-[30px] h-[30px] rounded-full hidden lg:block"
                alt=""
              />
              <img
                src={ai1}
                className="w-[35px] h-[35px] rounded-full lg:hidden"
                alt=""
              />
            </button>

          </div>
        </div>
      <Logos/> 
      <ExploreCourses/>
      <CardPage/>
      <ReviewPage/>
      <AboutPage/>
      <Footer/>
      </div>
    </div>
  );
}

export default Home;
