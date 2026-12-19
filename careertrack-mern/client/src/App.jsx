
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";
import EditApplication from "./pages/EditApplication";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import "./index.css";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/signup"
          element={<Navigate to="/login?mode=register" replace />}
        />
        <Route path="/profile" element={<Profile />} />

        {/* CareerTrack dashboard and application pages */}
        <Route path="/" element={<Layout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="applications" element={<Applications />} />
          <Route path="add" element={<AddApplication />} />
          <Route path="edit/:id" element={<EditApplication />} />
        </Route>

        <Route
          path="*"
          element={
            <div className="page">
              <h1>Page not found</h1>
              <a href="/">Return to home</a>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
