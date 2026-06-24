export default function Devices() {
  const devices = [
    { id: "Edge-01", user: "Ganesh", status: "Active" },
    { id: "Edge-02", user: "Rahul", status: "Inactive" },
    { id: "Edge-03", user: "Anjali", status: "Active" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Connected Devices</h1>

      <div className="grid grid-cols-3 gap-4">
        {devices.map((d, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl shadow">
            <h2 className="font-bold text-lg">{d.id}</h2>
            <p className="text-sm text-gray-500">User: {d.user}</p>

            <span
              className={`inline-block mt-2 px-3 py-1 rounded-full text-white text-sm ${
                d.status === "Active"
                  ? "bg-green-500"
                  : "bg-red-500"
              }`}
            >
              {d.status}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}