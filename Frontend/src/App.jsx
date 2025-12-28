import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { useSelector } from "react-redux";

import getCurrentUser from "./hooks/getCurrentUser";
import AppLoader from "./components/AppLoader";
import getCreatorCourse from "./hooks/getCreatorCourse";
import getPublishedCourse from "./hooks/getPublishedCourse.js";
import AllCourses from "./pages/AllCourses.jsx";
import getAllReviews from "./hooks/getAllReviews.js";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Signup = lazy(() => import("./pages/Signup"));
const ForgetPassword = lazy(() => import("./pages/ForgetPassword"));
const Profile = lazy(() => import("./pages/Profile"));
const EditProfile = lazy(() => import("./pages/EditProfile"));
const Dashboard = lazy(() => import("./pages/Educator/Dashboard"));
const Courses = lazy(() => import("./pages/Educator/Courses"));
const CreateCourse = lazy(() => import("./pages/Educator/CreateCourse"));
const EditCourse =  lazy(() => import("./pages/Educator/EditCourses.jsx"));
const CreateLecture =  lazy(() => import("./pages/Educator/CreateLecture.jsx"));
const EditLecture =  lazy(() => import("./pages/Educator/EditLecture.jsx"));
const NotFound = lazy(() => import("./components/NotFound.jsx"));
const ViewCourse = lazy(() => import("./pages/ViewCourse.jsx"));
const ViewLecture = lazy(() => import("./pages/ViewLecture.jsx"));
const MyEnrolledCourses = lazy(() => import("./pages/MyEnrolledCourses.jsx"));
const SearchWithAi = lazy(() => import("./pages/SearchWithAi.jsx"));
export const serverUrl = import.meta.env.VITE_SERVER_URL;

function App() {
  getCurrentUser();
  getCreatorCourse();
  getPublishedCourse();
  getAllReviews();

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
           <Route
            path="/edit-course/:courseId"
            element={
              userData?.role === "educator"
                ? <EditCourse />
                : <Navigate to="/signup" />
            }
          />
           <Route
            path="/all-courses"
            element={
              <AllCourses/>
            }
          />
          <Route
            path="/create-lecture/:courseId"
            element={
              userData?.role === "educator"
                ? <CreateLecture />
                : <Navigate to="/signup" />
            }
          />

          <Route
            path="/edit-lecture/:courseId/:lectureId"
            element={
              userData?.role === "educator"
                ? <EditLecture />
                : <Navigate to="/signup" />
            }
          />
          <Route path="/view-course/:courseId"  element={
              userData
                ? <ViewCourse />
                : <Navigate to="/signup" />
            } />
             <Route path="/view-lecture/:courseId"  element={
              userData
                ? <ViewLecture />
                : <Navigate to="/signup" />
            } />
            <Route path="/my-enrolled-courses"  element={
              userData
                ? <MyEnrolledCourses />
                : <Navigate to="/signup" />
            } />
            <Route path="/search-with-ai"  element={
              userData
                ? <SearchWithAi />
                : <Navigate to="/signup" />
            } />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
