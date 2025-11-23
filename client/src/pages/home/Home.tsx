import { Outlet } from "react-router";
import SidePanel from "../../components/sidePanel/SidePanel";

const Home = () => {
  return (
    <main className="flex">
      <SidePanel />

      <div className="flex-1 p-6">
        <Outlet />
      </div>
    </main>
  );
};

export default Home;
