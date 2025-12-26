import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setCreatorCourseData } from "../redux/courseSlice";
import { serverUrl } from "../App";

const getCreatorCourse = () => {
  const dispatch = useDispatch();
  const userId = useSelector((state) => state.user?.userData?._id);

  useEffect(() => {
    if (!userId) return;

    const creatorCourse = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/course/getcreator`,
          { withCredentials: true }
        );
        dispatch(setCreatorCourseData(result.data));
      } catch (error) {
        console.log("Fetch creator courses error:", error);
      }
    };

    creatorCourse();
  }, [userId, dispatch]);
};

export default getCreatorCourse;
