import type { ITask } from "../interfaces/ITask";

export const STATUS_STYLES: Record<
  ITask["status"],
  { column: string; card: string; badge: string }
> = {
  pending: {
    column: "bg-yellow-950/40 border-yellow-600",
    card: "border-l-4 border-yellow-500",
    badge: "text-yellow-500!",
  },
  "in progress": {
    column: "bg-blue-950/40 border-blue-600",
    card: "border-l-4 border-blue-500",
    badge: "text-blue-500! ",
  },
  completed: {
    column: "bg-green-950/40 border-green-600",
    card: "border-l-4 border-green-500",
    badge: "text-green-500!",
  },
  overdue: {
    column: "bg-red-950/40 border-red-600",
    card: "border-l-4 border-red-500",
    badge: "text-red-500!",
  },
};

export const PROJECT_STATUS_STYLES: Record<string, string> = {
  contacted: "text-blue-500!",
  quoted: "text-indigo-500!",
  approved: "text-green-500!",
  declined: "text-red-500!",
  new: "text-gray-500!",
  qualified: "text-teal-500!",
  converted: "text-purple-500!",
  lost: "text-red-700!",
  closed: "text-gray-700!",
  pending: "text-yellow-500!",
  "awaiting payment": "text-orange-500!",
};
