import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  assignment: { type: mongoose.Schema.Types.ObjectId, ref: "Assignment" },
  student: { type: mongoose.Schema.Types.ObjectId, ref: "Student" },
  fileUrl: String,
  submittedAt: { type: Date, default: Date.now },
  grade: Number
});

export default mongoose.model("Submission", submissionSchema);
