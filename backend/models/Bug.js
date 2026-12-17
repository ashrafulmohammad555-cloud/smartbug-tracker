import mongoose from "mongoose";

const bugSchema = new mongoose.Schema({
  title: { type: String, required: [true, "Title is required"], trim: true, minlength: [5, "Title must be at least 5 characters"], maxlength: [120, "Title must be at most 120 characters"] },
  description: { type: String, required: [true, "Description is required"], trim: true },
  stepsToReproduce: { type: String, trim: true, default: "" },
  severity: { type: String, enum: ["Low", "Medium", "High", "Critical"], default: "Medium" },
  status: { type: String, enum: ["Open", "In Progress", "Resolved"], default: "Open" },
  tags: { type: [String], default: [] }
}, { timestamps: true });

export default mongoose.model("Bug", bugSchema);
