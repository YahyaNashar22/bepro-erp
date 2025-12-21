import { io } from "../index.js";

import Task from "../models/task.model.js";

export const createTask = async (req, res) => {
    try {

        const { name, description, assignee, project_id, deadline, files, price, status } = req.body;

        const task = new Task({ name, description, assignee, project_id, deadline, files, price, status });
        await task.save();

        io.to(project_id).emit("task_created", task);
        console.log("emitted to :", project_id);

        return res.status(201).json({ message: "task created", payload: task })
    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: "error creating task", error: error.message });
    }
}


export const getAllTasks = async (req, res) => {
    const { project_id } = req.body;
    const query = {};
    if (project_id) query.project_id;
    try {

        const tasks = await Task.find(query).populate(['project_id', 'assignee']).sort({ createdAt: -1 });
        return res.status(200).json({ message: "fetched successfully", payload: tasks });

    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: "error fetching tasks", error: error.message });
    }
}


export const editTask = async (req, res) => {
    try {
        const { taskId, name, description, assignee, project_id, deadline, files, price, status } = req.body;

        const task = await Task.findById(taskId);

        if (!task) return res.status(404).json({ message: "task does not exist" });

        const editedTask = await Task.findByIdAndUpdate(taskId, { taskId, name, description, assignee, project_id, deadline, files, price, status }, { new: true });

        io.to(editedTask.project_id.toString()).emit("task_updated", editedTask);
        console.log("emitted to :", editedTask.project_id.toString());


        return res.status(200).json({ message: "edited successfully", payload: editedTask });


    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: "error editing task", error: error.message });
    }
}


export const deleteTask = async (req, res) => {
    try {
        const { taskId } = req.params;

        const task = await Task.findById(taskId);

        if (!task) return res.status(404).json({ message: "task does not exist" });

        const deletedTask = await Task.findByIdAndDelete(taskId);

        io.to(task.project_id.toString()).emit("task_deleted", deletedTask);

        return res.status(200).json({ message: "deleted successfully", payload: deletedTask });


    } catch (error) {
        console.error(error.message);
        return res.status(500).json({ message: "error deleting task", error: error.message });
    }
}
