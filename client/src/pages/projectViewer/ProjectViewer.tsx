import { useCallback, useEffect, useMemo, useState } from "react";
import api from "../../utils/axiosInstance";
import type { IProject } from "../../interfaces/IProject";
import type { ITask } from "../../interfaces/ITask";
import Loading from "../../components/Loading";
import { useParams } from "react-router";
import TaskCreateModal from "../../components/TaskCreateModal";
import Task from "../../components/Task";
import TaskEditModal from "../../components/TaskEditModal";
import { STATUS_STYLES } from "../../utils/constants";
import { socket } from "../../utils/socket";
import ProjectEditModal from "../../components/ProjectEditModal";
import { useAuth } from "../../context/AuthContext";

const ProjectViewer = () => {
  const KANBAN_COLUMNS = useMemo(
    () =>
      ["pending", "in progress", "completed", "overdue"] as ITask["status"][],
    []
  );

  const { projectId } = useParams<{ projectId: string }>();

  const { user } = useAuth();

  const [project, setProject] = useState<IProject | null>(null);
  const [projectLoading, setProjectLoading] = useState<boolean>(true);
  const [editProjectModal, setEditProjectModal] = useState<boolean>(false);

  const [tasks, setTasks] = useState<ITask[]>([]);
  const [tasksLoading, setTasksLoading] = useState<boolean>(false);

  const [taskEditModal, setTaskEditModal] = useState<boolean>(false);
  const [selectedTask, setSelectedTask] = useState<ITask | null>(null);

  const [selectedDate, setSelectedDate] = useState<string>("");

  const [openModal, setOpenModal] = useState(false);
  const [taskForm, setTaskForm] = useState({
    name: "",
    description: "",
    deadline: "",
    price: "",
    assignee: "",
  });

  const openEditModal = (task: ITask) => {
    setSelectedTask(task);
    setTaskEditModal(true);
  };

  const closeEditModal = () => {
    setSelectedTask(null);
    setTaskEditModal(false);
  };

  const handleCreateTask = async () => {
    try {
      await api.post("/task/create", {
        ...taskForm,
        project_id: projectId,
      });

      setOpenModal(false);
      setTaskForm({
        name: "",
        description: "",
        deadline: "",
        price: "",
        assignee: "",
      });
    } catch (error) {
      console.error(error);
    }
  };

  const fetchProject = useCallback(async () => {
    setProjectLoading(true);

    try {
      const response = await api.post("/project/single", { projectId });
      setProject(response.data.payload);
    } catch (error) {
      console.log(error);
    } finally {
      setProjectLoading(false);
    }
  }, [projectId]);

  const fetchTasks = useCallback(async () => {
    setTasksLoading(true);

    try {
      const response = await api.post("/task/all", { projectId });
      setTasks(response.data.payload);
    } catch (error) {
      console.log(error);
    } finally {
      setTasksLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    if (projectId) fetchProject();
  }, [projectId]);

  useEffect(() => {
    if (!projectId) return;

    socket.emit("join_project", projectId);

    return () => {
      socket.emit("leave_project", projectId);
    };
  }, [projectId]);

  useEffect(() => {
    if (project?._id) fetchTasks();
  }, [project]);

  useEffect(() => {
    const onTaskCreated = () => fetchTasks();
    const onTaskUpdated = () => fetchTasks();
    const onTaskDeleted = () => fetchTasks();
    const onProjectEdited = () => fetchProject();

    socket.on("task_created", onTaskCreated);
    socket.on("task_updated", onTaskUpdated);
    socket.on("task_deleted", onTaskDeleted);
    socket.on("project_updated", onProjectEdited);

    return () => {
      socket.off("task_created", onTaskCreated);
      socket.off("task_updated", onTaskUpdated);
      socket.off("task_deleted", onTaskDeleted);
      socket.off("project_updated", onProjectEdited);
    };
  }, [projectId]);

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

  const kanbanTasks = useMemo(() => {
    return KANBAN_COLUMNS.reduce((acc, status) => {
      acc[status] = filteredTasks.filter(
        (task) => (task.status ?? "in progress") === status
      );
      return acc;
    }, {} as Record<ITask["status"], ITask[]>);
  }, [filteredTasks, KANBAN_COLUMNS]);

  if (!projectId) return <p>Select a project</p>;

  if (projectLoading) return <Loading />;

  return (
    <div className="p-6 space-y-6">
      {/* ------------ PROJECT INFO ------------ */}
      <div className="rounded-xl p-5 shadow flex justify-between flex-wrap-reverse">
        <div>
          <h1 className="text-2xl font-bold">
            {project?.name}{" "}
            {project?.quotation && (
              <a
                href={
                  import.meta.env.VITE_BACKEND_URL + "/" + project.quotation
                }
                download={`Quotation-${project.name}-${project.quotation}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-500 hover:text-blue-700 underline px-2 py-1 border border-blue-500 rounded-md transition"
              >
                Download Quotation
              </a>
            )}
          </h1>
          <p className="text-gray-600 mt-1 italic">
            {project?.description || "No description"}
          </p>
        </div>

        <div>
          <button onClick={() => setOpenModal(true)}>➕ Create Task</button>
          <button
            onClick={() => {
              if (
                project?.responsible._id !== user?._id &&
                user?.role !== "admin"
              ) {
                alert("only project responsible or admin can edit!");
                return;
              }
              setEditProjectModal(true);
            }}
          >
            ✏️ Edit Project
          </button>
        </div>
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

      {/* ------------ KANBAN BOARD ------------ */}
      {tasksLoading ? (
        <p>Loading tasks...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {KANBAN_COLUMNS.map((status) => (
            <div
              key={status}
              className={`rounded-xl p-4 shadow-2xl border ${STATUS_STYLES[status].column}`}
            >
              <h3 className="font-semibold text-center mb-4 capitalize">
                {status}
              </h3>

              <div className="space-y-3">
                {kanbanTasks[status].length === 0 ? (
                  <p className="text-sm text-gray-400 text-center">No tasks</p>
                ) : (
                  kanbanTasks[status].map((task) => (
                    <Task
                      key={task._id}
                      task={task}
                      onClick={() => openEditModal(task)}
                    />
                  ))
                )}
              </div>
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
      {/* ------------ EDIT MODAL ------------ */}

      {taskEditModal && (
        <TaskEditModal task={selectedTask!} onClose={closeEditModal} />
      )}

      {editProjectModal && (
        <ProjectEditModal
          project={project!}
          onClose={() => setEditProjectModal(false)}
        />
      )}
    </div>
  );
};

export default ProjectViewer;
