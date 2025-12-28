import aboutImage from "../assets/about.jpg";
import Recruiters from "./Recruiters";
import { useNavigate } from "react-router-dom";

function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full bg-white">

      {/* ABOUT SECTION */}
      <section className="max-w-7xl mx-auto px-4 py-14 sm:px-6 sm:py-20 grid grid-cols-2 gap-6 sm:gap-12 items-center">

        {/* TEXT */}
        <div>
          <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4 sm:mb-6">
            Building Careers Through Real World Learning
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 sm:mb-6">
            We are a modern learning platform focused on practical education,
            designed to help students and professionals gain in-demand skills
            and succeed in competitive industries.
          </p>

          <ul className="space-y-2 sm:space-y-3 text-xs sm:text-sm md:text-base text-gray-700">
            <li>Industry-aligned curriculum designed by experts</li>
            <li>Hands-on projects based on real business problems</li>
            <li>Mentorship from experienced professionals</li>
            <li>Career guidance, interview prep, and placement support</li>
          </ul>
        </div>

        {/* IMAGE */}
        <div className="flex justify-center">
          <img
  src={aboutImage}
  alt="About"
  className="
    w-auto
    max-w-[260px] sm:max-w-[360px] md:max-w-[460px]
    h-[200px] sm:h-[260px] md:h-[300px]
    object-contain
    rounded-2xl
  "
/>

        </div>
      </section>

      {/* MISSION */}
      <section className="bg-gray-50 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6">
            Our Mission
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-4xl mx-auto">
            Our mission is to close the gap between traditional education and
            industry expectations by offering practical, outcome-driven learning.
            We empower learners with skills, confidence, and experience needed
            to thrive in real-world roles.
          </p>
        </div>
      </section>

      {/* RECRUITERS */}
      <Recruiters />

      {/* CTA */}
      <section className="bg-black text-white py-14 sm:py-20">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4">
            Ready to Take the Next Step in Your Career?
          </h2>

          <p className="text-gray-300 text-sm sm:text-base mb-6 sm:mb-8">
            Join thousands of learners who are transforming their futures
            through practical learning and career-focused education.
          </p>

          <button
            className="
              px-6 py-2
              border border-white
              text-white text-sm font-semibold
              rounded-lg
              hover:bg-white hover:text-black
              transition
            "
            onClick={() => navigate("/all-courses")}
          >
            Explore Our Courses
          </button>
        </div>
      </section>

      <hr className="border-gray-800" />
    </div>
  );
}

export default AboutPage;
