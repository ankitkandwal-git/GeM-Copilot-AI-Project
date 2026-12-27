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
import VendorList from "../features/vendor/pages/VendorList";
import VendorDetails from "../features/vendor/pages/VendorDetails";
import CreateVendor from "../features/vendor/pages/CreateVendor";
import EditVendor from "../features/vendor/pages/EditVendor";
import MyVendorProfile from "../features/vendor/pages/MyVendorProfile";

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

        <Route path="/vendors" element={<VendorList />} />
        <Route path="/vendors/me" element={<MyVendorProfile />} />
        <Route path="/vendors/:id" element={<VendorDetails />} />

        <Route element={<RoleRoute allowedRoles={["Admin", "Vendor"]} />}>
          <Route path="/vendors/new" element={<CreateVendor />} />
          <Route path="/vendors/:id/edit" element={<EditVendor />} />
        </Route>
      </Route>
    </Route>

    <Route path="/unauthorized" element={<Unauthorized />} />
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
