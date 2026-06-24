export default function Logs() {
  const logs = [
    { text: "Economic news article", result: "REAL", time: "2 mins ago" },
    { text: "Celebrity fake news", result: "FAKE", time: "5 mins ago" },
    { text: "Breaking news", result: "UNCERTAIN", time: "10 mins ago" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Prediction Logs</h1>

      <div className="bg-white p-4 rounded-2xl shadow">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b">
              <th>Text</th>
              <th>Result</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            {logs.map((log, i) => (
              <tr key={i} className="border-b">
                <td>{log.text}</td>

                <td
                  className={
                    log.result === "FAKE"
                      ? "text-red-500"
                      : log.result === "REAL"
                      ? "text-green-500"
                      : "text-yellow-500"
                  }
                >
                  {log.result}
                </td>

                <td>{log.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}