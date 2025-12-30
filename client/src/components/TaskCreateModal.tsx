import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import type { IUser } from "../interfaces/IUser";
import api from "../utils/axiosInstance";

interface TaskCreateModalProps {
  taskForm: {
    name: string;
    description: string;
    deadline: string;
    price: string;
    assignee: string | null;
  };
  setTaskForm: Dispatch<
    SetStateAction<{
      name: string;
      description: string;
      deadline: string;
      price: string;
      assignee: string | null;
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
  const [users, setUsers] = useState<IUser[]>([]);
  const [loadingUsers, setLoadingUsers] = useState(true);

  const handleFetchUsers = async () => {
    try {
      const res = await api.post("/user/all");
      setUsers(res.data.payload);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingUsers(false);
    }
  };

  useEffect(() => {
    handleFetchUsers();
  }, []);
  return (
    <div className="modal-bg">
      <div className="modal-window">
        <h2 className="text-lg font-semibold">Create Task</h2>
        <div className="flex flex-col gap-4 w-full">
          <label>
            Name
            <input
              placeholder="Task name"
              className="border w-full px-3 py-2 rounded"
              value={taskForm.name}
              onChange={(e) =>
                setTaskForm({ ...taskForm, name: e.target.value })
              }
            />
          </label>

          <label>
            Description
            <textarea
              placeholder="Description"
              className="border w-full px-3 py-2 rounded"
              value={taskForm.description}
              onChange={(e) =>
                setTaskForm({ ...taskForm, description: e.target.value })
              }
            />
          </label>

          <label>
            Deadline
            <input
              type="date"
              className="border w-full px-3 py-2 rounded"
              value={taskForm.deadline}
              onChange={(e) =>
                setTaskForm({ ...taskForm, deadline: e.target.value })
              }
            />
          </label>

          <label>
            Price
            <input
              type="number"
              placeholder="Price"
              className="border w-full px-3 py-2 rounded"
              value={taskForm.price}
              onChange={(e) =>
                setTaskForm({ ...taskForm, price: e.target.value })
              }
            />
          </label>

          <label>
            Assignee
            <select
              name="assignee"
              value={taskForm?.assignee ?? ""}
              onChange={(e) =>
                setTaskForm({ ...taskForm, assignee: e.target.value })
              }
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            >
              <option value="">Select Assignee</option>
              {!loadingUsers &&
                users.map((user) => (
                  <option key={user._id} value={user._id}>
                    {user.username}
                  </option>
                ))}
            </select>
          </label>
        </div>

        <div className="flex w-full items-center justify-between mt-4">
          <button onClick={() => setOpenModal(false)}>Cancel</button>

          <button onClick={handleCreateTask} className="btn-secondary ml-auto">
            Create
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskCreateModal;
