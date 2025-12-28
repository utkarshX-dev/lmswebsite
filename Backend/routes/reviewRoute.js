import express from "express";
import isAuth from "../middlewares/isAuth.js";
import {
  addReview,
  getReviews
} from "../controller/reviewController.js";

const reviewRouter = express.Router();

reviewRouter.post("/add-review", isAuth, addReview);
reviewRouter.get("/get-reviews", isAuth, getReviews);

export default reviewRouter;
