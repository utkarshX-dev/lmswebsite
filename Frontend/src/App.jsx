import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";

import getCurrentUser from "./hooks/getCurrentUser";
import AppLoader from "./components/AppLoader";


const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgetPassword = lazy(() => import("./pages/ForgetPassword"));
const Profile = lazy(() => import("./pages/Profile"));
const EditProfile = lazy(() => import("./pages/EditProfile"));
const Dashboard = lazy(() => import("./pages/Educator/Dashboard"));
const Courses = lazy(() => import("./pages/Educator/Courses"));
const CreateCourse = lazy(() => import("./pages/Educator/CreateCourse"));

export const serverUrl = "http://localhost:8080/api";

function App() {
  getCurrentUser();

  const { userData, loading } = useSelector(state => state.user);


  if (loading) {
    return <AppLoader />;
  }

  return (
    <>
      <ToastContainer pauseOnHover={false} />

      <Suspense fallback={<AppLoader />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          <Route path="/forget-password" element={<ForgetPassword />} />

          <Route
            path="/profile"
            element={userData ? <Profile /> : <Navigate to="/signup" />}
          />

          <Route
            path="/edit-profile"
            element={userData ? <EditProfile /> : <Navigate to="/signup" />}
          />

          <Route
            path="/dashboard"
            element={
              userData?.role === "educator"
                ? <Dashboard />
                : <Navigate to="/signup" />
            }
          />

          <Route
            path="/courses"
            element={
              userData?.role === "educator"
                ? <Courses />
                : <Navigate to="/signup" />
            }
          />
          <Route
            path="/create-course"
            element={
              userData?.role === "educator"
                ? <CreateCourse />
                : <Navigate to="/signup" />
            }
          />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
