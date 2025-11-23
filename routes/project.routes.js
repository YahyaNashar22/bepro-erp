import express from "express";
import { createProject, deleteProject, deleteProjectFile, editProject, getAllProjects, getProjectById } from "../controllers/project.controller.js";

const projectRouter = express.Router();

projectRouter.post("/create", createProject);
projectRouter.post("/all", getAllProjects);
projectRouter.patch("/edit", editProject);
projectRouter.delete("/delete", deleteProject);
projectRouter.delete("/delete-file", deleteProjectFile);
projectRouter.post("/single", getProjectById);

export default projectRouter;
