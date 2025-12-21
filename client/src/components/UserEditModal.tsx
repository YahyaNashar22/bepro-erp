import { useState } from "react";
import type { IUser } from "../interfaces/IUser";
import api from "../utils/axiosInstance";

const UserEditModal = ({
  user,
  onClose,
}: {
  user: IUser;
  onClose: () => void;
}) => {
  const [formData, setFormData] = useState({
    userId: user._id,
    username: user.username,
    email: user.email,
    phone: user.phone,
    role: user.role,
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmission = async () => {
    if (!formData.username) {
      alert("Please make sure you provide a username!");
      return;
    }

    setSubmitting(true);

    try {
      const res = await api.patch("/user/edit-user", formData);
      if (res.status === 200) alert("User updated!");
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
        <h3>Edit User</h3>
        <div className="flex flex-col gap-4 w-full">
          <label>
            username
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            />
          </label>

          <label>
            email
            <input
              type="email"
              name="email"
              placeholder="Email (optional)"
              value={formData.email}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            />
          </label>

          <label>
            phone
            <input
              type="text"
              name="phone"
              placeholder="Phone (optional)"
              value={formData.phone}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            />
          </label>

          <label>
            role
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </label>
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

export default UserEditModal;
