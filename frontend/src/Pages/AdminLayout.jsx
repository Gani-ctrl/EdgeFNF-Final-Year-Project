import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Monitor,
  FileText,
  Settings,
  LogOut,
  Bell,
  Search
} from "lucide-react";

export default function AdminLayout() {

  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const activeClass = (path) =>
    location.pathname === path
      ? "bg-white/10 text-white"
      : "text-gray-400 hover:bg-white/5 hover:text-white";

  return (
    <div className="flex min-h-screen bg-gray-100">

      {/* 🔥 SIDEBAR */}
      <div className="w-64 bg-gradient-to-b from-indigo-900 to-indigo-800 text-white flex flex-col justify-between shadow-xl">

        {/* TOP */}
        <div>

          {/* LOGO */}
          <div className="p-6 border-b border-gray-800">
            <h1 className="text-xl font-semibold tracking-wide">
              EdgeFNF
            </h1>
            <p className="text-xs text-gray-400 mt-1">
              Fake News Detection
            </p>
          </div>

          {/* NAV */}
          <nav className="mt-6 space-y-1 px-3">

            <Link to="/admin" className={`flex items-center gap-3 px-4 py-2 rounded-md transition ${activeClass("/admin")}`}>
              <LayoutDashboard size={18} />
              Dashboard
            </Link>

            <Link to="/admin/users" className={`flex items-center gap-3 px-4 py-2 rounded-md transition ${activeClass("/admin/users")}`}>
              <Users size={18} />
              Users
            </Link>

            <Link to="/admin/devices" className={`flex items-center gap-3 px-4 py-2 rounded-md transition ${activeClass("/admin/devices")}`}>
              <Monitor size={18} />
              Devices
            </Link>

            <Link to="/admin/logs" className={`flex items-center gap-3 px-4 py-2 rounded-md transition ${activeClass("/admin/logs")}`}>
              <FileText size={18} />
              Logs
            </Link>

            <Link to="/admin/settings" className={`flex items-center gap-3 px-4 py-2 rounded-md transition ${activeClass("/admin/settings")}`}>
              <Settings size={18} />
              Settings
            </Link>

          </nav>
        </div>

        {/* LOGOUT */}
        <div className="p-4 border-t border-gray-800">
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full bg-red-500 hover:bg-red-600 transition py-2 rounded-md"
          >
            <LogOut size={16} />
            Logout
          </button>
        </div>
      </div>

      {/* 🔥 MAIN */}
      <div className="flex-1 p-6">

        {/* 🔥 TOP BAR */}
        <div className="flex justify-between items-center mb-6 bg-white p-4 rounded-lg shadow-sm">

          {/* SEARCH */}
          <div className="flex items-center gap-2 border px-3 py-2 rounded-md w-1/3">
            <Search size={16} className="text-gray-500" />
            <input
              placeholder="Search..."
              className="outline-none w-full text-sm"
            />
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-5">

            <Bell size={18} className="text-gray-600 cursor-pointer" />

            {/* USER */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                {user?.name?.charAt(0)}
              </div>

              <div>
                <p className="text-sm font-medium">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.role}</p>
              </div>
            </div>

          </div>
        </div>

        {/* CONTENT */}
        <Outlet />

      </div>
    </div>
  );
}