import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { ClipLoader } from "react-spinners";
import { useState } from "react";
import axios from "axios";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";
import { toast } from "react-toastify";
function EditProfile() {
  const { userData } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [name, setName] = useState(userData.name || "");
  const [description, setDescription] = useState(
    userData.description || "Hi there, I am using Vincentra"
  );
  const [loading, setLoading] = useState(false);
  const [photoURL, setPhotoURL] = useState(null);
  const dispatch = useDispatch();

  const handleEditProfile = async () => {
    try {
      const formData = new FormData();
      formData.append("description", description);
      formData.append("name", name);
      formData.append("photoURL", photoURL);
      setLoading(true);
      const result = await axios.post(serverUrl + "/user/profile", formData, {
        withCredentials: true,
      });
      dispatch(setUserData(result.data));
      setLoading(false);
      navigate("/profile");
      toast.success("Profile Updated");
    } catch (error) {
      setLoading(false);
      console.log("Edit profile Error: ", error);
      toast.error(error.response?.data?.message || "Internal Server Error");
    }
  };
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-xl w-full relative">
        <FaArrowLeft
          className="absolute top-[8%] left-[5%] w-[22px] h-[22px] cursor-pointer hover:scale-110"
          onClick={() => navigate("/profile")}
        />
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          Edit Profile
        </h2>
        <form
          action=""
          className="space-y-5"
          onSubmit={(e) => e.preventDefault()}
        >
          <div className="flex flex-col items-center text-center">
            {userData?.photoURL ? (
              <img
                src={userData?.photoURL}
                className="w-24 h-24 rounded-full object-cover border-4 border-[black] "
                alt=""
              ></img>
            ) : (
              <div className="w-24 h-24 rounded-full text-white flex items-center justify-center text-[30px] border-2 bg-black border-white">
                {userData?.name.slice(0, 1).toUpperCase()}
              </div>
            )}
          </div>
          <div>
            <label
              htmlFor="image"
              className="text-sm font-medium text-gray-700"
            >
              Select Avatar
            </label>
            <input
              type="file"
              id="image"
              name="photoURL"
              placeholder="photoURL"
              accept="image/*"
              className="w-full px-4 py-2 border rounded-md text-sm"
              onChange={(e) => setPhotoURL(e.target.files[0])}
            />
          </div>
          <div>
            <label htmlFor="name" className="text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              type="text"
              id="name"
              placeholder={userData.name}
              className="w-full px-4 py-2 border rounded-md text-sm"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              placeholder={userData.email}
              className="w-full px-4 py-2 border rounded-md text-sm"
              readOnly
            />
          </div>
          <div>
            <label
              htmlFor="description"
              className="text-sm font-medium text-gray-700"
            >
              Description
            </label>
            <textarea
              type="text"
              id="description"
              name="description"
              placeholder={
                userData.description
                  ? userData.description
                  : "Hi there, I am using Vincentra."
              }
              rows={3}
              className="w-full mt-1 px-4 py-2 border border-gray-700 rounded-md resize-none focus:ring-2 focus:ring-[black]"
              onChange={(e) => setDescription(e.target.value)}
              value={description}
            />
          </div>
          <div className=" mt-6 flex justify-center gap-4">
            <button
              className="w-full px-5 py-2 rounded bg-black text-white active:bg-[#4b4b4b] cursor-pointer transition"
              onClick={() => handleEditProfile()} disabled={loading}
            >
              {loading ? (
                <ClipLoader size={30} color="white" />
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditProfile;
