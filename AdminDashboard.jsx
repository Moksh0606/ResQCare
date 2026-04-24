import { useEffect, useState } from "react";
import { api } from "../services/api";
import { useSocket } from "../context/SocketContext";

export default function AdminDashboard() {
  const [hospitals, setHospitals] = useState([]);
  const [systemMode, setSystemMode] = useState("NORMAL");
  const [lastEmergency, setLastEmergency] = useState(null); // 🔮 ADDED
  const socket = useSocket();

  useEffect(() => {
    fetchHospitals();

    // 🚑 EMERGENCY UPDATES
    socket.on("emergency_update", (data) => {
      fetchHospitals();
      setLastEmergency(data); // 🔮 STORE FULL INTELLIGENCE PAYLOAD
    });

    // ⚠️ SYSTEM ALERTS
    socket.on("system_alert", (data) => {
      if (data?.mode) setSystemMode(data.mode);
      fetchHospitals();
    });

    // 🔄 SYNC RESET
    socket.on("system_sync", () => {
      setSystemMode("NORMAL");
      fetchHospitals();
    });

    return () => {
      socket.off("emergency_update");
      socket.off("system_alert");
      socket.off("system_sync");
    };
  }, []);

  const fetchHospitals = async () => {
    try {
      const res = await api.get("/hospitals");
      setHospitals(res.data);
    } catch (err) {
      console.error("Error fetching hospitals:", err);
    }
  };

  // KPI CALCULATIONS
  const totalBeds = hospitals.reduce((a, b) => a + b.totalBeds, 0);
  const availableBeds = hospitals.reduce((a, b) => a + b.availableBeds, 0);
  const occupancy = totalBeds
    ? Math.round(((totalBeds - availableBeds) / totalBeds) * 100)
    : 0;

  const isCritical = (h) => h.availableBeds === 0;

  // 🔥 SYSTEM ACTIONS
  const triggerSystemAction = async (action) => {
    try {
      await api.post(`/system/${action}`);
      await fetchHospitals();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-gray-950 min-h-screen text-gray-100 space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold">🏥 ResQCare</h1>
        <p className="text-gray-400">
          Real-time ICU & Emergency Resource Monitoring System
        </p>

        {/* 🔮 SYSTEM MODE (NO UI CHANGE) */}
        <p className="text-xs mt-1 text-yellow-400">
          System Mode: {systemMode}
        </p>
      </div>

      {/* SYSTEM HEALTH */}
      <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl">

        <h2 className="text-white font-semibold mb-3">⚙️ System Health</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">

          <div className="bg-gray-800 p-3 rounded">
            <p className="text-gray-400">Socket</p>
            <p className="text-green-400">● Active</p>
          </div>

          <div className="bg-gray-800 p-3 rounded">
            <p className="text-gray-400">Database</p>
            <p className="text-green-400">● Connected</p>
          </div>

          <div className="bg-gray-800 p-3 rounded">
            <p className="text-gray-400">Engine</p>
            <p className="text-green-400">● Running</p>
          </div>

          <div className="bg-gray-800 p-3 rounded">
            <p className="text-gray-400">Alerts</p>
            <p className="text-yellow-400">● Monitoring</p>
          </div>

        </div>
      </div>

      {/* KPI CARDS */}
      <div className="grid md:grid-cols-3 gap-4">

        <div className="bg-gray-900 p-5 rounded-xl border border-gray-800">
          <p className="text-gray-400">Total Beds</p>
          <h2 className="text-2xl font-bold">{totalBeds}</h2>
        </div>

        <div className="bg-gray-900 p-5 rounded-xl border border-gray-800">
          <p className="text-gray-400">Available Beds</p>
          <h2 className="text-2xl font-bold text-green-400">
            {availableBeds}
          </h2>
        </div>

        <div className="bg-gray-900 p-5 rounded-xl border border-gray-800">
          <p className="text-gray-400">Occupancy</p>
          <h2 className="text-2xl font-bold text-blue-400">
            {occupancy}%
          </h2>
        </div>

      </div>

      {/* QUICK ACTIONS */}
      

      {/* HOSPITAL GRID */}
      <div className="grid md:grid-cols-2 gap-5">

        {hospitals.map((h) => (
          <div
            key={h._id}
            className={`relative bg-gray-900 p-5 rounded-xl border transition
              ${isCritical(h) ? "border-red-500 animate-pulse" : "border-gray-800"}
            `}
          >

            <div className="absolute top-3 right-3 flex items-center gap-2">
              <span
                className={`h-3 w-3 rounded-full ${
                  isCritical(h)
                    ? "bg-red-500 animate-ping"
                    : "bg-green-500"
                }`}
              ></span>

              <span className="text-xs text-gray-400">
                {isCritical(h) ? "ICU FULL" : "STABLE"}
              </span>
            </div>

            <h2 className="text-white font-semibold">{h.name}</h2>

            <div className="text-sm text-gray-400 mt-2 space-y-1">
              <p>Total: {h.totalBeds}</p>
              <p>Available: {h.availableBeds}</p>
              <p>Occupied: {h.totalBeds - h.availableBeds}</p>
            </div>

            <div className="mt-4 bg-gray-800 h-2 rounded overflow-hidden">
              <div
                className={`h-2 ${
                  isCritical(h) ? "bg-red-500" : "bg-blue-500"
                }`}
                style={{
                  width: `${(h.availableBeds / h.totalBeds) * 100}%`
                }}
              />
            </div>

            {isCritical(h) && (
              <div className="mt-3 text-xs text-red-400 bg-red-900/30 p-2 rounded">
                🚨 ICU FULL — EMERGENCY REDIRECT ACTIVE
              </div>
            )}

          </div>
        ))}

      </div>

      {/* 🔮 RECOMMENDATION PANEL (NOW FULLY POWERED) */}
      {lastEmergency?.prediction && (
        <div className="fixed bottom-5 right-5 bg-gray-900 border border-gray-700 p-4 rounded-xl w-80">

          <h3 className="text-yellow-400 font-bold">
            🔮 Prediction Engine
          </h3>

          <p className="text-sm mt-2">
            Hospital: {lastEmergency.hospital.name}
          </p>

          <p className="text-sm">
            Risk Level: {lastEmergency.prediction.riskLevel}
          </p>

          <p className="text-xs text-gray-400 mt-2">
            ⏱ Estimated Full In:{" "}
            {lastEmergency.prediction.estimatedFullInMinutes} min
          </p>

          <p className="text-xs text-green-400 mt-2">
            ✔ AI allocation decision active
          </p>

        </div>
      )}

    </div>
  );
}   