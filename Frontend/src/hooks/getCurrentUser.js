import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setUserData, clearUser } from "../redux/userSlice";
import { serverUrl } from "../App";

const getCurrentUser = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/user/getcurrentuser`,
          { withCredentials: true }
        );
        dispatch(setUserData(res.data));
      } catch (error) {
        dispatch(clearUser());
      }
    };

    fetchUser();
  }, [dispatch]);
};

export default getCurrentUser;
