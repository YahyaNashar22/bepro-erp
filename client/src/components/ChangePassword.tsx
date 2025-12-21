import { useState } from "react";
import api from "../utils/axiosInstance";
import { useAuth } from "../context/AuthContext";

const ChangePassword = () => {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    userId: user?._id,
    oldPassword: "",
    newPassword: "",
  });

  const [submitting, setSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmission = async () => {
    if (!formData.oldPassword || !formData.newPassword) {
      alert("Please make sure you entered all fields");
      return;
    }

    setSubmitting(true);

    try {
      const res = await api.patch("/user/change-password", formData);
      if (res.status === 200) alert("Password Changed!");
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
      setFormData({
        userId: user?._id,
        oldPassword: "",
        newPassword: "",
      });
    }
  };
  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-6">Change Password</h2>
      <div className="flex flex-col gap-4">
        <label>
          old password
          <input
            type="password"
            name="oldPassword"
            placeholder="Old Password"
            value={formData.oldPassword}
            onChange={handleChange}
            className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
          />
        </label>

        <label>
          new password
          <input
            type="password"
            name="newPassword"
            placeholder="New Password"
            value={formData.newPassword}
            onChange={handleChange}
            className="bg-[#1a1a1a] border border-gray-700 p-2 rounded-md"
          />
        </label>

        <button
          disabled={submitting}
          onClick={handleSubmission}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg mt-3 disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Change Password"}
        </button>
      </div>
    </div>
  );
};

export default ChangePassword;
