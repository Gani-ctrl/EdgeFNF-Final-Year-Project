import { useState } from "react";
import axios from "axios";
import Profile from "../components/Profile";

export default function UserDashboard() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const analyze = async () => {
    if (!text.trim()) return;

    setLoading(true);
    setResult(null);

    try {
      const res = await axios.post("http://localhost:8000/predict", { text });
      setResult(res.data);
    } catch (err) {
      alert("API Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="max-w-5xl mx-auto">

        {/* 🔥 HEADER WITH PROFILE */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            EdgeFNF Detection
          </h1>
          <Profile name="User" />
        </div>

        {/* 🔥 INPUT CARD */}
        <div className="bg-white p-6 rounded-2xl shadow-xl mb-6">
          <textarea
            className="w-full h-40 p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            placeholder="Paste news article or headline..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />

          <button
            onClick={analyze}
            className="mt-4 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
          >
            {loading ? "Analyzing..." : "Analyze News"}
          </button>
        </div>

        {/* 🔥 RESULT CARD */}
        {result && (
          <div className="bg-white p-6 rounded-2xl shadow-xl mb-6">

            {/* LABEL + BADGE */}
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-bold">Prediction Result</h2>

              <span
                className={`px-4 py-1 rounded-full text-white text-sm font-semibold ${
                  result.label === "FAKE"
                    ? "bg-red-500"
                    : result.label === "REAL"
                    ? "bg-green-500"
                    : "bg-yellow-500"
                }`}
              >
                {result.label}
              </span>
            </div>

            {/* 🔥 CONFIDENCE BAR */}
            <div className="mt-4">
              <p className="text-sm text-gray-600 mb-1">Confidence</p>

              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-indigo-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${result.confidence * 100}%` }}
                />
              </div>

              <p className="text-right text-sm mt-1">
                {(result.confidence * 100).toFixed(2)}%
              </p>
            </div>

            {/* MODEL */}
            <p className="text-xs text-gray-400 mt-2">
              Model: {result.model}
            </p>

            {/* 🔥 XAI SECTION */}
            {result.important_tokens?.length > 0 && (
              <div className="mt-4 bg-gray-50 p-4 rounded-xl">
                <h3 className="font-semibold mb-2">
                  Explainable AI (Why this result?)
                </h3>

                <ul className="list-disc ml-5 text-blue-600 space-y-1">
                  {result.important_tokens.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* 🔥 RECENT ACTIVITY */}
        <div className="bg-white p-6 rounded-2xl shadow-xl">
          <h2 className="text-lg font-bold mb-3">Recent Activity</h2>

          <ul className="text-sm text-gray-600 space-y-2">
            <li className="flex justify-between">
              <span>Analyzed news → REAL</span>
              <span className="text-green-500 font-semibold">✔</span>
            </li>

            <li className="flex justify-between">
              <span>Analyzed article → FAKE</span>
              <span className="text-red-500 font-semibold">✖</span>
            </li>

            <li className="flex justify-between">
              <span>Model updated via Federated Learning</span>
              <span className="text-blue-500">⚡</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
}