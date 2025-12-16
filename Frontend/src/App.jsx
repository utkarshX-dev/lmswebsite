import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import ForgetPassword from "./pages/ForgetPassword";
import { ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";
import getCurrentUser from "./hooks/getCurrentUser";
import EditProfile from "./pages/EditProfile";
import Dashboard from "./pages/Educator/Dashboard";
import Courses from "./pages/Educator/Courses";

export const serverUrl = "http://localhost:8080/api";

function App() {
  getCurrentUser();

  const userData = useSelector(state => state.user.userData);

  return (
    <>
      <ToastContainer pauseOnHover={false} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/profile"
          element={userData ? <Profile /> : <Signup />}
        />
        <Route
          path="/edit-profile"
          element={userData ? <EditProfile /> : <Signup />}
        />
        <Route path="/forget-password" element={<ForgetPassword />} />
        <Route path="/editprofile" element={userData? <EditProfile/>:<Navigate to={"/signup"}/>}/>
         <Route path="/dashboard" element={userData?.role==="educator"? <Dashboard/>:<Navigate to={"/signup"}/>}/>
         <Route path="/courses" element={userData?.role==="educator"? <Courses/>:<Navigate to={"/signup"}/>}/>
      </Routes>
    </>
  );
}

export default App;
