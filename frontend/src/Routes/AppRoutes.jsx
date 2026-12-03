import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";
import Landing from "../pages/Landing";
import Signup from "../pages/Signup";
import Login from "../pages/Login";
import OtpVerification from "../pages/OtpVerification";
import AdminProtectedRoute from "../ProtectedRoutes/AdminProtectedRoute";
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminLayout from "../Layouts/AdminLayout";
import ManagerLayout from "../Layouts/ManagerLayout";
import ManagerProtectedRoute from "../ProtectedRoutes/ManagerProtectedRote";
import UserProtectedRoute from "../ProtectedRoutes/UserProtectedRoute";
import UserLayout from "../Layouts/UserLayout";
import UsersManagement from "../pages/admin/UsersManagement";
import WorkspaceManagement from "../pages/admin/WorkspaceManagement";
import ViewWorkspace from "../pages/admin/ViewWorkspace";
import ViewUser from "../pages/admin/ViewUser";
import TaskManagement from "../pages/admin/TaskManagement";
import ViewTask from "../pages/admin/ViewTask";
import Notificaton from "../pages/admin/Notificaton";
import ActivityLog from "../pages/admin/ActivityLog";
import Dashboard from "../pages/member/Dashboard";
import Workspace from "../pages/member/Workspace";
import MemberTask from "../pages/member/MemberTask";
import MemberComments from "../pages/member/MemberComments";
import MemberNotification from "../pages/member/MemberNotification";
import MemberActivity from "../pages/member/activityLog/MemberActivity";
import MemberProfile from "../pages/member/MemberProfile";
import TaskView from "../pages/member/tasks/TaskView";
import WorkspaceDetails from "../pages/member/workspaceDetail/WorkspaceDetails";

function AppRoutes() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />}></Route>
        <Route path="/verify-otp" element={<OtpVerification />} />
        {/* admin routes are called here */}
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<UsersManagement />} />
          <Route path="workspaces" element={<WorkspaceManagement />} />
          <Route path="workspace/view/:id" element={<ViewWorkspace />} />
          <Route path="user/:id" element={<ViewUser />} />
          <Route path="tasks" element={<TaskManagement />} />
          <Route path="tasks/view/:id" element={<ViewTask />} />
          <Route path="notifications" element={<Notificaton />} />
          <Route path="activity" element={<ActivityLog />} />
        </Route>

        {/* manager Routes aare called here */}
        <Route
          path="/manager"
          element={
            <ManagerProtectedRoute>
              <ManagerLayout />
            </ManagerProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={"manager dashboard"} />
        </Route>

        {/* user routes are called here  */}
        <Route
          path="/user"
          element={
            <UserProtectedRoute>
              <UserLayout />
            </UserProtectedRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="workspaces" element={<Workspace />} />
          <Route path="workspace/view/:id" element={<WorkspaceDetails />} />
          <Route path="tasks" element={<MemberTask />} />
          <Route path="tasks/view/:id" element={<TaskView />} />
          <Route path="comments" element={<MemberComments />} />
          <Route path="notifications" element={<MemberNotification />} />
          <Route path="activity" element={<MemberActivity />} />
          <Route path="profile" element={<MemberProfile />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default AppRoutes;
