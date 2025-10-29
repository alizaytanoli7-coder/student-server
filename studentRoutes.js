import express from "express";
import Student from "../models/student.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const students = await Student.find().populate("enrolledCourses");
  res.json(students);
});

router.post("/", async (req, res) => {
  const newStudent = new Student(req.body);
  await newStudent.save();
  res.status(201).json(newStudent);
});

export default router;
