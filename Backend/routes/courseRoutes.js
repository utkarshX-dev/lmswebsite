import express from 'express';
import { createCourse, getCreatorCourses, getPublishedCourses, removeCourse, editCourse, getCourseById } from '../controller/courseController.js';
import {createLecture, getLectures, editLecture, removeLecture, getCreator, getCoursesByCreator} from '../controller/courseController.js';
import isAuth from '../middlewares/isAuth.js';
import upload from '../middlewares/multer.js';
import { searchWithAi } from '../controller/searchController.js';

const courseRouter = express.Router();

courseRouter.post("/create", isAuth, createCourse);
courseRouter.get("/getpublished", getPublishedCourses);
courseRouter.get("/getcreator", isAuth, getCreatorCourses);
courseRouter.post("/editcourse/:courseId", isAuth, upload.single("thumbnail"), editCourse);
courseRouter.get("/getcourse/:courseId", isAuth, getCourseById);
courseRouter.delete("/remove/:courseId", isAuth, removeCourse);


//lecture routes
courseRouter.post("/createLecture/:courseId", isAuth, createLecture);
courseRouter.get("/courseLecture/:courseId", isAuth, getLectures);
courseRouter.post("/editLecture/:lectureId", isAuth, upload.single("videoUrl"), editLecture);
courseRouter.delete("/removeLecture/:lectureId", isAuth, removeLecture);

//creator routes
courseRouter.get("/creator/:userId", getCreator);
courseRouter.get("/creator/:userId/courses", getCoursesByCreator);

//search with ai
courseRouter.post("/search", searchWithAi);
export default courseRouter;