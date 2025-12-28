import { FaInstagram, FaLinkedin, FaTwitter, FaGithub } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="bg-black text-gray-400 pt-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">

        <div>
          <h2 className="text-xl font-bold text-white mb-4">
            Vincentra
          </h2>
          <p className="text-sm leading-relaxed">
            Vincentra is a modern learning platform focused on practical skills,
            real-world projects, and career-ready education.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">
            Courses
          </h3>
          <ul className="space-y-2 text-sm">
            <li onClick={() => navigate("/all-courses")} className="cursor-pointer hover:text-white transition">All Courses</li>
            <li className="cursor-pointer hover:text-white transition">Web Development</li>
            <li className="cursor-pointer hover:text-white transition">AI & Machine Learning</li>
            <li className="cursor-pointer hover:text-white transition">Data Science</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">
            Company
          </h3>
          <ul className="space-y-2 text-sm">
            <li onClick={() => navigate("/about")} className="cursor-pointer hover:text-white transition">About Us</li>
            <li className="cursor-pointer hover:text-white transition">Careers</li>
            <li className="cursor-pointer hover:text-white transition">Privacy Policy</li>
            <li className="cursor-pointer hover:text-white transition">Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-4">
            Connect With Us
          </h3>
          <div className="flex gap-4 text-xl text-gray-400">
            <FaInstagram className="cursor-pointer hover:text-white transition" />
            <FaLinkedin className="cursor-pointer hover:text-white transition" />
            <FaTwitter className="cursor-pointer hover:text-white transition" />
            <FaGithub className="cursor-pointer hover:text-white transition" />
          </div>
          <p className="text-sm mt-4">
            Email: support@vincentra.com
          </p>
        </div>

      </div>

      <div className="border-t border-gray-800 mt-12 py-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Vincentra. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
