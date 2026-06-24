import { useEffect, useState } from "react";
import axios from "axios";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// ICONS
import { Users, Monitor, RefreshCcw, Target } from "lucide-react";

export default function AdminDashboard() {

  const [stats, setStats] = useState({
    users: 0,
    devices: 0,
    updates: 0,
    accuracy: 0,
    logs: [],
    fake: 0,
    real: 0
  });

  //  FETCH DATA
  const fetchData = async () => {
    try {
      const res = await axios.get("http://localhost:8000/admin/stats");
      setStats(res.data);
    } catch (err) {
      console.error("API ERROR:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  
  // FLOW GRAPH
  
      const trendData = stats.logs.map((log, index) => {
        let fakeCount = 0;
        let realCount = 0;
        let uncertainCount = 0;

        for (let i = 0; i <= index; i++) {
          if (stats.logs[i].result === "FAKE") fakeCount++;
          else if (stats.logs[i].result === "REAL") realCount++;
          else if (stats.logs[i].result === "UNCERTAIN") uncertainCount++;
        }

        return {
          name: `#${index + 1}`,
          fake: fakeCount,
          real: realCount,
          uncertain: uncertainCount,
        };
      });


  // PIE DATA
  
  const pieData = [
    { name: "Fake", value: stats.fake || 0 },
    { name: "Real", value: stats.real || 0 },
  ];

  return (
    <div>

      {/* TITLE */}
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Admin Dashboard
      </h1>

      {/* 🔥 STATS CARDS */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <Card title="Users" value={stats.users} />
        <Card title="Devices" value={stats.devices} />
        <Card title="Model Updates" value={stats.updates} />
        <Card title="Accuracy %" value={stats.accuracy} />
      </div>

      {/* CHARTS */}
      <div className="grid grid-cols-2 gap-4 mb-6">

        {/* LINE CHART */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-bold mb-2">Fake vs Real Trend</h2>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={trendData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />

              <Line
                type="monotone"
                dataKey="fake"
                stroke="#ef4444"
                strokeWidth={3}
                dot={false}
              />

              <Line
                type="monotone"
                dataKey="real"
                stroke="#22c55e"
                strokeWidth={3}
                dot={false}
              />

              <Line
                type="monotone"
                dataKey="uncertain"
                stroke="#eab308"   // Yellow color
                strokeWidth={3}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-bold mb-2">Fake vs Real Distribution</h2>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={pieData} dataKey="value" outerRadius={80}>
                {pieData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.name === "Fake" ? "#ef4444" : "#22c55e"}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* RECENT LOGS */}
      <div className="bg-white p-4 rounded-2xl shadow">
        <h2 className="font-bold mb-3">Recent Predictions</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th>Text</th>
              <th>Result</th>
            </tr>
          </thead>

          <tbody>
            {stats.logs.map((log, i) => (
              <tr key={i} className="border-b">
                <td>{log.text}</td>
                <td
                  className={
                    log.result === "FAKE"
                      ? "text-red-500 font-semibold"
                      : "text-green-500 font-semibold"
                  }
                >
                  {log.result}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
}


// FINAL CARD WITH ICONS

function Card({ title, value }) {

  const getIcon = () => {
    if (title === "Users") return <Users size={24} className="text-indigo-600" />;
    if (title === "Devices") return <Monitor size={24} className="text-green-600" />;
    if (title === "Model Updates") return <RefreshCcw size={24} className="text-blue-600" />;
    if (title === "Accuracy %") return <Target size={24} className="text-orange-500" />;
  };

  return (
    <div className="bg-white p-4 rounded-2xl shadow flex items-center gap-4 hover:shadow-lg transition">

      {/* ICON */}
      <div className="w-12 h-12 flex items-center justify-center bg-gray-100 rounded-full">
        {getIcon()}
      </div>

      {/* TEXT */}
      <div>
        <h3 className="text-gray-500 text-sm">{title}</h3>
        <p className="text-2xl font-bold text-indigo-600">{value}</p>
      </div>

    </div>
  );
}