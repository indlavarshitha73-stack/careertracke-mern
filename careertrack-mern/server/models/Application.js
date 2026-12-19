import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  companyName: { type: String, required: [true, "Company name is required"], trim: true, maxlength: 100 },
  jobRole: { type: String, required: [true, "Job role is required"], trim: true, maxlength: 120 },
  location: { type: String, required: [true, "Location is required"], trim: true, maxlength: 120 },
  jobType: { type: String, required: true, enum: ["Internship", "Full-time", "Part-time", "Contract"] },
  salary: { type: Number, min: [0, "Salary cannot be negative"], default: null },
  appliedDate: { type: Date, required: true },
  status: { type: String, enum: ["Applied", "Interview", "Selected", "Rejected", "On Hold"], default: "Applied" },
  jobLink: { type: String, trim: true, default: "" },
  notes: { type: String, trim: true, maxlength: 1000, default: "" }
}, { timestamps: true });

applicationSchema.index({ companyName: "text", jobRole: "text" });
export default mongoose.model("Application", applicationSchema);
