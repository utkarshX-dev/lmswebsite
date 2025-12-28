import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { IoPersonCircle } from "react-icons/io5";
import { RxHamburgerMenu } from "react-icons/rx";
import { GiCrossMark } from "react-icons/gi";
import ConfirmModal from "./ConfirmModal";
import { toast } from "react-toastify";

import logo from "/logo.jpg";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

function Navbar() {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false); // desktop profile dropdown
  const [showHam, setShowHam] = useState(false); // mobile menu
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const handleLogout = async () => {
    try {
      const result = await axios.get(`${serverUrl}/auth/logout`, {
        withCredentials: true,
      });

      dispatch(setUserData(null));
      toast.success(result?.data?.message || "Logout successful");
      setShowMenu(false);
      setShowHam(false);
      navigate("/login");
    } catch (error) {
      toast.error(error.response?.data?.message || "Internal Server Error");
      console.log(error);
    } finally {
      setShowLogoutModal(false);
    }
  };

  const handleNavigateProfile = () => {
    setShowMenu(false);
    setShowHam(false);
    navigate("/profile");
  };

  const handleNavigateCourses = () => {
    setShowMenu(false);
    setShowHam(false);
    navigate("/my-enrolled-courses");
  };

  const handleNavigateDashboard = () => {
    setShowMenu(false);
    setShowHam(false);
    navigate("/dashboard");
  };

  const handleLoginClick = () => {
    setShowMenu(false);
    setShowHam(false);
    navigate("/login");
  };

  const userInitial =
    userData && userData.name ? userData.name.slice(0, 1).toUpperCase() : "";

  return (
    <div>
      <div className="w-full h-[70px] fixed top-0 px-[20px] py-[10px] flex items-center justify-between bg-black z-20">
        {/* Logo */}
        <div className="lg:w-[20%] w-[40%] lg:pl-[50px] flex items-center gap-2">
          <img
            alt="logo"
            src={logo}
            className="w-[60px] rounded-[5px] border-2 border-white cursor-pointer"
            onClick={() => navigate("/")}
          />
          <p className="text-white font-bold">Vicentra</p>
        </div>

        {/* Desktop nav */}
        <div className="lg:flex items-center justify-center gap-4 hidden">
          {/* Avatar / Profile icon */}
          <div className="relative">
            {!userData && (
              <IoPersonCircle
                className="w-[50px] h-[50px] fill-white cursor-pointer"
                onClick={() => setShowMenu((prev) => !prev)}
              />
            )}

            {userData && (
              <div
                className="w-[50px] h-[50px] rounded-full text-white flex items-center justify-center text-[20px] border-2 bg-zinc-700 border-white cursor-pointer"
                onClick={() => setShowMenu((prev) => !prev)}
              >
                {userData && userData.photoURL ? (
                  <img
                    src={userData.photoURL}
                    alt="avatar"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  userInitial
                )}
              </div>
            )}

            {showMenu && (
              <div className="absolute top-[60px] right-0 flex flex-col items-center justify-center gap-2 text-[16px] rounded-md bg-white px-[16px] mt-2 py-[10px] border-2 border-black shadow-lg w-[200px]">
                <span
                  className="bg-zinc-800 text-white px-[30px] py-[10px] rounded-2xl hover:bg-zinc-900 cursor-pointer w-full text-center"
                  onClick={handleNavigateProfile}
                >
                  My Profile
                </span>
                <span
                  className="bg-zinc-800 text-white px-[30px] py-[10px] rounded-2xl hover:bg-zinc-900 cursor-pointer w-full text-center"
                  onClick={handleNavigateCourses}
                >
                  My Courses
                </span>
              </div>
            )}
          </div>

          {/* Dashboard button for educators */}
          {userData && userData.role === "educator" && (
            <div
              className="px-[20px] py-[10px] border-2 border-white text-white rounded-[10px] text-[18px] font-light flex gap-2 cursor-pointer bg-transparent"
              onClick={handleNavigateDashboard}
            >
              Dashboard
            </div>
          )}

          {/* Login / Logout */}
          {!userData ? (
            <span
              className="py-[10px] border-2 border-white text-white rounded-[10px] text-[18px] font-light cursor-pointer bg-black px-[20px]"
              onClick={handleLoginClick}
            >
              Login
            </span>
          ) : (
            <span
              className="py-[10px] border-2 border-white text-white rounded-[10px] text-[18px] font-light cursor-pointer bg-red-700 px-[20px]"
              onClick={() => setShowLogoutModal(true)}
            >
              Logout
            </span>
          )}
        </div>

        {/* Hamburger for mobile */}
        <RxHamburgerMenu
          className="w-[30px] h-[30px] lg:hidden text-white cursor-pointer"
          onClick={() => setShowHam((prev) => !prev)}
        />

        {/* Mobile full-screen menu */}
        <div
          className={`fixed top-0 left-0 w-[100vw] h-[100vh] bg-[#000000d6] flex items-center justify-center flex-col gap-5 z-30 lg:hidden transform transition-transform duration-300 ${
            showHam ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <GiCrossMark
            className="w-[35px] h-[35px] fill-white absolute top-5 right-[4%] cursor-pointer"
            onClick={() => setShowHam(false)}
          />

          {/* Avatar / Icon */}
          {!userData && (
            <IoPersonCircle className="w-[60px] h-[60px] fill-white" />
          )}
          {userData && (
            <div className="w-[60px] h-[60px] rounded-full border-2 border-white bg-zinc-700 flex items-center justify-center overflow-hidden">
              {userData.photoURL ? (
                <img
                  src={userData.photoURL}
                  alt="avatar"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span className="text-white text-[24px]">{userInitial}</span>
              )}
            </div>
          )}

          {/* Profile & Courses (only when logged in) */}
          {userData && (
            <>
              <div
                className="px-[20px] py-[10px] border-2 border-white text-white rounded-[10px] text-[18px] font-light flex gap-2 cursor-pointer bg-transparent"
                onClick={handleNavigateProfile}
              >
                My Profile
              </div>

              <div
                className="px-[20px] py-[10px] border-2 border-white text-white rounded-[10px] text-[18px] font-light flex gap-2 cursor-pointer bg-transparent"
                onClick={handleNavigateCourses}
              >
                My Courses
              </div>
            </>
          )}

          {/* Dashboard for educator */}
          {userData && userData.role === "educator" && (
            <div
              className="px-[20px] py-[10px] border-2 border-white text-white rounded-[10px] text-[18px] font-light flex gap-2 cursor-pointer bg-transparent"
              onClick={handleNavigateDashboard}
            >
              Dashboard
            </div>
          )}

          {/* Login / Logout for mobile */}
          {!userData ? (
            <span
              className="py-[10px] px-[30px] border-2 border-white text-white rounded-[10px] text-[18px] font-light cursor-pointer bg-black"
              onClick={handleLoginClick}
            >
              Login
            </span>
          ) : (
            <span
              className="py-[10px] px-[30px] border-2 border-white text-white rounded-[10px] text-[18px] font-light cursor-pointer bg-red-700"
              onClick={() => setShowLogoutModal(true)}
            >
              Logout
            </span>
          )}
        </div>
        <ConfirmModal
          open={showLogoutModal}
          title="Logout"
          description="Are you sure you want to logout?"
          confirmText="Logout"
          onClose={() => setShowLogoutModal(false)}
          onConfirm={handleLogout}
        />
      </div>
    </div>
  );
}

export default Navbar;
