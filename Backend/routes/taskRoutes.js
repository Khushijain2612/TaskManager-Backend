const express= require("express");
const { createTask, getAllTasks, getTaskById, deleteTask } = require("../controllers/taskController");
const {protect}= require("../middleware/authMiddleware");
const router= express.Router();
router.post("/", protect, createTask);
router.get("/Alltasks",protect, getAllTasks);
router.get("/:id",protect, getTaskById);
router.delete("/tasks/:id", protect, deleteTask);

module.exports= router