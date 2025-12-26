import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
function Dashboard() {
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.user);
  return (
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-full px-6 py-10 bg-gray-50 space-y-10 ">
      <FaArrowLeft className="w-[22px] absolute top-[10%] left-[10%] h-22px cursor-pointer text-gray-700 hover:text-black transition" onClick={()=>navigate('/')}/>
        <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row items-center gap-6">
          {userData?.photoURL ? (
            <img
              src={userData.photoURL}
              alt="educator_avatar"
              className="w-28 h-28 rounded-full object-cover border-4 border-black shadow-md"
            />
          ) : (
            <div className="w-28 h-28 rounded-full border-4 border-black shadow-md bg-gray-200 flex items-center justify-center text-4xl font-semibold">
              {userData?.name?.[0]?.toUpperCase()}
            </div>
          )}
          <div className="text-center md:text-left space-y-1">
            <h1 className="text-2xl font-bold text-gray-800">
              Welcome, {userData.name || "Educator"} 👋   
            </h1>
            <h1 className="text-xl font-semibold text-gray-800"></h1>
            <p></p>
            <h1 className="text-xl font-semibold text-gray-800">
              Total Earning: 0
            </h1>
            <p className="text-gray-600 text-sm">
              {userData.description || "Start creating courses for students"}
            </p>
            <h1
              className="inline-block px-5 py-2 rounded bg-black text-white active:bg-[#4b4b4b] cursor-pointer transition text-sm font-medium mt-2"
              onClick={() => navigate("/courses")}
            >
              Edit or Create Courses
            </h1>
          </div>
        </div>
        <div></div>
      </div>
    </div>
  );
}

export default Dashboard;
