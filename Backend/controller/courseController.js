import uploadOnCloudinary from "../config/cloudinary.js";
import Course from "../model/courseModel.js";
import Lecture from "../model/lectureModel.js";
import User from "../model/userModel.js";
export const createCourse = async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title || !category) {
      return res
        .status(400)
        .json({ message: "Title and Category is required." });
    }
    const course = await Course.create({
      title,
      category,
      creator: req.userId,
    });
    return res.status(201).json(course);
  } catch (error) {
    return res.status(500).json({ message: `Course Creation Error ${error}` });
  }
};

export const getPublishedCourses = async (req, res) => {
  try {
    const courses = await Course.find({ isPublished: true }).populate("lectures");
    if (!courses) {
      return res
        .status(400)
        .json({ message: `Published Courses not found: ${error}` });
    }
    return res.status(200).json(courses);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Failed to fetch Published Courses ${error}` });
  }
};

export const getCreatorCourses = async (req, res) => {
  try {
    const userId = req.userId;
    const courses = await Course.find({ creator: userId });
    if (!courses) {
      return res
        .status(400)
        .json({ message: `Creator Courses not found: ${error}` });
    }

    return res.status(200).json(courses);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Failed to fetch Creator Courses ${error}` });
  }
};

export const editCourse = async (req, res) => {
  try {
    const { courseId } = req.params;

    let course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }

    const {
      title,
      subTitle,
      category,
      description,
      level,
      isPublished,
      price,
    } = req.body;

    let thumbnail = course.thumbnail;

    if (req.file) {
      thumbnail = await uploadOnCloudinary(req.file.path);
    }

    course = await Course.findByIdAndUpdate(
      courseId,
      {
        title,
        subTitle,
        description,
        category,
        level,
        isPublished,
        price,
        thumbnail,
      },
      { new: true }
    );

    return res.json(course);
  } catch (error) {
    return res.status(500).json({
      message: `Failed to edit course: ${error.message}`,
    });
  }
};

export const getCourseById = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(400).json({ message: `Course not found: ${error}` });
    }
    return res.status(200).json(course);
  } catch (error) {
    return res.status(500).json({ message: `Failed to fetch course ${error}` });
  }
};

export const removeCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(400).json({ message: `Course not found: ${error}` });
    }
    await Course.findByIdAndDelete(courseId, { new: true });
    return res.status(200).json({ message: "Course Removed Successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Failed to delete course ${error}` });
  }
};

export const createLecture = async (req, res) => {
  try {
    const { lectureTitle } = req.body;
    const { courseId } = req.params;

    if(!lectureTitle){
      return  res.status(400).json({message: "Lecture Title is required"})
    }
    const lecture = await Lecture.create({
      lectureTitle,
    });

    const course = await Course.findById(courseId);
    if(!course){
      return res.status(404).json({message: "Course not found"})
    }
    course.lectures.push(lecture._id);
    await course.save();
    return res.status(201).json({lecture, course});
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Failed to create lecture ${error}` });  
  }
};

export const getLectures = async (req, res) => {
  try {
    const { courseId } = req.params;
    const course = await Course.findById(courseId).populate("lectures");
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    return res.status(200).json(course.lectures);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Failed to fetch lectures ${error}` });
  }
};

export const editLecture = async (req, res) => {
  try {
    const { lectureId } = req.params;
    const { lectureTitle, isPreviewFree } = req.body;

    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }

    if (req.file) {
  const uploadedVideo = await uploadOnCloudinary(req.file.path);
  lecture.videoUrl = uploadedVideo;
  console.log("VIDEO URL SAVED:", lecture.videoUrl);
}

    if (lectureTitle) lecture.lectureTitle = lectureTitle;
    lecture.isPreviewFree =
      isPreviewFree !== undefined ? isPreviewFree : lecture.isPreviewFree;

    await lecture.save();
    return res.status(200).json(lecture);
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Failed to edit lecture ${error}` });
  }
};

export const removeLecture = async (req, res) => {
  try {
    const { lectureId } = req.params;

    const lecture = await Lecture.findById(lectureId);
    if (!lecture) {
      return res.status(404).json({ message: "Lecture not found" });
    }
    await Course.updateOne(
      { lectures: lectureId },
      { $pull: { lectures: lectureId } }
    );
    await Lecture.findByIdAndDelete(lectureId);
    return res.status(200).json({ message: "Lecture removed successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: `Failed to remove lecture ${error}` });
  }
};

export const getCreator = async (req, res) => {
  try {
    const { userId } = req.params;
    const user = await User.findById(userId).select("-password");

    if (!user) {
      return res.status(404).json({ message: "Creator not found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch creator",
      error: error.message,
    });
  }
};
export const getCoursesByCreator = async (req, res) => {
  try {
    const { userId } = req.params;

    const courses = await Course.find({
      creator: userId,
      isPublished: true,
    });

    return res.status(200).json(courses);
  } catch (error) {
    return res.status(500).json({
      message: "Failed to fetch courses by creator",
      error: error.message,
    });
  }
};
