import type { IClient } from "../interfaces/IClient";

const ClientDetailsModal = ({
  client,
  onClose,
}: {
  client: IClient;
  onClose: () => void;
}) => {
  return (
    <div className="modal-bg">
      <div
        className="modal-window flex flex-col items-start justify-between gap-2 
  [&>p]:flex
  [&>p]:items-center
  [&>p]:justify-between
  [&>p]:w-full
  [&>p]:font-bold
  [&>p]:text-xl
 "
      >
        <h3>Client Details</h3>
        <p>
          name: &#9;
          <span className="text-lg! text-[#646cff]!">{client.name}</span>
        </p>
        <p>
          phone: &#9;
          <span className="text-lg! text-[#646cff]!">{client.phone}</span>
        </p>
        <p>
          email: &#9;
          <span className="text-lg! text-[#646cff]!">{client.email}</span>
        </p>
        <p>
          address: &#9;
          <span className="text-lg! text-[#646cff]!">{client.address}</span>
        </p>
        <p>
          company: &#9;
          <span className="text-lg! text-[#646cff]!">
            {client.company_name}
          </span>
        </p>
        <button className="btn-secondary ml-auto mt-4" onClick={onClose}>
          close
        </button>
      </div>
    </div>
  );
};

export default ClientDetailsModal;
