import { Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Unauthorized from "../pages/Unauthorized";
import NotFound from "../pages/NotFound";
import TenderList from "../features/tender/pages/TenderList";
import TenderDetails from "../features/tender/pages/TenderDetails";
import CreateTender from "../features/tender/pages/CreateTender";
import EditTender from "../features/tender/pages/EditTender";

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Navigate to="/login" replace />} />

    <Route element={<AuthLayout />}>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Route>

    <Route element={<ProtectedRoute />}>
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tenders" element={<TenderList />} />
        <Route path="/tenders/:id" element={<TenderDetails />} />

        <Route
          element={
            <RoleRoute allowedRoles={["Admin", "Procurement Officer"]} />
          }
        >
          <Route path="/tenders/new" element={<CreateTender />} />
        </Route>

        <Route element={<RoleRoute allowedRoles={["Admin"]} />}>
          <Route path="/tenders/:id/edit" element={<EditTender />} />
        </Route>
      </Route>
    </Route>

    <Route path="/unauthorized" element={<Unauthorized />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
