import { useEffect, useState } from "react";
import { useSocket } from "../context/SocketContext";

export default function AmbulanceTracking() {
  const socket = useSocket();
  const [ambulances, setAmbulances] = useState([]);

  useEffect(() => {
    socket.on("ambulance_location_update", (data) => {
      setAmbulances((prev) => {
        const existing = prev.find((a) => a.id === data.id);

        if (existing) {
          return prev.map((a) =>
            a.id === data.id ? { ...a, ...data } : a
          );
        }

        return [...prev, data];
      });
    });

    return () => {
      socket.off("ambulance_location_update");
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">

      <h1 className="text-2xl font-bold mb-4">
        🚑 Live Ambulance Tracking
      </h1>

      <div className="grid gap-4">

        {ambulances.map((a) => (
          <div key={a.id} className="bg-gray-900 p-4 rounded-xl border border-gray-800">

            <h2 className="font-bold">{a.id}</h2>

            <p className="text-sm text-gray-400">
              Status: {a.status}
            </p>

            <p className="text-sm text-gray-400">
              Hospital: {a.hospital}
            </p>

            <p className="text-sm text-green-400 mt-2">
              📍 Lat: {a.location?.lat?.toFixed(4)} | Lng: {a.location?.lng?.toFixed(4)}
            </p>

          </div>
        ))}

      </div>
    </div>
  );
}