import { useEffect, useMemo, useState } from "react";
import api from "../../utils/axiosInstance";
import type { IProject } from "../../interfaces/IProject";
import type { ITask } from "../../interfaces/ITask";
import Loading from "../../components/Loading";
import { useParams } from "react-router";
import TaskCreateModal from "../../components/TaskCreateModal";
import Task from "../../components/Task";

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
                <Task task={task} />
              ))}
            </div>
          ))}
        </div>
      )}

      {/* ------------ CREATE MODAL ------------ */}
      {openModal && (
        <TaskCreateModal
          taskForm={taskForm}
          setTaskForm={setTaskForm}
          setOpenModal={setOpenModal}
          handleCreateTask={handleCreateTask}
        />
      )}
    </div>
  );
};

export default ProjectViewer;
