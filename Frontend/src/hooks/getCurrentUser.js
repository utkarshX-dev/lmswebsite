import { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { serverUrl } from "../App";
import { setUserData } from "../redux/userSlice";

function getCurrentUser() {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(
          `${serverUrl}/user/getcurrentuser`,
          { withCredentials: true }
        );
        dispatch(setUserData(res.data));
      } catch (err) {
        dispatch(setUserData(null));
      }
    };

    fetchUser(); 
  }, [dispatch]);
}

export default getCurrentUser;
