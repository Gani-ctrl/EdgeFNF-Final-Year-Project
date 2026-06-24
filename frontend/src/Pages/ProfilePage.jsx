import { useState } from "react";

export default function ProfilePage() {
  const storedUser = JSON.parse(localStorage.getItem("user"));

  const [user, setUser] = useState(storedUser);
  const [editMode, setEditMode] = useState(false);

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [mobile, setMobile] = useState(user?.mobile || "");
  const [dp, setDp] = useState(user?.dp || "");

  // 🔥 HANDLE DP UPLOAD
  const handleDpUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setDp(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // 🔥 SAVE PROFILE
  const handleSave = () => {
    const updatedUser = {
      ...user,
      name,
      email,
      mobile,
      dp
    };

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));

    setEditMode(false);
    alert("Profile updated ✅");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-blue-100 flex justify-center items-center p-6">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-[400px]">

        {/* PROFILE HEADER */}
        <div className="flex flex-col items-center mb-6">

          {/* DP */}
          <div className="relative">
            {dp ? (
              <img
                src={dp}
                alt="dp"
                className="w-24 h-24 rounded-full object-cover"
              />
            ) : (
              <div className="w-24 h-24 bg-indigo-500 rounded-full flex items-center justify-center text-white text-3xl">
                {name?.charAt(0)}
              </div>
            )}

            {editMode && (
              <input
                type="file"
                onChange={handleDpUpload}
                className="mt-2 text-sm"
              />
            )}
          </div>

          {/* NAME */}
          {editMode ? (
            <input
              className="mt-3 p-2 border rounded w-full text-center"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          ) : (
            <h2 className="mt-3 font-bold text-xl">{name}</h2>
          )}

          <p className="text-gray-500 text-sm">{user?.role}</p>
        </div>

        {/* DETAILS */}
        <div className="space-y-3 text-sm">

          {/* EMAIL */}
          <div>
            <label className="font-medium">Email</label>
            {editMode ? (
              <input
                className="w-full p-2 border rounded"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            ) : (
              <p>{email}</p>
            )}
          </div>

          {/* MOBILE */}
          <div>
            <label className="font-medium">Mobile</label>
            {editMode ? (
              <input
                className="w-full p-2 border rounded"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
              />
            ) : (
              <p>{mobile || "Not provided"}</p>
            )}
          </div>

        </div>

        {/* BUTTONS */}
        <div className="mt-6 flex gap-3">

          {editMode ? (
            <>
              <button
                onClick={handleSave}
                className="w-full bg-green-500 text-white py-2 rounded"
              >
                Save
              </button>
              <button
                onClick={() => setEditMode(false)}
                className="w-full bg-gray-400 text-white py-2 rounded"
              >
                Cancel
              </button>
            </>
          ) : (
            <button
              onClick={() => setEditMode(true)}
              className="w-full bg-indigo-600 text-white py-2 rounded"
            >
              Edit Profile
            </button>
          )}

        </div>

      </div>
    </div>
  );
}