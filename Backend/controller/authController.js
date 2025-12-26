import validator from "validator";
import bcrypt from "bcryptjs";
import { genToken } from "../config/token.js";
import User from "../model/userModel.js";
import { sendMail } from "../config/sendMail.js";
export const signup = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    let existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    if (!validator.isEmail(email)) {
      return res
        .status(400)
        .json({ message: "Please enter a valid email address" });
    }
    if (password.length < 8) {
      return res
        .status(400)
        .json({ message: "Password must be at least 8 characters" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    // create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      role,
    });
    const token = await genToken(newUser._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production
      sameSite: "Strict", // "None" in production with secure:true
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    console.log(token);
    const { password: _, ...userData } = newUser.toObject();
    return res.status(201).json(userData);
  } catch (error) {
    return res.status(500).json({ message: `Sign Up Error: ${error.message}` });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    let existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(404).json({ message: "User not found" });
    }
    let isMatch = await bcrypt.compare(password, existingUser.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect email or password" });
    }
    const token = await genToken(existingUser._id);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false, // true in production
      sameSite: "Strict", // "None" in production with secure:true
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });
    const { password: _, ...userData } = existingUser.toObject();
    return res.status(200).json(userData);
  } catch (error) {
    return res.status(500).json({ message: `Login Error: ${error.message}` });
  }
};

export const logout = async (req, res) => {
  try {
    await res.clearCookie("token");
    res.status(200).json({ message: "Logout Successfully" });
  } catch (error) {
    return res.status(500).json({ message: `Logout Error: ${error.message}` });
  }
};

export const sendOTP = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    const OTP = Math.floor(1000 + Math.random() * 9000).toString();
    user.resetOtp = OTP;
    user.otpExpires = Date.now() + 5 * 60 * 1000;
    user.isotpVerified = false;
    await user.save();
    await sendMail(email, OTP);
    return res.status(200).json({ message: "OTP Sent Successfully" });
  } catch (error) {
    res.status(500).json({ message: `Sent OTP Error: ${error}` });
  }
};
export const verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const user = await User.findOne({ email });

    if (
      !user ||
      user.resetOtp !== String(otp) ||
      user.otpExpires < Date.now()
    ) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    user.isotpVerified = true;
    user.resetOtp = undefined;
    user.otpExpires = undefined;

    await user.save();
    res.status(200).json({ message: "OTP Verified Successfully" });
  } catch (error) {
    res.status(500).json({ message: `OTP Verification Error: ${error}` });
  }
};

export const resetPassword = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user || !user.isotpVerified) {
      return res.status(400).json({ message: "OTP Verification is required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    user.password = hashedPassword;
    user.isotpVerified = false;
    user.resetOtp = undefined;
    user.otpExpires = undefined;

    await user.save();
    res.status(200).json({ message: "Password Reset Successfully" });
  } catch (error) {
    res.status(500).json({ message: `Reset Password Error: ${error}` });
  }
};

export const googleAuth = async (req, res) => {
  try {
    const { name, email, role } = req.body;

    let user = await User.findOne({ email });
    if (!user) {
      if (!role) {
        return res.status(400).json({
          message: "Role is required for first-time Google signup",
        });
      }

      user = await User.create({
        name,
        email,
        role,
      });
    }

    // EXISTING USER → LOGIN ONLY
    // role is ignored completely here

    const token = await genToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      sameSite: "Strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    const { password: _, ...userData } = user.toObject();
    res.status(200).json(userData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};