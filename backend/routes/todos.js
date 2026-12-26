const express = require("express");
const mongoose = require("mongoose");
const Todo = require("../models/Todo");

const router = express.Router();

const FILTERS = {
  all: () => ({}),
  completed: () => ({ isCompleted: true }),
  pending: () => ({ isCompleted: false }),
  high: () => ({ priority: "High" }),
  overdue: () => ({ isCompleted: false, deadline: { $lt: new Date() } }),
};

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const EDITABLE = ["title", "description", "deadline", "priority"];
const pick = (body) =>
  Object.fromEntries(EDITABLE.filter((k) => body && body[k] !== undefined).map((k) => [k, body[k]]));

const checkId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ success: false, message: "Mã công việc không hợp lệ" });
  }
  next();
};

const notFound = (res) => res.status(404).json({ success: false, message: "Không tìm thấy công việc" });

// Chức năng 2 + 6: danh sách và lọc
// GET /api/todos?filter=all|completed|pending|high|overdue&priority=Low|Medium|High&q=từ khóa
router.get("/", async (req, res, next) => {
  try {
    const filter = req.query.filter || "all";
    if (!FILTERS[filter]) {
      return res.status(400).json({ success: false, message: "Bộ lọc không hợp lệ" });
    }
    const query = FILTERS[filter]();

    const { priority, q } = req.query;
    if (priority !== undefined) {
      if (!["Low", "Medium", "High"].includes(priority)) {
        return res.status(400).json({ success: false, message: "Mức độ ưu tiên không hợp lệ" });
      }
      query.priority = priority;
    }
    if (typeof q === "string" && q.trim()) {
      query.title = { $regex: escapeRegex(q.trim()), $options: "i" };
    }

    const todos = await Todo.find(query).sort({ deadline: 1 });
    res.json({ success: true, total: todos.length, data: todos });
  } catch (err) {
    next(err);
  }
});

// Chức năng 7: thống kê (phải đặt trước /:id)
router.get("/stats", async (req, res, next) => {
  try {
    const [total, completed, pending, overdue] = await Promise.all([
      Todo.countDocuments(FILTERS.all()),
      Todo.countDocuments(FILTERS.completed()),
      Todo.countDocuments(FILTERS.pending()),
      Todo.countDocuments(FILTERS.overdue()),
    ]);
    res.json({ success: true, data: { total, completed, pending, overdue } });
  } catch (err) {
    next(err);
  }
});

// Chức năng 1: thêm công việc
router.post("/", async (req, res, next) => {
  try {
    const todo = await Todo.create(pick(req.body));
    res.status(201).json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
});

// Chức năng 3: cập nhật công việc
router.put("/:id", checkId, async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, pick(req.body), {
      returnDocument: "after",
      runValidators: true,
    });
    if (!todo) return notFound(res);
    res.json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
});

// Chức năng 5: đổi trạng thái hoàn thành <-> chưa hoàn thành
router.patch("/:id/toggle", checkId, async (req, res, next) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return notFound(res);
    todo.isCompleted = !todo.isCompleted;
    await todo.save();
    res.json({ success: true, data: todo });
  } catch (err) {
    next(err);
  }
});

// Chức năng 4: xóa công việc
router.delete("/:id", checkId, async (req, res, next) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return notFound(res);
    res.json({ success: true, message: "Đã xóa công việc", data: todo });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
