import { useEffect, useState } from "react";
import axios from "axios";

export default function Users() {

  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get("http://localhost:8000/admin/users");
      setUsers(res.data);
    } catch (err) {
      console.error("Error fetching users", err);
    }
  };

  useEffect(() => {
    fetchUsers();

    // 🔥 AUTO UPDATE EVERY 5 SEC
    const interval = setInterval(fetchUsers, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div>

      <h1 className="text-2xl font-semibold mb-4 text-gray-800">
        Users
      </h1>

      <div className="bg-white rounded-2xl shadow p-4">

        {users.length === 0 ? (
          <p className="text-center text-gray-500 py-6">
            No users found
          </p>
        ) : (
          <div className="space-y-3">

            {users.map((u, i) => {

              // 🔥 CURRENT LOGGED USER
              const currentUser = JSON.parse(localStorage.getItem("user"));

              const isLoggedUser =
                currentUser?.name === u.name;

              return (
                <div
                  key={i}
                  className={`flex items-center justify-between p-3 rounded-lg transition 
                    ${isLoggedUser ? "bg-indigo-50 border border-indigo-300" : "hover:bg-gray-100"}
                  `}
                >

                  {/* LEFT */}
                  <div className="flex items-center gap-3">

                    {/* AVATAR */}
                    <div className="w-10 h-10 bg-indigo-600 text-white rounded-full flex items-center justify-center font-semibold">
                      {u.name?.charAt(0)}
                    </div>

                    {/* NAME */}
                    <div>
                      <p className="font-medium text-gray-800">
                        {u.name}
                      </p>

                      {/* 🔥 SHOW CURRENT USER */}
                      {isLoggedUser && (
                        <span className="text-xs text-indigo-500">
                          (You)
                        </span>
                      )}
                    </div>

                  </div>

                  {/* RIGHT */}
                  <span className="text-sm text-gray-400">
                    User #{i + 1}
                  </span>

                </div>
              );
            })}

          </div>
        )}
      </div>

    </div>
  );
}