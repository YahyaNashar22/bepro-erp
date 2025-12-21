import type { IProject } from "./IProject";
import type { IUser } from "./IUser";

export interface ITask {
  _id: string;
  name: string;
  description: string;
  assignee: IUser;
  project_id: IProject;
  deadline: Date | null;
  files: string[];
  price: string;
  status: "pending" | "completed" | "in progress" | "overdue";
}
