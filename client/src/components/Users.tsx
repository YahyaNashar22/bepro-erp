import { useEffect, useState } from "react";

import api from "../utils/axiosInstance";
import type { IUser } from "../interfaces/IUser";
import Loading from "./Loading";
import UserDetailsModal from "./UserDetailsModal";
import UserEditModal from "./UserEditModal";
import { AxiosError } from "axios";

// TODO: add reset password for already signed in user

const Users = () => {
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<IUser[]>([]);
  const [userDetailsModal, setUserDetailsModal] = useState<boolean>(false);
  const [userEditModal, setUserEditModal] = useState<boolean>(false);
  const [selectedUser, setSelectedUser] = useState<IUser | null>(null);

  const handleFetch = async () => {
    try {
      const res = await api.post("/user/all");
      setUsers(res.data.payload);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this user?")) return;

    try {
      await api.delete(`/user/${id}`);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (error) {
      console.error(error);
      if (error instanceof AxiosError) alert(error.response?.data.message);
    }
  };

  useEffect(() => {
    handleFetch();
  }, []);

  const openDetailsModal = (user: IUser) => {
    setSelectedUser(user);
    setUserDetailsModal(true);
  };

  const closeDetailsModal = () => {
    setSelectedUser(null);
    setUserDetailsModal(false);
  };

  const openEditModal = (user: IUser) => {
    setSelectedUser(user);
    setUserEditModal(true);
  };

  const closeEditModal = () => {
    setSelectedUser(null);
    setUserEditModal(false);
    handleFetch();
  };

  if (loading) return <Loading />;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Users</h2>

      {users.length === 0 ? (
        <p>No users found</p>
      ) : (
        <ul className="space-y-4">
          {users.map((user) => (
            <li
              key={user._id}
              className="p-4 border border-gray-700 rounded-lg bg-[#1a1a1a]"
            >
              <div className="flex justify-between items-center mb-2">
                <div className="flex flex-col gap-2">
                  <p className="text-lg font-medium">{user.username}</p>

                  <p className="text-sm text-gray-400">
                    {user.email || "No email"}
                  </p>

                  <p className="text-sm text-gray-400">
                    {user.phone || "No phone"}
                  </p>

                  <p className="text-sm text-gray-400 capitalize">
                    Role: {user.role}
                  </p>
                </div>
              </div>

              <hr className="w-full border-white/10 mt-10 mb-6" />

              <div className="flex gap-3 mt-3">
                <button onClick={() => openDetailsModal(user)}>Details</button>

                <button onClick={() => openEditModal(user)}>Edit</button>

                <button
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(user._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {userDetailsModal && (
        <UserDetailsModal user={selectedUser!} onClose={closeDetailsModal} />
      )}
      {userEditModal && (
        <UserEditModal user={selectedUser!} onClose={closeEditModal} />
      )}
    </div>
  );
};

export default Users;
