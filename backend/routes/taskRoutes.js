import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controller/taskController.js";


// Create the router
const router = express.Router();

// Define routes
router.get("/api/tasks", getTasks);
router.post("/api/tasks", createTask);
router.put("/api/tasks/:id", updateTask);
router.delete("/api/tasks/:id", deleteTask);

export default router;
