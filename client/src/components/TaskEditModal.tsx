import { useEffect, useState } from "react";
import type { ITask } from "../interfaces/ITask";
import api from "../utils/axiosInstance";
import type { IUser } from "../interfaces/IUser";

type TaskForm = {
  taskId: string;
  name: string;
  description: string;
  deadline: string;
  price: string;
  assignee: string;
  status: string;
};

const TaskEditModal = ({
  task,
  onClose,
  fetchTasks,
}: {
  task: ITask;
  onClose: () => void;
  fetchTasks: () => void;
}) => {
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

  const [formData, setFormData] = useState<TaskForm>({
    taskId: task._id,
    name: task.name,
    description: task.description,
    deadline: task.deadline
      ? new Date(task.deadline)?.toISOString().slice(0, 16)
      : "",
    price: task.price,
    assignee: task.assignee?._id ?? "",
    status: task.status,
  });

  const [submitting, setSubmitting] = useState(false);

  const handleSubmission = async () => {
    setSubmitting(true);

    try {
      await api.patch("/task/edit", {
        ...formData,
        deadline: formData.deadline ? new Date(formData.deadline) : null,
        assignee: formData.assignee === "" ? null : formData.assignee,
      });
      fetchTasks();
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteTask = async () => {
    await api.delete("/task/delete/" + task._id);
    fetchTasks();
    onClose();
  };

  return (
    <div className="modal-bg">
      <div className="modal-window flex flex-col items-start justify-between gap-2">
        <h3>Edit Task</h3>
        <div className="flex flex-col gap-4 w-full">
          <label>
            Name
            <input
              placeholder="Task name"
              className="border w-full px-3 py-2 rounded"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </label>

          <label>
            Description
            <textarea
              placeholder="Description"
              className="border w-full px-3 py-2 rounded"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
            />
          </label>

          <label>
            Deadline
            <input
              type="date"
              className="border w-full px-3 py-2 rounded"
              value={
                formData.deadline
                  ? new Date(formData.deadline).toISOString().split("T")[0]
                  : "no deadline"
              }
              onChange={(e) =>
                setFormData({ ...formData, deadline: e.target.value })
              }
            />
          </label>

          <label>
            Price
            <input
              type="number"
              placeholder="Price"
              className="border w-full px-3 py-2 rounded"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: e.target.value })
              }
            />
          </label>

          <label>
            Assignee
            <select
              name="assignee"
              value={formData.assignee}
              onChange={(e) =>
                setFormData({ ...formData, assignee: e.target.value })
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

          <label>
            Status
            <select
              name="status"
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            >
              <option value="">Select Status</option>
              {["pending", "completed", "in progress", "overdue"].map(
                (s, index) => (
                  <option key={index} value={s}>
                    {s}
                  </option>
                )
              )}
            </select>
          </label>
        </div>

        <div className="flex w-full items-center justify-between mt-4">
          <button onClick={onClose}>close</button>
          <button
            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded ml-auto mr-2"
            onClick={handleDeleteTask}
          >
            delete
          </button>
          <button
            className="btn-secondary"
            disabled={submitting}
            onClick={handleSubmission}
          >
            {submitting ? "submitting" : "submit"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskEditModal;
