import Ambulance from "../models/Ambulance.js";
import Hospital from "../models/Hospital.js";

/**
 * 🚑 Live ambulance simulation engine
 */
export const startAmbulanceSimulation = (io) => {
  setInterval(async () => {
    const ambulances = await Ambulance.find();

    for (let amb of ambulances) {
      if (amb.status !== "enroute") continue;

      const latDiff = amb.destination.lat - amb.currentLocation.lat;
      const lngDiff = amb.destination.lng - amb.currentLocation.lng;

      const step = amb.speed || 0.01; // Uber demo speed

      amb.currentLocation.lat += latDiff * step;
      amb.currentLocation.lng += lngDiff * step;

      const distance = Math.sqrt(latDiff ** 2 + lngDiff ** 2);

      if (distance < 0.0015) {
        amb.status = "arrived";
      }

      await amb.save();

      // 🚑 SEND FULL TRACKING DATA
      io.emit("ambulance_location_update", {
        id: amb.id,
        location: amb.currentLocation,
        status: amb.status,
        hospital: amb.assignedHospital,
        hospitalLocation: amb.destination
      });
    }

    // 🏥 sync hospitals
    const hospitals = await Hospital.find();
    io.emit("hospital_update", hospitals);

  }, 1500);
};