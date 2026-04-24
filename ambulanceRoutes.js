import express from "express";
import Ambulance from "../models/Ambulance.js";

const router = express.Router();

/**
 * 🚑 CREATE / ASSIGN AMBULANCE
 */
router.post("/assign", async (req, res) => {
  const { driverName, hospital } = req.body;

  const ambulance = await Ambulance.create({
    id: "AMB-" + Date.now(),
    driverName,
    assignedHospital: hospital.name,
    currentLocation: { lat: 19.076, lng: 72.877 }, // Mumbai default
    destination: hospital.location,
    status: "enroute"
  });

  res.json(ambulance);
});

/**
 * 📍 GET ALL AMBULANCES
 */
router.get("/", async (req, res) => {
  const data = await Ambulance.find();
  res.json(data);
});

export default router;