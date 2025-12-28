import uploadOnCloudinary from "../config/cloudinary.js";
import User from "../model/userModel.js";

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-password").populate('enrolledCourses');
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: `Get Current User Error: ${error}` });
  }
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { description, name } = req.body;
    let photoURL;
    if (req.file) {
      photoURL = await uploadOnCloudinary(req.file.path);
    }
    const updateData = {};
    if (name) updateData.name = name;
    if (description) updateData.description = description;
    if (photoURL) updateData.photoURL = photoURL;
    const user = await User.findByIdAndUpdate(userId, updateData, {
      new: true,
    }).select("-password");
    if(!user){
      return res.status(404).json({message: "User not found"})
    }
    await user.save();
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: `Update profile error: ${error}` });
  }
};

