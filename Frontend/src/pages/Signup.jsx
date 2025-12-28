import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "/logo.jpg";
import googleIcon from "../assets/google.jpg";
import axios from "axios";
import { serverUrl } from "../App";
import { IoEye, IoEyeOff } from "react-icons/io5";
import { toast } from "react-toastify";
import { ClipLoader } from "react-spinners";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../utils/firebase.js";
import { FaArrowLeft } from "react-icons/fa";
function Signup() {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleShowChange = () => {
    setShow(!show);
  };
  const [details, setDetails] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [role, setRole] = useState("student");
  const handleDetailsChange = (e) => {
    setDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log(details, role);
      const res = await axios.post(
        serverUrl + "/auth/signup",
        {
          name: details.name,
          email: details.email,
          password: details.password,
          role: role,
        },
        {
          headers: { "Content-Type": "application/json" },
          withCredentials: true
        }
      );
      dispatch(setUserData(res.data));
      setLoading(false);
      toast.success("Signup Successful");
      navigate("/");
      console.log(res.data);
    } catch (error) {
      setLoading(false);
      toast.error(error.response?.data?.message || "Internal Server Error");
      console.log(error);
    }
  };

 const googleSignUp = async () => {
  try {
    console.log("Google clicked");
    const response = await signInWithPopup(auth, provider);
    let guser = response.user;
    let gname = guser.displayName;
    let gemail = guser.email;
    const res = await axios.post(serverUrl + '/auth/googleauth', {name:gname, email:gemail, role}, {withCredentials: true});
      dispatch(setUserData(res.data));
      toast.success("Signup Successful");
      navigate("/");
      console.log(res.data);
  } catch (error) {
    toast.error(error.response?.data?.message || "Internal Server Error");
    console.log(error);
  }
};


  return (
    <div className="bg-[#dddbdb] w-[100vw] h-[100vh] flex items-center justify-center">
       <FaArrowLeft
      onClick={() => navigate("/")}
      className="absolute top-6 left-6 text-2xl cursor-pointer text-black hover:opacity-70 transition"
    />
      <form className="w-[90%] md:w-200 h-150 bg-[white] shadow-xl rounded-2xl flex">
        <div
          className="md:w-[50%] w-[100%] h-[100%] flex flex-col
items-center justify-center gap-3"
        >
          <div>
            <h1 className="font-semibold tex-[black] text-2xl">
              Let's get started
            </h1>
            <h2 className="text-[#999797] text-[18px]">Create your account</h2>
          </div>

          <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3">
            <label htmlFor="name" className="font-semibold">
              Name
            </label>
            <input
              id="name"
              type="text"
              className="border-1 w-[100%] h-[35px] border-[#e7e6e6] text-[15px] px-[20px]"
              placeholder="Enter your name"
              name="name"
              value={details.name}
              onChange={handleDetailsChange}
            />
          </div>
          <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3">
            <label htmlFor="email" className="font-semibold">
              Email
            </label>
            <input
              id="email"
              type="email"
              className="border-1 w-[100%] h-[35px] border-[#e7e6e6] text-[15px] px-[20px]"
              placeholder="Enter your email"
              name="email"
              value={details.email}
              onChange={handleDetailsChange}
            />
          </div>
          <div className="flex flex-col gap-1 w-[80%] items-start justify-center px-3 relative">
            <label htmlFor="password" className="font-semibold">
              Password
            </label>
            <input
              id="password"
              type={show ? "text" : "password"}
              className="border-1 w-[100%] h-[35px] border-[#e7e6e6] text-[15px] px-[20px]"
              placeholder="Choose a strong password"
              name="password"
              value={details.password}
              onChange={handleDetailsChange}
            />
            {!show && (
              <IoEyeOff
                onClick={handleShowChange}
                className="absolute w-[20px] h-[20px] cursor-pointer right-[5%] bottom-[10%]"
              />
            )}
            {show && (
              <IoEye
                onClick={handleShowChange}
                className="absolute w-[20px] h-[20px] cursor-pointer right-[5%] bottom-[10%]"
              />
            )}
          </div>
          <div
            className="flex md:w-[50%] w-[70%] items-center
justify-between"
          >
            <span
              className={`px-[10px] py-[5px] border-[2px] border-[#e7e6e6] rounded-xl cursor-pointer hover:border-black ${
                role === "student" ? "border-black" : "border-[#646464"
              }`}
              onClick={() => setRole("student")}
            >
              Student
            </span>
            <span
              className={`px-[10px] py-[5px] border-[2px] border-[#e7e6e6] rounded-xl cursor-pointer hover:border-black ${
                role === "educator" ? "border-black" : "border-[#646464"
              }`}
              onClick={() => setRole("educator")}
            >
              Educator
            </span>
          </div>
          <button
            className="w-[80%] h-[40px] bg-black text-white cursor-pointer flex items-center  justify-center rounded-[5px]"
            onClick={handleSubmit} disabled={loading}
          >
            {loading ? <ClipLoader size={30} color="white"/> : "Start Your journey"}
          </button>
          <div className="w-[80%] flex items-center gap-2 justify-center">
            <div className="w-[25%] h-[0.5px] bg-[#c4c4c4]"></div>
            <div className=" w-[50%] text-[15px] flex items-center justify-center text-gray-500">
              or continue with
            </div>
            <div className="w-[25%] h-[0.5px] bg-[#c4c4c4]"></div>
          </div>
          <div className="w-[80%] h-[40px] border-1 border-[black] rounded-[5px] flex items-center justify-center cursor-pointer" onClick={googleSignUp}>
            <img src={googleIcon} alt="google_icon" className=" w-[25px]" />
            <span className="text-[18px] text-gray-500">oogle</span>
          </div>
          <div
            onClick={() => {
              navigate("/login");
            }}
            className="text-[#6f6f6f]"
          >
            Already have and account ?{" "}
            <span className="hover:underline underline-offset-1 cursor-pointer text-black">
              Login
            </span>
          </div>
        </div>
        {/* right div */}
        <div
          className="w-[50%] h-[100%] rounded-r-2xl bg-[black] md:flex flex-col
items-center justify-center hidden"
        >
          <img src={logo} alt="logo" className="w-30 shadow-2xl"></img>
          <span className=" text-2xl text-[white] font-extrabold">
            Vincentra
          </span>
          <ul className="text-white list-disc list-inside space-y-2 mt-10">
            <li>Learn from expert instructors</li>
            <li>Access 20K+ professional courses</li>
            <li>Flexible learning at your pace</li>
            <li>Certificates to boost your career</li>
          </ul>
        </div>
      </form>
    </div>
  );
}

export default Signup;
