import mongoose from "mongoose";

const teacherSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  courses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Course" }]
});

export default mongoose.model("Teacher", teacherSchema);
