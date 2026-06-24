import { useState } from "react";

export default function Profile({ name = "Ganesh" }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      {/* PROFILE */}
      <div
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 cursor-pointer"
      >
        <img
          src={`https://ui-avatars.com/api/?name=${name}`}
          alt="dp"
          className="w-8 h-8 rounded-full"
        />
        <span className="text-sm font-medium">{name}</span>
      </div>

      {/* DROPDOWN */}
      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-lg p-2">
          <button className="block w-full text-left px-2 py-1 hover:bg-gray-100">
            Profile
          </button>
          <button className="block w-full text-left px-2 py-1 hover:bg-gray-100">
            Settings
          </button>
          <button className="block w-full text-left px-2 py-1 text-red-500 hover:bg-gray-100">
            Logout
          </button>
        </div>
      )}
    </div>
  );
}