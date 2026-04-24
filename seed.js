import mongoose from "mongoose";
import dotenv from "dotenv";
import Hospital from "../models/Hospital.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Hospital.deleteMany();

await Hospital.insertMany([
  {
    name: "Hospital A",
    location: { lat: 19.1, lng: 72.8 },
    specialties: ["cardiology"],
    totalBeds: 100,
    availableBeds: 35   // ✅ FIXED (NOT 0)
  },
  {
    name: "Hospital B",
    location: { lat: 19.2, lng: 72.9 },
    specialties: ["trauma"],
    totalBeds: 120,
    availableBeds: 60
  }
]);

console.log("Seed done");
process.exit();