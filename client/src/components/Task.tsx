import type { ITask } from "../interfaces/ITask";
import { STATUS_STYLES } from "../utils/constants";

const Task = ({ task, onClick }: { task: ITask; onClick: () => void }) => {
  const STATUS_CARD: Record<ITask["status"], string> = {
    pending: "border-yellow-500",
    "in progress": "border-blue-500",
    completed: "border-green-500 opacity-80",
    overdue: "border-red-500",
  };



  return (
    <div
      onClick={onClick}
      className={`p-4 rounded-xl shadow bg-gray-900 cursor-pointer border-l-4 hover:-translate-y-0.5 transition-transform
 ${STATUS_CARD[task.status]}`}
    >
      <h5 className="font-medium text-lg">{task.name}</h5>

      {task.price && (
        <p className="text-gray-400! mt-1 italic">${task.price}</p>
      )}

      {task.description && (
        <p className="text-gray-600! mt-1">{task.description}</p>
      )}

      {task.deadline && (
        <p className="text-sm mt-2 text-gray-400! italic">
          {new Date(task.deadline).toISOString().split("T")[0]}
        </p>
      )}

      {task.assignee && (
        <p>
          <span className="font-bold text-violet-500!">
            {task.assignee.username}
          </span>
        </p>
      )}

      <span
        className={`inline-block mt-2 text-xs rounded capitalize ${
          STATUS_STYLES[task.status].badge
        }`}
      >
        {task.status}
      </span>
    </div>
  );
};

export default Task;
