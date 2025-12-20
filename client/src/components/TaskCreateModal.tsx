import type { Dispatch, SetStateAction } from "react";

interface TaskCreateModalProps {
  taskForm: {
    name: string;
    description: string;
    deadline: string;
    price: string;
  };
  setTaskForm: Dispatch<
    SetStateAction<{
      name: string;
      description: string;
      deadline: string;
      price: string;
    }>
  >;
  setOpenModal: Dispatch<SetStateAction<boolean>>;
  handleCreateTask: () => void;
}

const TaskCreateModal = ({
  taskForm,
  setTaskForm,
  setOpenModal,
  handleCreateTask,
}: TaskCreateModalProps) => {
  return (
    <div className="fixed inset-0 bg-white/20 flex items-center justify-center">
      <div className=" w-[400px] p-6 rounded-xl space-y-4">
        <h2 className="text-lg font-semibold">Create Task</h2>

        <input
          placeholder="Task name"
          className="border w-full px-3 py-2 rounded"
          value={taskForm.name}
          onChange={(e) => setTaskForm({ ...taskForm, name: e.target.value })}
        />

        <textarea
          placeholder="Description"
          className="border w-full px-3 py-2 rounded"
          value={taskForm.description}
          onChange={(e) =>
            setTaskForm({ ...taskForm, description: e.target.value })
          }
        />

        <input
          type="datetime-local"
          className="border w-full px-3 py-2 rounded"
          value={taskForm.deadline}
          onChange={(e) =>
            setTaskForm({ ...taskForm, deadline: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Price"
          className="border w-full px-3 py-2 rounded"
          value={taskForm.price}
          onChange={(e) => setTaskForm({ ...taskForm, price: e.target.value })}
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={() => setOpenModal(false)}
            className="px-4 py-2 rounded border"
          >
            Cancel
          </button>

          <button
            onClick={handleCreateTask}
            className="px-4 py-2 rounded bg-blue-600 text-white"
          >
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCreateModal;
