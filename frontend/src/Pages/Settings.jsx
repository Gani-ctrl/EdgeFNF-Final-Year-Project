import { useState } from "react";
import axios from "axios";

export default function Settings() {

  const user = JSON.parse(localStorage.getItem("user"));

  const [name, setName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [profilePic, setProfilePic] = useState(user?.profilePic || "");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 IMAGE UPLOAD (base64)
  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      setProfilePic(reader.result);
    };

    if (file) reader.readAsDataURL(file);
  };

  // =========================
  // 🔥 UPDATE PROFILE
  // =========================
  const handleProfileUpdate = async () => {

    if (!name || !email) return alert("Fill all fields");

    try {
      setLoading(true);

      await axios.post("http://localhost:8000/update-profile", {
        email: user.email,
        name: name,
        newEmail: email,
        profilePic: profilePic
      });

      const updatedUser = {
        ...user,
        name,
        email,
        profilePic
      };

      localStorage.setItem("user", JSON.stringify(updatedUser));

      alert("Profile updated ✅");

    } catch (err) {
      console.error(err);
      alert("Update failed");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // 🔥 CHANGE PASSWORD
  // =========================
  const handlePasswordChange = async () => {

    if (!password) return alert("Enter password");

    try {
      setLoading(true);

      await axios.post("http://localhost:8000/change-password", {
        email: user.email,
        password: password
      });

      alert("Password updated ✅");

    } catch (err) {
      console.error(err);
      alert("Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">

      <h1 className="text-2xl font-bold mb-6">Settings</h1>

      {/* PROFILE CARD */}
      <div className="bg-white p-6 rounded-2xl shadow mb-6">

        <h2 className="font-semibold mb-4">Profile</h2>

        {/* PROFILE IMAGE */}
        <div className="flex items-center gap-4 mb-4">
          <img
            src={profilePic || "https://via.placeholder.com/80"}
            alt="profile"
            className="w-20 h-20 rounded-full object-cover border"
          />

          <input type="file" onChange={handleImage} />
        </div>

        {/* NAME */}
        <input
          className="w-full p-2 border rounded mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
        />

        {/* EMAIL */}
        <input
          className="w-full p-2 border rounded mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />

        <button
          onClick={handleProfileUpdate}
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded"
        >
          {loading ? "Saving..." : "Save Profile"}
        </button>

      </div>

      {/* PASSWORD CARD */}
      <div className="bg-white p-6 rounded-2xl shadow">

        <h2 className="font-semibold mb-4">Change Password</h2>

        <input
          type="password"
          placeholder="New Password"
          className="w-full p-2 border rounded mb-4"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handlePasswordChange}
          disabled={loading}
          className="w-full bg-red-500 text-white py-2 rounded"
        >
          {loading ? "Updating..." : "Change Password"}
        </button>

      </div>

    </div>
  );
}