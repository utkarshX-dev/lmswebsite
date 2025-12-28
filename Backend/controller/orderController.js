import razorpay from "razorpay";
import dotenv from "dotenv";
import crypto from "crypto";
import Course from '../model/courseModel.js';
import User from '../model/userModel.js';

dotenv.config();

export const instance = new razorpay({
  key_id: process.env.RAZORPAY_KEY,
  key_secret: process.env.RAZORPAY_SECRET,
});

export const RazorPayOrder = async (req, res) => {
  try {
    const { courseId } = req.body;
    const course = await Course.findById(courseId);
    
    if (!course) return res.status(404).json({ message: "Course not found" });

    const options = {
      amount: course.price * 100,
      currency: "INR",
      receipt: `receipt_order_${courseId}`,
    };

    const order = await instance.orders.create(options);
    return res.status(200).json(order);
  } catch (error) {
    return res.status(500).json({ message: `Razorpay Error: ${error.message}` });
  }
};

export const VerifyPayment = async (req, res) => {
  try {
    const { courseId, userId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_SECRET)
      .update(body.toString())
      .digest("hex");

    const isAuthentic = expectedSignature === razorpay_signature;

    if (isAuthentic) {
      // Use $addToSet to prevent duplicates safely
      await User.findByIdAndUpdate(userId, {
        $addToSet: { enrolledCourses: courseId }
      });

      await Course.findByIdAndUpdate(courseId, {
        $addToSet: { enrolledStudents: userId }
      });

      return res.status(200).json({ message: "Payment verified and Course Added" });
    } else {
      return res.status(400).json({ message: "Invalid Signature" });
    }
  } catch (error) {
    return res.status(500).json({ message: `Verification Error: ${error.message}` });
  }
};