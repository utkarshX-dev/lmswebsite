import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import connectDB from "./config/connectDB.js";
import cookieParser from "cookie-parser";
import authRouter from "./routes/authRoute.js";
import userRouter from "./routes/userRoute.js";
import courseRouter from "./routes/courseRoutes.js";
import paymentRouter from "./routes/paymentRoute.js";
import reviewRouter from "./routes/reviewRoute.js";

const PORT = process.env.PORT;
const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(cors({
  origin: [
  "http://localhost:5173",
  "https://vincentra.vercel.app"
],
  credentials: true
}));
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);
app.use('/api/course', courseRouter);
app.use('/api/order', paymentRouter);
app.use('/api/review', reviewRouter);

app.get("/", (req, res) => {
  console.log("get route");
  res.send("hello from server");
});


app.listen(PORT, () => {
    console.log("Server is listening to port http://localhost:8080");
    connectDB(process.env.MONGO_URI);
});
