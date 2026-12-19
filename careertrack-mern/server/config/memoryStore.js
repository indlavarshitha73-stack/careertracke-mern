import crypto from "node:crypto";

const applications = [];

function clone(value) {
  return value == null ? value : JSON.parse(JSON.stringify(value));
}

function toApplication(body) {
  return {
    ...body,
    salary: body.salary === "" || body.salary == null ? null : Number(body.salary),
    status: body.status || "Applied",
    source: body.source || "Other",
    jobLink: body.jobLink || "",
    experience: body.experience || "Fresher",
    resumeName: body.resumeName || "",
    concern: body.concern || "",
    notes: body.notes || "",
    interviewDate: body.interviewDate || null,
    interviewTime: body.interviewTime || "",
    interviewRound: body.interviewRound || "",
    interviewMode: body.interviewMode || "",
    interviewLocation: body.interviewLocation || "",
    interviewLink: body.interviewLink || "",
    interviewNotes: body.interviewNotes || "",
    followUpDate: body.followUpDate || null,
    reminderCompleted: Boolean(body.reminderCompleted)
  };
}

export const memoryStore = {
  create(body, userId) {
    const now = new Date();
    const application = {
      _id: crypto.randomBytes(12).toString("hex"),
      user: userId,
      ...toApplication(body),
      createdAt: now,
      updatedAt: now
    };
    applications.unshift(application);
    return clone(application);
  },
  list({ search = "", status, jobType, sort = "newest", userId } = {}) {
    let result = applications.filter(application => {
      const matchesUser = !userId || application.user === userId;
      const matchesStatus = !status || application.status === status;
      const matchesType = !jobType || application.jobType === jobType;
      const query = search.trim().toLowerCase();
      const matchesSearch = !query || application.companyName.toLowerCase().includes(query)
        || application.jobRole.toLowerCase().includes(query);
      return matchesUser && matchesStatus && matchesType && matchesSearch;
    });
    result.sort((a, b) => {
      const dateDifference = new Date(b.appliedDate) - new Date(a.appliedDate);
      return sort === "oldest" ? -dateDifference : dateDifference;
    });
    return clone(result);
  },
  get(id, userId) {
    return clone(applications.find(application => application._id === id && (!userId || application.user === userId)) || null);
  },
  update(id, body, userId) {
    const index = applications.findIndex(application => application._id === id && (!userId || application.user === userId));
    if (index === -1) return null;
    applications[index] = {
      ...applications[index],
      ...toApplication({ ...applications[index], ...body }),
      updatedAt: new Date()
    };
    return clone(applications[index]);
  },
  remove(id, userId) {
    const index = applications.findIndex(application => application._id === id && (!userId || application.user === userId));
    if (index === -1) return null;
    return clone(applications.splice(index, 1)[0]);
  },
  stats(userId) {
    const byStatus = { Applied: 0, Interview: 0, Selected: 0, Rejected: 0, "On Hold": 0 };
    applications.filter(application => !userId || application.user === userId).forEach(application => { byStatus[application.status] = (byStatus[application.status] || 0) + 1; });
    return clone(byStatus);
  }
};
