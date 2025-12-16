import uploadOnCloudinary from "../config/cloudinary";
import Course from "../model/CourseController";

export const createCourse = async(req, res)=>{
    try {
        const [title, category] = req.body;
        if(!title || !category){
            return res.status(400).json({message: "Title and Category is required."});
        }
        const course = await Course.create({
            title,
            description,
            creator: req.userId
        })
    } catch (error) {
        res.status(500).json({ message: `Course Creation Error ${error}` });
    }
}

export const getPublishedCourses = async(req, res)=>{
    try {
        const courses = await Course.find({isPublished:true});
        if(!courses){
            res.status(400).json({ message: `Published Courses not found: ${error}` });
        }
        return res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: `Failed to fetch Published Courses ${error}` });
    }
}

export const getCreatorCourses = async(req, res)=>{
    try {
        const userId = req.userId;
        const courses = await Course.find({creator: userId});
         if(!courses){
            res.status(400).json({ message: `Creator Courses not found: ${error}` });
        }

        res.json(200).json(courses);
    } catch (error) {
        res.status(500).json({ message: `Failed to fetch Creator Courses ${error}` });
    }
}

export const editCourse = async(req, res)=>{
    try {
        const {courseId} = req.params;
        const course = await Course.findById(courseId);
        if(!course){
            return res.status(400).json({ message: `Course not found: ${error}` });
        }
        const {title, subTitle, category, description, level, isPublished, price}= req.body;
        let thumbanail;
        if(req.file){
            thumbanail = await uploadOnCloudinary(req.file.path);
        }
        const updatedCourse = {title, subTitle, description, category, level, isPublished, price, thumbanail};
        
        course = await Course.findByIdAndUpdate(courseId, updatedCourse, {new: true})
        return res.json(course);
    } catch (error) {
         res.status(500).json({ message: `Failed to edit course ${error}` });
    }
}

export const getCourseById = async(req, res)=>{
    try {
        const {courseId} = req.params;
        const course = await Course.findById(courseId);
        if(!course){
            return res.status(400).json({ message: `Course not found: ${error}` });
        }
        return res.status(200).json(course);
    } catch (error) {
        res.status(500).json({ message: `Failed to fetch course ${error}` });
    }
}

export const removeCourse = async(req, res)=>{
    try {
        const {courseId} = req.params;
        const course = await Course.findById(courseId);
        if(!course){
            return res.status(400).json({ message: `Course not found: ${error}` });
        }
        await Course.findByIdAndDelete(courseId, {new: true});
        return res.status(200).json({message: "Course Removed Successfully"});
    } catch (error) {
        res.status(500).json({ message: `Failed to delete course ${error}` });
    }
}