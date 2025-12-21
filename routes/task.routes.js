import express from "express";
import { createTask, deleteTask, editTask, getAllTasks } from "../controllers/task.controller.js";

const taskRouter = express.Router();

taskRouter.post("/create", createTask);
taskRouter.post("/all", getAllTasks);
taskRouter.patch("/edit", editTask);
taskRouter.delete("/delete/:taskId", deleteTask);

export default taskRouter;
