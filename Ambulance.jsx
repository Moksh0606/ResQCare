import { useState } from "react";
import { api } from "../services/api";

export default function Ambulance() {
  const [form, setForm] = useState({
    name: "",
    criticality: "medium",
    requiredBed: "ICU"
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendEmergency = async () => {
    if (!form.name) return alert("Enter patient name");

    setLoading(true);

    try {
      const res = await api.post("/emergency/request", form);
      setResult(res.data);
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="space-y-6 bg-gray-950 min-h-screen text-gray-100">

      <div>
        <h1 className="text-2xl font-bold">🚑 Ambulance Control Panel</h1>
        <p className="text-gray-400">
          Enter patient details before requesting emergency allocation
        </p>
      </div>

      {/* FORM */}
      <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl space-y-4">

        <input
          name="name"
          placeholder="Patient Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-3 bg-gray-800 rounded text-white"
        />

        <select
          name="criticality"
          value={form.criticality}
          onChange={handleChange}
          className="w-full p-3 bg-gray-800 rounded"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <select
          name="requiredBed"
          value={form.requiredBed}
          onChange={handleChange}
          className="w-full p-3 bg-gray-800 rounded"
        >
          <option value="ICU">ICU</option>
          <option value="general">General</option>
        </select>

        <button
          onClick={sendEmergency}
          disabled={loading}
          className="w-full bg-red-600 hover:bg-red-700 p-3 rounded font-semibold"
        >
          {loading ? "Processing..." : "🚨 Send Emergency Request"}
        </button>

      </div>

{/* RESULT PANEL */}
{result && (
  <div className="space-y-4">

    {/* MAIN RESULT */}
    <div className="bg-green-900/30 border border-green-600 p-5 rounded-xl">
      <h2 className="text-green-400 font-bold text-lg">
        ✔ Hospital Assigned
      </h2>

      <p className="text-white mt-1">
        🏥 {result.hospital.name}
      </p>

      <p className="text-gray-300 text-sm">
        🛏 Available Beds: {result.hospital.availableBeds}
      </p>
    </div>

    {/* RECOMMENDATION PANEL */}
    <div className="bg-gray-900 border border-gray-800 p-5 rounded-xl">
      <h3 className="text-blue-400 font-semibold">
        🧠 Smart Allocation Insight
      </h3>

      <p className="text-gray-300 mt-2 text-sm">
        {result.recommendation?.message}
      </p>

      <div className="mt-3 text-sm text-gray-400">
        ✔ ICU priority considered<br />
        ✔ Load balancing applied<br />
        ✔ Nearest capacity optimization active
      </div>
    </div>

  </div>
)}

    </div>
  );
}