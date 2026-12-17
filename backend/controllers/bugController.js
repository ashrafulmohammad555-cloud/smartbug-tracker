import Bug from "../models/Bug.js";

export async function getBugs(req, res, next) {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== "All") filter.status = req.query.status;
    if (req.query.severity && req.query.severity !== "All") filter.severity = req.query.severity;
    if (req.query.search?.trim()) {
      const regex = new RegExp(req.query.search.trim(), "i");
      filter.$or = [{ title: regex }, { description: regex }, { tags: regex }];
    }
    const [bugs, total, open, inProgress, resolved, critical] = await Promise.all([
      Bug.find(filter).sort({ createdAt: -1 }), Bug.countDocuments(), Bug.countDocuments({ status: "Open" }),
      Bug.countDocuments({ status: "In Progress" }), Bug.countDocuments({ status: "Resolved" }),
      Bug.countDocuments({ severity: "Critical" })
    ]);
    res.json({ bugs, stats: { total, open, inProgress, resolved, critical } });
  } catch (error) { next(error); }
}

export async function createBug(req, res, next) {
  try { res.status(201).json(await Bug.create(req.body)); } catch (error) { next(error); }
}

export async function updateBug(req, res, next) {
  try {
    const allowedFields = ["title", "description", "stepsToReproduce", "severity", "status", "tags"];
    const updates = {};
    for (const field of allowedFields) if (Object.prototype.hasOwnProperty.call(req.body, field)) updates[field] = req.body[field];
    const bug = await Bug.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!bug) return res.status(404).json({ message: "Bug not found" });
    res.json(bug);
  } catch (error) { next(error); }
}

export async function deleteBug(req, res, next) {
  try {
    const bug = await Bug.findByIdAndDelete(req.params.id);
    if (!bug) return res.status(404).json({ message: "Bug not found" });
    res.json({ message: "Bug deleted" });
  } catch (error) { next(error); }
}
