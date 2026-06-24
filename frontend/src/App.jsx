import { BrowserRouter, Routes, Route } from "react-router-dom";

// 🔥 PAGES
import Login from "./Pages/Login";
import UserDashboard from "./Pages/UserDashboard";

// 🔥 ADMIN STRUCTURE
import AdminLayout from "./Pages/AdminLayout";
import AdminDashboard from "./Pages/AdminDashboard";
import Users from "./Pages/Users";
import Devices from "./Pages/Devices";
import Logs from "./Pages/Logs";
import Settings from "./Pages/Settings";
import Signup from "./Pages/Signup";



export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* 🔐 LOGIN */}
        <Route path="/" element={<Login />} />

        <Route path="/signup" element={<Signup />} />

        {/* 👤 USER */}
        <Route path="/user" element={<UserDashboard />} />

        {/* 🧠 ADMIN (NESTED ROUTES) */}
        <Route path="/admin" element={<AdminLayout />}>

          {/* DEFAULT */}
          <Route index element={<AdminDashboard />} />

          {/* SUB PAGES */}
          <Route path="users" element={<Users />} />
          <Route path="devices" element={<Devices />} />
          <Route path="logs" element={<Logs />} />
          <Route path="settings" element={<Settings />} />

        </Route>

      </Routes>
    </BrowserRouter>
  );
}