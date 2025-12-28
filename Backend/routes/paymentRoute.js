import express from "express";
import isAuth from "../middlewares/isAuth.js";
import {
  RazorPayOrder,
  VerifyPayment,
} from "../controller/orderController.js";

const paymentRouter = express.Router();

paymentRouter.post("/create-order", isAuth, RazorPayOrder);
paymentRouter.post("/verify-payment", isAuth, VerifyPayment);

export default paymentRouter;
