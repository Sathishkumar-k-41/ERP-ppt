import { Navigate, Route, Routes } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./layouts/AppLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import ModulePage from "./pages/ModulePage";

const moduleRoutes = [
  ["employees", ["Admin", "Manager"]],
  ["attendance", ["Admin", "Manager", "Employee"]],
  ["inventory", ["Admin", "Manager", "Store Manager"]],
  ["material-usage", ["Admin", "Manager", "Store Manager", "Employee", "Laser Operator", "Bending Operator"]],
  ["production", ["Admin", "Manager", "Drawing", "Laser Operator", "Bending Operator", "Quality Engineer"]],
  ["quality", ["Admin", "Manager", "Quality Engineer"]],
  ["drawings", ["Admin", "Manager", "Drawing", "Laser Operator", "Bending Operator"]],
  ["dispatch", ["Admin", "Manager", "Driver"]],
  ["accounts", ["Admin", "Manager", "Accounts"]],
  ["reports", ["Admin", "Manager", "Accounts", "Store Manager", "Quality Engineer"]],
  ["settings", ["Admin"]]
];

function PrivateApp() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          {moduleRoutes.map(([path, allowedRoles]) => (
            <Route key={path} element={<ProtectedRoute allowedRoles={allowedRoles} />}>
              <Route path={path} element={<ModulePage />} />
            </Route>
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default function App() {
  return <AuthProvider><PrivateApp /></AuthProvider>;
}
