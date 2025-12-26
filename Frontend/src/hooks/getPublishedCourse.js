import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setCourseData } from "../redux/courseSlice";
import { serverUrl } from "../App";

const getPublishedCourse = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const getCourseData = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/course/getpublished`,
          { withCredentials: true }
        );
        dispatch(setCourseData(result.data));
        console.log(result.data);
      } catch (error) {
        console.log("Fetch published courses error:", error);
      }
    };

    getCourseData();
  }, []);
};

export default getPublishedCourse;
