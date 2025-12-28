import axios from "axios";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { setReviews } from "../redux/reviewSlice.js";
import { serverUrl } from "../App";

const getAllReviews = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const result = await axios.get(
          `${serverUrl}/review/get-reviews`,
          { withCredentials: true }
        );
        dispatch(setReviews(result.data));
        console.log("Fetched reviews:", result.data);
      } catch (error) {
        console.log("Fetch published courses error:", error);
      }
    };

    fetchReviews();
  }, []);
};

export default getAllReviews;
