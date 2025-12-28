import Review from "../model/reviewModel.js";
import Course from "../model/courseModel.js";

export const addReview = async (req, res) => {
    try {
        const { courseId, rating, comment } = req.body;
        const userId = req.userId;

        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ message: "Course not found" });
        }
        
        const existingReview = await Review.findOne({ course: courseId, user: userId });
        if (existingReview) {
            return res.status(400).json({ message: "You have already reviewed this course" });
        }

        const newReview = await Review.create({
            course: courseId,
            user: userId,
            rating,
            comment
        });
        course.reviews.push(newReview._id);
        await course.save();
        return res.status(201).json(newReview);
    } catch (error) {
        return res.status(500).json({ message: `Add Review Error: ${error.message}` });
    }
};

export const getReviews = async (req, res) => {
    try {
        const reviews = await Review.find({}).populate("user", "name photoUrl role").sort({ createdAt: -1 });
        return res.status(200).json(reviews);
    } catch (error) {
        return res.status(500).json({ message: `Get Reviews Error: ${error.message}` });
    }
};