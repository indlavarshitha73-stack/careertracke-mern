import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { databaseMode } from "../config/db.js";
import { memoryAuthStore } from "../config/memoryAuthStore.js";

function token(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET || "careertrack-development-secret", { expiresIn: "7d" });
}

function publicUser(user) {
  const data = typeof user.toObject === "function" ? user.toObject() : { ...user };
  delete data.password;
  return data;
}

export async function register(req, res, next) {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ success: false, message: "Name, email and password are required" });
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6) return res.status(400).json({ success: false, message: "Enter a valid email and password of at least 6 characters" });
    if (databaseMode === "memory") {
      const user = await memoryAuthStore.create({ name, email, password });
      if (!user) return res.status(409).json({ success: false, message: "An account already exists with this email" });
      return res.status(201).json({ success: true, token: token(user), data: publicUser(user) });
    }
    if (await User.findOne({ email: email.toLowerCase().trim() })) return res.status(409).json({ success: false, message: "An account already exists with this email" });
    const user = await User.create({ name: name.trim(), email: email.toLowerCase().trim(), password: await bcrypt.hash(password, 10) });
    res.status(201).json({ success: true, token: token(user), data: publicUser(user) });
  } catch (error) { next(error); }
}

export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ success: false, message: "Email and password are required" });
    let user;
    if (databaseMode === "memory") user = await memoryAuthStore.findByEmail(email);
    else user = await User.findOne({ email: email.toLowerCase().trim() }).select("+password");
    if (!user || !(await bcrypt.compare(password, user.password))) return res.status(401).json({ success: false, message: "Invalid email or password" });
    res.json({ success: true, token: token(user), data: publicUser(user) });
  } catch (error) { next(error); }
}

export async function getProfile(req, res) {
  res.json({ success: true, data: publicUser(req.user) });
}

export async function updateProfile(req, res, next) {
  try {
    const allowed = ["name", "email", "phone", "college", "graduationDate", "image", "password"];
    const updates = {};
    allowed.forEach(field => { if (req.body[field] !== undefined) updates[field] = req.body[field]; });
    if (updates.email) updates.email = updates.email.toLowerCase().trim();
    if (updates.name !== undefined && !updates.name.trim()) return res.status(400).json({ success: false, message: "Name is required" });
    if (updates.password) {
      if (updates.password.length < 6) return res.status(400).json({ success: false, message: "Password must be at least 6 characters" });
      updates.password = await bcrypt.hash(updates.password, 10);
      allowed.push("password");
    }
    if (databaseMode === "memory") {
      const user = memoryAuthStore.update(req.user._id, updates);
      return res.json({ success: true, data: publicUser(user) });
    }
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true, runValidators: true });
    res.json({ success: true, data: publicUser(user) });
  } catch (error) { next(error); }
}
