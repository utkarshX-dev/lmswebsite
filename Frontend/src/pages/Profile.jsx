import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
function Profile() {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate()
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-xl w-full relative">
        <FaArrowLeft className="absolute top-[8%] left-[5%] w-[22px] h-[22px] cursor-pointer hover:scale-110" onClick={()=>navigate("/")}/>
        <div className="flex flex-col items-center text-center">
          {userData?.photoURL ? < img
            src={userData?.photoURL}
            className="w-24 h-24 rounded-full object-cover border-4 border-[black] "
            alt=""
          ></img>:
          <div className="w-24 h-24 rounded-full text-white flex items-center justify-center text-[30px] border-2 bg-black border-white">
            {userData?.name.slice(0, 1).toUpperCase()}
          </div>
          }
          <h2 className="text-2xl font-bold mt-4 text-gray-800">{userData.name}</h2>
          <p className="text-sm text-gray-600">Role: {userData.role?.charAt(0).toUpperCase() + userData.role?.slice(1)}</p>
        </div>
        <div>
          <div className="mt-6 space-y-4">
            <div className="text-sm flex items-center justify-start gap-1">
              <span className="font-semibold text-gray-700">Email: </span>
              <span>{userData.email}</span>
            </div>
            <div className="text-sm flex items-center justify-start gap-1">
              <span className="font-semibold text-gray-700">Description: </span>
              <span>{userData.description ? userData.description : "Hi there, I am using Vincentra"}</span>
            </div>
             <div className="text-sm flex items-center justify-start gap-1">
              <span className="font-semibold text-gray-700">Enrolled Coursed: </span>
              <span className="font-semibold text-gray-700">{userData.enrolledCourses.length}</span>
            </div>
          </div>
          <div className="mt-6 flex justify-center gap-4">
            <button className="px-5 py-2 rounded bg-black text-white active:bg-[#4b4b4b] cursor-pointer transition" onClick={()=>navigate("/edit-profile")}>Edit Profile</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
