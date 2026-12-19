import crypto from "node:crypto";
import bcrypt from "bcryptjs";

const users = [];

export const memoryAuthStore = {
  async create({ name, email, password }) {
    const normalizedEmail = email.toLowerCase().trim();
    if (users.some(user => user.email === normalizedEmail)) return null;
    const user = {
      _id: crypto.randomBytes(12).toString("hex"),
      name: name.trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 10),
      phone: "",
      college: "",
      graduationDate: null,
      image: ""
    };
    users.push(user);
    return user;
  },
  async findByEmail(email) {
    return users.find(user => user.email === email.toLowerCase().trim()) || null;
  },
  get(id) {
    return users.find(user => user._id === id) || null;
  },
  update(id, data) {
    const user = users.find(item => item._id === id);
    if (!user) return null;
    Object.assign(user, data);
    return user;
  }
};
