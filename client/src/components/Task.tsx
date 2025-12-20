import type { ITask } from "../interfaces/ITask";

const Task = ({ task }: { task: ITask }) => {
  return (
    <div key={task._id} className="p-4 rounded-xl shadow ml-2">
      <h3 className="font-medium text-lg">{task.name}</h3>

      {task.description && (
        <p className="text-gray-600 mt-1">{task.description}</p>
      )}

      {task.deadline && (
        <p className="text-sm mt-2 text-gray-400">
          Due: {new Date(task.deadline).toLocaleString()}
        </p>
      )}
    </div>
  );
};

export default Task;
