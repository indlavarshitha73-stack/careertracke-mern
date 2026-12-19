import mongoose from "mongoose";
import Application from "../models/Application.js";

const allowedStatuses = ["Applied", "Interview", "Selected", "Rejected", "On Hold"];
const allowedTypes = ["Internship", "Full-time", "Part-time", "Contract"];

function validatePayload(body, partial = false) {
  const errors = [];
  for (const field of ["companyName", "jobRole", "location", "jobType", "appliedDate"]) {
    if (!partial && (body[field] === undefined || String(body[field]).trim() === "")) errors.push(`${field} is required`);
  }
  if (body.companyName !== undefined && !String(body.companyName).trim()) errors.push("Company name cannot be empty");
  if (body.jobRole !== undefined && !String(body.jobRole).trim()) errors.push("Job role cannot be empty");
  if (body.location !== undefined && !String(body.location).trim()) errors.push("Location cannot be empty");
  if (body.jobType !== undefined && !allowedTypes.includes(body.jobType)) errors.push("Invalid job type");
  if (body.status !== undefined && !allowedStatuses.includes(body.status)) errors.push("Invalid application status");
  if (body.salary !== undefined && body.salary !== null && (Number.isNaN(Number(body.salary)) || Number(body.salary) < 0)) errors.push("Salary must be a non-negative number");
  if (body.appliedDate !== undefined && Number.isNaN(Date.parse(body.appliedDate))) errors.push("Applied date must be valid");
  if (body.jobLink && !/^https?:\/\//i.test(body.jobLink)) errors.push("Job link must start with http:// or https://");
  return errors;
}

export async function createApplication(req, res, next) {
  try {
    const errors = validatePayload(req.body);
    if (errors.length) return res.status(400).json({ success: false, message: errors.join(". ") });
    const application = await Application.create(req.body);
    res.status(201).json({ success: true, data: application });
  } catch (error) { next(error); }
}

export async function getApplications(req, res, next) {
  try {
    const { search = "", status, jobType, sort = "newest" } = req.query;
    const filter = {};
    if (status && allowedStatuses.includes(status)) filter.status = status;
    if (jobType && allowedTypes.includes(jobType)) filter.jobType = jobType;
    if (search.trim()) filter.$or = [
      { companyName: { $regex: search.trim(), $options: "i" } },
      { jobRole: { $regex: search.trim(), $options: "i" } }
    ];
    const sortOrder = sort === "oldest" ? 1 : -1;
    const applications = await Application.find(filter).sort({ appliedDate: sortOrder, createdAt: -1 }).lean();
    res.json({ success: true, count: applications.length, data: applications });
  } catch (error) { next(error); }
}

export async function getApplicationById(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid application ID" });
    const application = await Application.findById(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: "Application not found" });
    res.json({ success: true, data: application });
  } catch (error) { next(error); }
}

export async function updateApplication(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid application ID" });
    const errors = validatePayload(req.body, true);
    if (errors.length) return res.status(400).json({ success: false, message: errors.join(". ") });
    const application = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!application) return res.status(404).json({ success: false, message: "Application not found" });
    res.json({ success: true, data: application });
  } catch (error) { next(error); }
}

export async function deleteApplication(req, res, next) {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ success: false, message: "Invalid application ID" });
    const application = await Application.findByIdAndDelete(req.params.id);
    if (!application) return res.status(404).json({ success: false, message: "Application not found" });
    res.json({ success: true, message: "Application deleted successfully" });
  } catch (error) { next(error); }
}

export async function getStats(req, res, next) {
  try {
    const counts = await Application.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]);
    const byStatus = Object.fromEntries(allowedStatuses.map(s => [s, 0]));
    counts.forEach(item => { byStatus[item._id] = item.count; });
    res.json({ success: true, data: { total: Object.values(byStatus).reduce((a, b) => a + b, 0), byStatus } });
  } catch (error) { next(error); }
}
