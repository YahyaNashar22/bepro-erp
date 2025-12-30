import { useEffect, useState } from "react";
import api from "../utils/axiosInstance";
import type { IClient } from "../interfaces/IClient";
import Loading from "./Loading";
import ClientDetailsModal from "./ClientDetailsModal";
import ClientEditModal from "./ClientEditModal";
import { AxiosError } from "axios";

const Clients = () => {
  const [loading, setLoading] = useState(true);
  const [clients, setClients] = useState<IClient[]>([]);
  const [clientDetailsModal, setClientDetailsModal] = useState<boolean>(false);
  const [clientEditModal, setClientEditModal] = useState<boolean>(false);
  const [selectedClient, setSelectedClient] = useState<IClient | null>(null);

  const handleFetch = async () => {
    try {
      const res = await api.post("/client/all");
      setClients(res.data.payload);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this client?")) return;

    try {
      await api.delete(`/client/delete/${id}`);
      setClients((prev) => prev.filter((c) => c._id !== id));
    } catch (error) {
      console.error(error);
      if (error instanceof AxiosError) alert(error.response?.data.message);
    }
  };

  useEffect(() => {
    handleFetch();
  }, []);

  const openDetailsModal = (client: IClient) => {
    setSelectedClient(client);
    setClientDetailsModal(true);
  };

  const closeDetailsModal = () => {
    setSelectedClient(null);
    setClientDetailsModal(false);
  };

  const openEditModal = (client: IClient) => {
    setSelectedClient(client);
    setClientEditModal(true);
  };

  const closeEditModal = () => {
    setSelectedClient(null);
    setClientEditModal(false);
    handleFetch();
  };

  if (loading) return <Loading />;

  return (
    <div className="p-4">
      <h2 className="text-xl font-semibold mb-4">Clients</h2>

      {clients.length === 0 ? (
        <p>No clients found</p>
      ) : (
        <ul className="space-y-4">
          {clients.map((client) => (
            <li
              key={client._id}
              className="p-4 border border-gray-700 rounded-lg bg-[#1a1a1a]"
            >
              <div className="flex justify-between items-center mb-2">
                <div className="flex flex-col gap-2">
                  <p className="text-lg font-medium">{client.name}</p>
                  <p className="text-sm text-gray-400! italic">
                    {client.company_name}
                  </p>
                  <p className="text-sm text-gray-400!">{client.phone}</p>
                </div>
              </div>

              <hr className="w-full border-white/10 mt-10 mb-6" />

              <div className="flex gap-3 mt-3">
                <button onClick={() => openDetailsModal(client)}>
                  Details
                </button>

                <button onClick={() => openEditModal(client)}>Edit</button>

                <button
                  className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                  onClick={() => handleDelete(client._id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      {clientDetailsModal && (
        <ClientDetailsModal
          client={selectedClient!}
          onClose={closeDetailsModal}
        />
      )}
      {clientEditModal && (
        <ClientEditModal client={selectedClient!} onClose={closeEditModal} />
      )}
    </div>
  );
};

export default Clients;
