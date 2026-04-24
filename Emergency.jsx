export default function Emergency() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">🚨 Emergency Logs</h1>

      <div className="bg-white p-5 rounded-xl shadow">
        <p className="text-gray-500">
          Live emergency updates will appear here via Socket.io
        </p>
      </div>
    </div>
  );
}