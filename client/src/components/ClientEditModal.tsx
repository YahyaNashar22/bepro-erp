import { useState } from "react";
import type { IClient } from "../interfaces/IClient";
import api from "../utils/axiosInstance";
import { useAuth } from "../context/AuthContext";

const ClientEditModal = ({
  client,
  onClose,
}: {
  client: IClient;
  onClose: () => void;
}) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    userId: user?._id,
    clientId: client._id,
    name: client.name,
    email: client.email,
    phone: client.phone,
    address: client.address,
    company_name: client.company_name,
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmission = async () => {
    if (!formData.name) {
      alert("Please make sure you provide a client name!");
      return;
    }

    setSubmitting(true);

    try {
      const res = await api.patch("/client/edit", formData);
      if (res.status === 200) alert("Client updated!");
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-bg">
      <div className="modal-window flex flex-col items-start justify-between gap-2">
        <h3>Edit Client</h3>
        <div className="flex flex-col gap-4 w-full">
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
          />

          <input
            type="text"
            name="address"
            placeholder="address"
            value={formData.address}
            onChange={handleChange}
            className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
          />

          <input
            type="text"
            name="company_name"
            placeholder="Company Name"
            value={formData.company_name}
            onChange={handleChange}
            className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
          />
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

export default ClientEditModal;
