import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";

import ProtectedRoutes from "./ProtectedRoutes";
import PublicRoute from "./PublicRoutes";

const AppRouter = () => {
  const Home = lazy(() => import("../pages/home/Home"));
  const ProjectViewer = lazy(
    () => import("../pages/projectViewer/ProjectViewer")
  );
  const Login = lazy(() => import("../pages/login/Login"));
  const NotFound = lazy(() => import("../pages/notFound/NotFound"));
  const Unauthorized = lazy(() => import("../pages/unauthorized/Unauthorized"));

  const ChangePassword = lazy(() => import("../components/ChangePassword"));

  const ProjectForm = lazy(() => import("../components/ProjectForm"));
  const ClientForm = lazy(() => import("../components/ClientForm"));
  const UserForm = lazy(() => import("../components/UserForm"));
  const Clients = lazy(() => import("../components/Clients"));
  const Users = lazy(() => import("../components/Users"));
  const Projects = lazy(() => import("../components/Projects"));

  return (
    <Suspense
      fallback={
        <main>
          <h1>Loading . . .</h1>
        </main>
      }
    >
      <Routes>
        {/* PUBLIC */}
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
        </Route>

        {/* PROTECTED */}
        <Route element={<ProtectedRoutes allowedRoles={["admin", "user"]} />}>
          <Route path="/" element={<Home />}>
            {/* Dashboard default */}
            <Route
              index
              element={
                <div className="flex items-center justify-center h-full">
                  <h1>Select an option from the sidebar</h1>
                </div>
              }
            />

            {/* Views */}
            <Route path="change-password" element={<ChangePassword />} />
            <Route path="create-project" element={<ProjectForm />} />
            <Route path="create-user" element={<UserForm />} />
            <Route path="create-client" element={<ClientForm />} />

            <Route path="view-users" element={<Users />} />
            <Route path="view-clients" element={<Clients />} />
            <Route path="view-projects" element={<Projects />} />

            {/* Single project */}
            <Route path="projects/:projectId" element={<ProjectViewer />} />
          </Route>

          <Route path="/unauthorized" element={<Unauthorized />} />
        </Route>

        {/* CATCH */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};

export default AppRouter;
