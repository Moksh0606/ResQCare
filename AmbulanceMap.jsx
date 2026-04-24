import { useEffect, useState, useRef } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from "react-leaflet";
import { useSocket } from "../context/SocketContext";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// 🏥 ICONS
const ambulanceIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/2966/2966486.png",
  iconSize: [40, 40]
});

const hospitalIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/4320/4320337.png",
  iconSize: [35, 35]
});

export default function AmbulanceMap() {
  const socket = useSocket();

  const [ambulances, setAmbulances] = useState([]);
  const [hospitals, setHospitals] = useState([]);
  const [routes, setRoutes] = useState({});

  // 🔥 SINGLE SOURCE OF TRUTH (IMPORTANT FIX)
  const routeRef = useRef({});
  const indexRef = useRef({});
  const activeRef = useRef({});

  // 🗺️ GET ROUTE (ONLY ONCE PER AMBULANCE)
  const getRoute = async (start, end, id) => {
    if (routeRef.current[id]) return; // 🚨 prevents reset bug

    const res = await fetch(
      `https://router.project-osrm.org/route/v1/driving/` +
      `${start.lng},${start.lat};${end.lng},${end.lat}?overview=full&geometries=geojson`
    );

    const data = await res.json();

    const route = data.routes[0].geometry.coordinates.map(
      c => [c[1], c[0]]
    );

    routeRef.current[id] = route;
    indexRef.current[id] = 0;
    activeRef.current[id] = true;

    setRoutes((prev) => ({ ...prev, [id]: route }));
  };

  // 🚑 MOVE STRICTLY FORWARD (NO BACK AND FORTH)
  const moveAmbulance = (id) => {
    const route = routeRef.current[id];
    if (!route || !activeRef.current[id]) return;

    let i = indexRef.current[id];

    // 🛑 STOP AT DESTINATION
    if (i >= route.length - 1) {
      activeRef.current[id] = false;
      return;
    }

    i += 1;
    indexRef.current[id] = i;

    const [lat, lng] = route[i];

    setAmbulances((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, location: { lat, lng } }
          : a
      )
    );
  };

  // 🔌 SOCKET (ONLY INITIALIZATION)
  useEffect(() => {
    socket.on("ambulance_location_update", (data) => {
      setAmbulances((prev) => {
        const exists = prev.find((a) => a.id === data.id);

        // 🆕 FIRST TIME ONLY → generate route
        if (!exists) {
          if (data.hospitalLocation) {
            getRoute(data.location, data.hospitalLocation, data.id);
          }
          return [...prev, data];
        }

        return prev;
      });
    });

    socket.on("hospital_update", (data) => {
      setHospitals(data);
    });

    return () => {
      socket.off("ambulance_location_update");
      socket.off("hospital_update");
    };
  }, []);

  // 🔁 SINGLE GLOBAL LOOP (NO DUPLICATES EVER)
  useEffect(() => {
    const interval = setInterval(() => {
      Object.keys(routeRef.current).forEach((id) => {
        moveAmbulance(id);
      });
    }, 900);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-screen w-full">

      <MapContainer
        center={[19.05, 72.87]}
        zoom={12}
        className="h-full w-full"
      >

        <TileLayer
          attribution="&copy; OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* 🏥 HOSPITALS */}
        {hospitals.map((h) => (
          <Marker
            key={h._id}
            position={[h.location.lat, h.location.lng]}
            icon={hospitalIcon}
          >
            <Popup>
              🏥 <b>{h.name}</b>
              <br />
              Beds: {h.availableBeds}
            </Popup>
          </Marker>
        ))}

        {/* 🚑 AMBULANCES */}
        {ambulances.map((a) => (
          <Marker
            key={a.id}
            position={[a.location.lat, a.location.lng]}
            icon={ambulanceIcon}
          >
            <Popup>
              🚑 <b>{a.id}</b>
              <br />
              Status: {a.status}
              <br />
              Hospital: {a.hospital}
            </Popup>
          </Marker>
        ))}

        {/* 🗺 ROUTES */}
        {Object.keys(routes).map((id) => (
          <Polyline
            key={id}
            positions={routes[id]}
            color="blue"
          />
        ))}

      </MapContainer>
    </div>
  );
}