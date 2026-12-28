import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";
import PageLoader from "../components/common/PageLoader";

const Login = lazy(() => import("../pages/Login"));
const Register = lazy(() => import("../pages/Register"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const Profile = lazy(() => import("../pages/Profile"));
const Unauthorized = lazy(() => import("../pages/Unauthorized"));
const ServerError = lazy(() => import("../pages/ServerError"));
const NotFound = lazy(() => import("../pages/NotFound"));
const TenderList = lazy(() => import("../features/tender/pages/TenderList"));
const TenderDetails = lazy(() => import("../features/tender/pages/TenderDetails"));
const CreateTender = lazy(() => import("../features/tender/pages/CreateTender"));
const EditTender = lazy(() => import("../features/tender/pages/EditTender"));
const VendorList = lazy(() => import("../features/vendor/pages/VendorList"));
const VendorDetails = lazy(() => import("../features/vendor/pages/VendorDetails"));
const CreateVendor = lazy(() => import("../features/vendor/pages/CreateVendor"));
const EditVendor = lazy(() => import("../features/vendor/pages/EditVendor"));
const MyVendorProfile = lazy(() => import("../features/vendor/pages/MyVendorProfile"));
const BidList = lazy(() => import("../pages/bids/BidList"));
const BidDetails = lazy(() => import("../pages/bids/BidDetails"));
const SubmitBid = lazy(() => import("../pages/bids/SubmitBid"));
const EditBid = lazy(() => import("../pages/bids/EditBid"));
const DocumentList = lazy(() => import("../pages/documents/DocumentList"));
const DocumentDetails = lazy(() => import("../pages/documents/DocumentDetails"));
const UploadDocument = lazy(() => import("../pages/documents/UploadDocument"));

const AppRoutes = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/profile" element={<Profile />} />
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

          <Route
            element={
              <RoleRoute
                allowedRoles={["Admin", "Procurement Officer", "Vendor"]}
              />
            }
          >
            <Route path="/bids" element={<BidList />} />
            <Route path="/bids/:id" element={<BidDetails />} />
          </Route>

          <Route element={<RoleRoute allowedRoles={["Vendor"]} />}>
            <Route path="/bids/new" element={<SubmitBid />} />
            <Route path="/bids/:id/edit" element={<EditBid />} />
          </Route>

          <Route path="/documents" element={<DocumentList />} />
          <Route path="/documents/:id" element={<DocumentDetails />} />

          <Route
            element={
              <RoleRoute allowedRoles={["Admin", "Procurement Officer"]} />
            }
          >
            <Route path="/documents/upload" element={<UploadDocument />} />
          </Route>
        </Route>
      </Route>

      <Route path="/unauthorized" element={<Unauthorized />} />
      <Route path="/500" element={<ServerError />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);

export default AppRoutes;
