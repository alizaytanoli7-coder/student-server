import express from "express";
import Assignment from "../models/assignment.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const assignments = await Assignment.find().populate("course");
  res.json(assignments);
});

router.post("/", async (req, res) => {
  const assignment = new Assignment(req.body);
  await assignment.save();
  res.status(201).json(assignment);
});

export default router;
