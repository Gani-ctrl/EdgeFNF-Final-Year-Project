import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const [role, setRole] = useState("user");
  const navigate = useNavigate();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    password: "",
    adminId: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    console.log("🔥 Signup clicked", form);

    if (
      !form.firstName ||
      !form.lastName ||
      !form.mobile ||
      !form.password ||
      (role === "user" && !form.email)
    ) {
      return alert("Fill all required fields");
    }

    if (role === "admin" && !form.adminId) {
      return alert("Admin ID required");
    }

    try {
      const res = await axios.post("http://127.0.0.1:8000/signup", {
        firstName: form.firstName,
        lastName: form.lastName,
        email: role === "user" ? form.email : null,
        mobile: form.mobile,
        address: form.address,
        city: form.city,
        state: form.state,
        pincode: form.pincode,
        password: form.password,
        role: role,
        adminId: role === "admin" ? form.adminId : null,
      });

      console.log(res.data);

      alert("Signup successful ✅");
      navigate("/");

    } catch (err) {
      console.error(err);
      alert(err.response?.data?.detail || "Signup failed ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-blue-200">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-[500px]">

        <h1 className="text-2xl font-bold mb-4 text-center">Signup</h1>

        <div className="flex mb-4">
          <button onClick={() => setRole("user")} className={`w-1/2 p-2 ${role === "user" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}>
            User
          </button>
          <button onClick={() => setRole("admin")} className={`w-1/2 p-2 ${role === "admin" ? "bg-indigo-600 text-white" : "bg-gray-100"}`}>
            Admin
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3">

          <input name="firstName" placeholder="First Name" onChange={handleChange} className="p-2 border rounded"/>
          <input name="lastName" placeholder="Last Name" onChange={handleChange} className="p-2 border rounded"/>

          <input name="mobile" placeholder="Mobile" onChange={handleChange} className="p-2 border rounded"/>
          <input name="email" placeholder="Email" onChange={handleChange} className="p-2 border rounded"/>

          <input name="city" placeholder="City" onChange={handleChange} className="p-2 border rounded"/>
          <input name="state" placeholder="State" onChange={handleChange} className="p-2 border rounded"/>

          <input name="pincode" placeholder="Pincode" onChange={handleChange} className="p-2 border rounded"/>
          <input name="password" type="password" placeholder="Password" onChange={handleChange} className="p-2 border rounded"/>

        </div>

        <textarea name="address" placeholder="Address" onChange={handleChange} className="w-full mt-3 p-2 border rounded"/>

        {role === "admin" && (
          <input name="adminId" placeholder="Admin ID" onChange={handleChange} className="w-full mt-3 p-2 border rounded"/>
        )}

        <button onClick={handleSubmit} className="w-full mt-4 bg-indigo-600 text-white py-2 rounded">
          Signup
        </button>

      </div>
    </div>
  );
}