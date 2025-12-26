import express from "express";
import isAuth from "../middlewares/isAuth.js";
import { getCurrentUser, updateProfile } from "../controller/userController.js";
import upload from "../middlewares/multer.js";
const userRouter = express.Router();
userRouter.get('/getcurrentuser', isAuth, getCurrentUser);
userRouter.post("/profile", isAuth, upload.single("photoURL"), updateProfile);
export default userRouter;