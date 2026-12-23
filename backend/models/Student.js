import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Student name is required"],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "Email address is required"],
      trim: true,
      lowercase: true,
      unique: true,
    },
    rollNumber: {
      type: String,
      required: [true, "Roll number is required"],
      trim: true,
      unique: true,
    },
    branch: {
      type: String,
      required: [true, "Branch is required"],
      enum: ["CSE", "IT", "ECE", "ME"],
    },
  },
  { timestamps: true },
);

export default mongoose.model("Student", studentSchema);