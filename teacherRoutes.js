import express from "express";
import Teacher from "../models/teacher.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const teachers = await Teacher.find().populate("courses");
  res.json(teachers);
});

router.post("/", async (req, res) => {
  const newTeacher = new Teacher(req.body);
  await newTeacher.save();
  res.status(201).json(newTeacher);
});

export default router;
