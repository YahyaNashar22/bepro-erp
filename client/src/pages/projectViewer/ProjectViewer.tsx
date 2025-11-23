import { useEffect, useMemo, useState } from "react";
import api from "../../utils/axiosInstance";
import type { IProject } from "../../interfaces/IProject";
import type { ITask } from "../../interfaces/ITask";
import Loading from "../../components/Loading";
import { useParams } from "react-router";

const ProjectViewer = () => {
  const { projectId } = useParams<{ projectId: string }>();

  const [project, setProject] = useState<IProject | null>(null);
  const [projectLoading, setProjectLoading] = useState<boolean>(true);

  const [tasks, setTasks] = useState<ITask[]>([]);
  const [tasksLoading, setTasksLoading] = useState<boolean>(false);

  const [selectedDate, setSelectedDate] = useState<string>("");

  const [openModal, setOpenModal] = useState(false);
  const [taskForm, setTaskForm] = useState({
    name: "",
    description: "",
    deadline: "",
    price: "",
  });

  const handleCreateTask = async () => {
    try {
      await api.post("/task/create", {
        ...taskForm,
        project_id: projectId,
      });

      setOpenModal(false);
      setTaskForm({ name: "", description: "", deadline: "", price: "" });

      fetchTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const fetchProject = async () => {
    setProjectLoading(true);

    try {
      const response = await api.post("/project/single", { projectId });
      setProject(response.data.payload);
    } catch (error) {
      console.log(error);
    } finally {
      setProjectLoading(false);
    }
  };

  const fetchTasks = async () => {
    setTasksLoading(true);

    try {
      const response = await api.post("/task/all", { projectId });
      setTasks(response.data.payload);
    } catch (error) {
      console.log(error);
    } finally {
      setTasksLoading(false);
    }
  };

  useEffect(() => {
    if (projectId) fetchProject();
  }, [projectId]);

  useEffect(() => {
    if (project?._id) fetchTasks();
  }, [project]);

  const filteredTasks = useMemo(() => {
    return tasks
      .filter((task) => {
        if (!selectedDate || !task.deadline) return true;

        const taskDate = new Date(task.deadline).toISOString().split("T")[0];
        return taskDate === selectedDate;
      })
      .sort((a, b) => {
        const aDate = a.deadline ? new Date(a.deadline).getTime() : Infinity;
        const bDate = b.deadline ? new Date(b.deadline).getTime() : Infinity;
        return aDate - bDate;
      });
  }, [tasks, selectedDate]);

  const groupedTasks = useMemo(() => {
    return filteredTasks.reduce((acc: Record<string, ITask[]>, task) => {
      const date = task.deadline
        ? new Date(task.deadline).toDateString()
        : "No Deadline";

      if (!acc[date]) acc[date] = [];
      acc[date].push(task);

      return acc;
    }, {});
  }, [filteredTasks]);

  if (!projectId) return <p>Select a project</p>;

  if (projectLoading) return <Loading />;

  return (
    <div className="p-6 space-y-6">
      {/* ------------ PROJECT INFO ------------ */}
      <div className=" rounded-xl p-5 shadow flex justify-between">
        <div>
          <h1 className="text-2xl font-bold">{project?.name}</h1>
          <p className="text-gray-600 mt-1">
            {project?.description || "No description"}
          </p>
        </div>

        <button onClick={() => setOpenModal(true)}>+ Create Task</button>
      </div>

      {/* ------------ FILTER ------------ */}
      <div className="flex items-center gap-4">
        <label className="font-medium">Filter by date:</label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          className="border px-3 py-2 rounded-lg"
        />

        {selectedDate && (
          <button
            onClick={() => setSelectedDate("")}
            className="text-sm text-red-500"
          >
            Clear
          </button>
        )}
      </div>

      {/* ------------ TASK LIST ------------ */}
      {tasksLoading ? (
        <p>Loading tasks...</p>
      ) : Object.keys(groupedTasks).length === 0 ? (
        <p>No tasks found</p>
      ) : (
        <div className="space-y-8 border-l-2 border-blue-600 pl-6">
          {Object.entries(groupedTasks).map(([date, tasks]) => (
            <div key={date} className="space-y-4">
              <div className="font-semibold text-blue-600 text-lg">{date}</div>

              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="bg-white p-4 rounded-xl shadow ml-2"
                >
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
              ))}
            </div>
          ))}
        </div>
      )}

      {/* ------------ CREATE MODAL ------------ */}
      {openModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white w-[400px] p-6 rounded-xl space-y-4">
            <h2 className="text-lg font-semibold">Create Task</h2>

            <input
              placeholder="Task name"
              className="border w-full px-3 py-2 rounded"
              value={taskForm.name}
              onChange={(e) =>
                setTaskForm({ ...taskForm, name: e.target.value })
              }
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
              onChange={(e) =>
                setTaskForm({ ...taskForm, price: e.target.value })
              }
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
      )}
    </div>
  );
};

export default ProjectViewer;
