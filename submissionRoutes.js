import express from "express";
import Submission from "../models/submission.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const submissions = await Submission.find()
    .populate("assignment")
    .populate("student");
  res.json(submissions);
});

router.post("/", async (req, res) => {
  const submission = new Submission(req.body);
  await submission.save();
  res.status(201).json(submission);
});

router.put("/:id/grade", async (req, res) => {
  const { grade } = req.body;
  const updated = await Submission.findByIdAndUpdate(req.params.id, { grade }, { new: true });
  res.json(updated);
});

export default router;
