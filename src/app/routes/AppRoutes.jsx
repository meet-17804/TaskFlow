import {
BrowserRouter,
Routes,
Route,
Navigate,
} from "react-router-dom";
import Login from "../../pages/auth/Login";
import Register from "../../pages/auth/Register";
import Dashboard from "../../pages/dashboard/Dashboard";
import Tasks from "../../pages/tasks/Tasks";
import CompletedTasks from "../../pages/tasks/CompletedTasks";

import OverdueTasks from "../../pages/tasks/OverdueTasks";
import Settings from "../../pages/settings/Settings";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoutes";
import AppLayout from "../layouts/AppLayout";
function AppRoutes() {
return (
<BrowserRouter>
<Routes>
{/* PUBLIC ROUTES */}
<Route
path="/"
element={
<PublicRoute>
<Login />
</PublicRoute>
}
/>
<Route
path="/register"
element={
<PublicRoute>
<Register />
</PublicRoute>
}
/>
{/* PROTECTED APP */}
<Route
element={
<ProtectedRoute>
<AppLayout />
</ProtectedRoute>
}
>
<Route
path="/dashboard"
element={<Dashboard />}
/>
<Route
path="/tasks"

element={<Tasks />}
/>
<Route
path="/completed"
element={<CompletedTasks />}
/>
<Route
path="/overdue"
element={<OverdueTasks />}
/>
<Route
path="/settings"
element={<Settings />}
/>
</Route>
{/* FALLBACK */}
<Route
path="*"
element={<Navigate to="/" replace />}
/>
</Routes>
</BrowserRouter>
);
}
export default AppRoutes;