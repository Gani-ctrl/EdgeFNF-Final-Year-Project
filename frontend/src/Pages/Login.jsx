import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminId, setAdminId] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      if (role === "admin") {
        if (!adminId || !password) {
          return alert("Enter Admin ID & Password");
        }
      } else {
        if (!email || !password) {
          return alert("Enter Email & Password");
        }
      }

      setLoading(true);

      const res = await axios.post("http://127.0.0.1:8000/login", {
        email: role === "user" ? email : null,
        adminId: role === "admin" ? adminId : null,
        password,
      });

      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Login successful ✅");

      if (res.data.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/user");
      }

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-200">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-96">

        <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>

        <div className="flex mb-4 border rounded overflow-hidden">
          <button onClick={() => setRole("user")} className={`w-1/2 p-2 ${role === "user" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}>
            User
          </button>
          <button onClick={() => setRole("admin")} className={`w-1/2 p-2 ${role === "admin" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}>
            Admin
          </button>
        </div>

        {role === "user" && (
          <input type="email" placeholder="Email" className="w-full mb-3 p-2 border rounded"
            value={email} onChange={(e) => setEmail(e.target.value)} />
        )}

        {role === "admin" && (
          <input placeholder="Admin ID" className="w-full mb-3 p-2 border rounded"
            value={adminId} onChange={(e) => setAdminId(e.target.value)} />
        )}

        <input type="password" placeholder="Password"
          className="w-full mb-3 p-2 border rounded"
          value={password} onChange={(e) => setPassword(e.target.value)} />

        <button onClick={handleLogin}
          className="w-full bg-indigo-600 text-white py-2 rounded">
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center mt-3 text-blue-600 cursor-pointer"
          onClick={() => navigate("/signup")}>
          Create account
        </p>

      </div>
    </div>
  );
}