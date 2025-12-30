import { useEffect, useState } from "react";
import api from "../utils/axiosInstance";
import type { IProject } from "../interfaces/IProject";
import { useAuth } from "../context/AuthContext";
import Loading from "./Loading";
import { useNavigate } from "react-router";
import ProjectEditModal from "./ProjectEditModal";
import { AxiosError } from "axios";
import { PROJECT_STATUS_STYLES } from "../utils/constants";

const Projects = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<IProject[]>([]);
  const [projectEditModal, setProjectEditModal] = useState<boolean>(false);
  const [selectedProject, setSelectedProject] = useState<IProject | null>(null);

  const handleFetch = async () => {
    try {
      const res = await api.post("/project/all");
      setProjects(res.data.payload);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;

    try {
      await api.post(`/project/delete`, {
        userId: user?._id,
        projectId: id,
      });
      setProjects((prev) => prev.filter((p) => p._id !== id));
    } catch (error) {
      console.error(error);
      if (error instanceof AxiosError)
        alert(error.response?.data.message ?? "could not delete");
    }
  };

  useEffect(() => {
    handleFetch();
  }, []);

  const openEditModal = (project: IProject) => {
    if (project.responsible._id !== user?._id && user?.role !== "admin") {
      alert("only project responsible or admin can edit!");
      return;
    }
    setSelectedProject(project);
    setProjectEditModal(true);
  };

  const closeEditModal = () => {
    setSelectedProject(null);
    setProjectEditModal(false);
    handleFetch();
  };

  if (loading) return <Loading />;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Projects</h2>

      {projects.length === 0 ? (
        <p>No projects found</p>
      ) : (
        <ul className="space-y-4">
          {projects.map((project) => (
            <li
              key={project._id}
              className="p-4 border border-gray-700 rounded-lg bg-[#1a1a1a]"
            >
              <div className="flex justify-between items-center mb-2">
                <div className="flex flex-col gap-2">
                  <p className="text-2xl! font-medium">{project.name}</p>

                  <p
                    className={`text-sm ${
                      PROJECT_STATUS_STYLES[project.status]
                    }`}
                  >
                    Status: {project.status}
                  </p>

                  <p className="text-sm text-gray-400">Type: {project.type}</p>

                  <p className="text-sm text-gray-400">
                    Source: {project.source}
                  </p>

                  <p className="text-sm text-gray-400">
                    Currency: {project.currency}
                  </p>

                  <p className="text-sm text-gray-400">
                    Client: {project.client_id?.name || "Unknown"}
                  </p>
                </div>
              </div>

              <hr className="w-full border-white/10 mt-10 mb-6" />

              <div className="flex gap-3 mt-3">
                <button onClick={() => navigate("/projects/" + project._id)}>
                  Details
                </button>

                <button onClick={() => openEditModal(project)}>Edit</button>

                <button
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(project._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {projectEditModal && (
        <ProjectEditModal
          project={selectedProject!}
          onClose={closeEditModal}
          fetchProject={handleFetch}
        />
      )}
    </div>
  );
};

export default Projects;
