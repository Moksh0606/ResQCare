import Emergency from "../models/Emergency.js";
import Hospital from "../models/Hospital.js";
import Allocation from "../models/Allocation.js";
import Ambulance from "../models/Ambulance.js";
import { allocateHospital } from "../services/allocationService.js";

export const createEmergency = async (req, res) => {
  try {
    console.log("🚨 Emergency request received");

    const { name, condition, criticality, requiredBed } = req.body;

    // 1️⃣ Create emergency patient
    const patient = await Emergency.create({
      name,
      condition,
      criticality,
      requiredBed,
      status: "pending"
    });

    // 2️⃣ Predict score (placeholder logic)
    patient.prediction =
      criticality === "high" ? 0.9 :
      criticality === "medium" ? 0.6 : 0.3;

    await patient.save();

    // 3️⃣ Allocate hospital (IMPORTANT FIX)
    let hospital = await allocateHospital(patient);

    // 🛑 SAFE FALLBACK (CRITICAL FIX)
    if (!hospital) {
      hospital = await Hospital.findOne();
    }

    if (!hospital) {
      return res.status(500).json({
        message: "No hospitals available"
      });
    }

    // 4️⃣ Ensure it's a real mongoose document (FIX YOUR ERROR)
    hospital = await Hospital.findById(hospital._id);

    if (!hospital) {
      return res.status(500).json({
        message: "Hospital retrieval failed"
      });
    }

    // 5️⃣ Assign patient
    patient.assignedHospital = hospital.name;
    patient.status = "allocated";
    await patient.save();

    // 6️⃣ Reduce beds safely
    if (hospital.availableBeds > 0) {
      hospital.availableBeds -= 1;
      await hospital.save();
    }

    // 7️⃣ Allocation log
    await Allocation.create({
      patientId: patient._id,
      hospitalId: hospital._id,
      status: "confirmed",
      timestamp: new Date()
    });

    // 8️⃣ Create ambulance
    const ambulance = await Ambulance.create({
      id: `AMB-${patient._id.toString().slice(-6)}`,
      currentLocation: {
        lat: 19.076,
        lng: 72.877
      },
      destination: {
        lat: hospital.location.lat,
        lng: hospital.location.lng
      },
      status: "enroute",
      speed: 0.01,
      assignedHospital: hospital.name
    });

    // 9️⃣ SOCKET EMIT (CRITICAL FOR MAP)
    req.io.emit("ambulance_location_update", {
      id: ambulance.id,
      location: ambulance.currentLocation,
      status: ambulance.status,
      hospital: hospital.name,
      hospitalLocation: hospital.location
    });

    req.io.emit("emergency_update", {
      patient,
      hospital
    });

    // 🔟 RESPONSE
    return res.json({
      success: true,
      patient,
      hospital,
      ambulance
    });

  } catch (err) {
    console.error("❌ Emergency Controller Error:", err);

    return res.status(500).json({
      message: err.message || "Emergency request failed"
    });
  }
};