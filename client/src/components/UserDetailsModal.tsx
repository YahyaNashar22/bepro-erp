import type { IUser } from "../interfaces/IUser";

const UserDetailsModal = ({
  user,
  onClose,
}: {
  user: IUser;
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
        <h3>User Details</h3>
        <p>
          username: &#9;
          <span className="text-lg! text-[#646cff]!">{user.username}</span>
        </p>
        <p>
          role: &#9;
          <span className="text-lg! text-[#646cff]!">{user.role}</span>
        </p>
        <p>
          phone: &#9;
          <span className="text-lg! text-[#646cff]!">{user.phone}</span>
        </p>
        <p>
          email: &#9;
          <span className="text-lg! text-[#646cff]!">{user.email}</span>
        </p>
        <button className="btn-secondary ml-auto mt-4" onClick={onClose}>
          close
        </button>
      </div>
    </div>
  );
};

export default UserDetailsModal;
