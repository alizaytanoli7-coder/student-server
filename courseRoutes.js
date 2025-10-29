import express from "express";
import Course from "../models/course.js";
import Student from "../models/student.js";
import Teacher from "../models/teacher.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const courses = await Course.find()
    .populate("teacher")
    .populate("students");
  res.json(courses);
});

router.post("/", async (req, res) => {
  const { title, description, teacher } = req.body;
  const course = new Course({ title, description, teacher });
  await course.save();


  await Teacher.findByIdAndUpdate(teacher, { $push: { courses: course._id } });

  res.status(201).json(course);
});

router.post("/:courseId/enroll", async (req, res) => {
  const { studentId } = req.body;
  const course = await Course.findById(req.params.courseId);
  course.students.push(studentId);
  await course.save();

  await Student.findByIdAndUpdate(studentId, { $push: { enrolledCourses: course._id } });

  res.json({ message: "Student enrolled successfully" });
});

export default router;
