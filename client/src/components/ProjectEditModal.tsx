/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import type { IProject } from "../interfaces/IProject";
import api from "../utils/axiosInstance";
import type { ProjectStatusEnum } from "../Enums/ProjectStatusEnum";
import type { ProjectType } from "../Enums/ProjectTypeEnum";
import type { ProjectSourceEnum } from "../Enums/ProjectSourceEnum";
import type { CurrencyEnum } from "../Enums/CurrencyEnum";
import type { IClient } from "../interfaces/IClient";
import type { IUser } from "../interfaces/IUser";
import { useAuth } from "../context/AuthContext";
import { AxiosError } from "axios";

const ProjectEditModal = ({
  project,
  onClose,
  fetchProject
}: {
  project: IProject;
  onClose: () => void;
  fetchProject: () => void;
}) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    projectId: project._id,
    userId: user?._id,
    name: project.name,
    description: project.description,
    client_id: project.client_id,
    responsible: project.responsible,
    status: project.status,
    type: project.type,
    source: project.source,
    source_info: project.source_info,
    currency: project.currency,
    quotation: project.quotation,
  });

  const [submitting, setSubmitting] = useState<boolean>(false);
  const [, setLoadingClients] = useState(true);
  const [clients, setClients] = useState<IClient[]>([]);
  const [users, setUsers] = useState<IUser[]>([]);
  const [, setLoadingUsers] = useState(true);

  const handleFetchClients = async () => {
    try {
      const res = await api.post("/client/all");
      setClients(res.data.payload);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingClients(false);
    }
  };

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
    handleFetchClients();
    handleFetchUsers();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Upload quotation file
  const handleQuotationUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fd = new FormData();
    fd.append("file", file);

    try {
      const res = await api.post("/upload/quotation", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setFormData((prev: any) => ({
        ...prev,
        quotation: res.data.payload,
      }));
    } catch (error) {
      console.error(error);
    }
  };

  const handleSubmission = async () => {
    if (!formData.name || !formData.responsible || !formData.client_id) {
      alert("please at least provide name, responsible and client");
      return;
    }

    setSubmitting(true);
    try {
      await api.patch("/project/edit", formData);
      fetchProject();
      onClose();
    } catch (error) {
      console.error(error);
      if (error instanceof AxiosError)
        alert(error.response?.data.message)
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-bg">
      <div className="modal-window flex flex-col items-start justify-between gap-2">
        <h3>Edit Project</h3>

        <div className="flex flex-col gap-4 w-full">
          {/* Project Name */}
          <label>
            Name
            <input
              type="text"
              name="name"
              required
              placeholder="Project Name"
              value={formData.name}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            />
          </label>

          {/* Project Description */}
          <label>
            Description
            <textarea
              name="description"
              required
              placeholder="Project Description"
              value={formData.description}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            />
          </label>

          {/* Select Client */}
          <label>
            Client
            <select
              name="client_id"
              required
              value={formData.client_id._id}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            >
              <option value="">Select Client</option>
              {clients.map((client) => (
                <option key={client._id} value={client._id}>
                  {client.name}
                </option>
              ))}
            </select>
          </label>

          {/* Select User */}
          <label>
            Responsible
            <select
              name="responsible"
              required
              value={formData.responsible._id}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            >
              <option value="">Select Responsible User</option>
              {users.map((user) => (
                <option key={user._id} value={user._id}>
                  {user.username}
                </option>
              ))}
            </select>
          </label>

          {/* Project Status */}
          <label>
            Status
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            >
              {(
                [
                  "contacted",
                  "quoted",
                  "approved",
                  "declined",
                  "new",
                  "qualified",
                  "converted",
                  "lost",
                  "closed",
                  "pending",
                  "awaiting payment",
                ] as ProjectStatusEnum[]
              ).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          {/* Project Type */}
          <label>
            Type
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            >
              {(
                [
                  "sale",
                  "purchase",
                  "rental",
                  "subscription",
                  "service",
                  "consulting",
                  "maintenance",
                  "upgrade",
                  "renewal",
                  "refund",
                  "exchange",
                  "trial",
                  "lead",
                  "follow_up",
                ] as ProjectType[]
              ).map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </label>

          {/* Project Source */}
          <label>
            Source
            <select
              name="source"
              value={formData.source}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            >
              {(
                [
                  "not selected",
                  "website",
                  "facebook",
                  "instagram",
                  "tiktok",
                  "google_ads",
                  "referral",
                  "walk_in",
                  "email_campaign",
                  "cold_call",
                  "whatsapp",
                  "linkedin",
                  "partner",
                  "event",
                  "other",
                ] as ProjectSourceEnum[]
              ).map((src) => (
                <option key={src} value={src}>
                  {src}
                </option>
              ))}
            </select>
          </label>

          {/* Source Info */}
          <label>
            Source Info
            <input
              type="text"
              name="source_info"
              required
              placeholder="Source Info"
              value={formData.source_info}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            />
          </label>

          {/* Currency */}
          <label>
            Currency
            <select
              name="currency"
              value={formData.currency}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            >
              {(
                [
                  "AED",
                  "SAR",
                  "QAR",
                  "KWD",
                  "BHD",
                  "OMR",
                  "EGP",
                  "LYD",
                  "DZD",
                  "TND",
                  "MAD",
                  "SDG",
                  "SOS",
                  "DJF",
                  "IQD",
                  "SYP",
                  "LBP",
                  "YER",
                  "JOD",
                  "USD",
                  "EUR",
                  "GBP",
                  "CAD",
                  "AUD",
                  "NZD",
                  "CHF",
                  "JPY",
                  "CNY",
                  "INR",
                  "TRY",
                  "RUB",
                  "BRL",
                  "MXN",
                  "ZAR",
                ] as CurrencyEnum[]
              ).map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          {/* Upload Quotation */}
          <div>
            <label>
              Upload / Change Quotation
              <input
                type="file"
                onChange={handleQuotationUpload}
                className="block w-full text-sm"
              />
            </label>
            {formData.quotation && (
              <p className="text-green-400 text-xs mt-1">
                Uploaded: {formData.quotation}
              </p>
            )}
          </div>
        </div>

        <div className="flex w-full items-center justify-between mt-4">
          <button onClick={onClose}>close</button>
          <button
            className="btn-secondary ml-auto"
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

export default ProjectEditModal;
