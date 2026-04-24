import mongoose from "mongoose";
import dotenv from "dotenv";
import Hospital from "../models/Hospital.js";

dotenv.config();

const hospitalsSeed = [
  {
    name: "KEM Hospital",
    location: { lat: 19.0010, lng: 72.8406 },
    totalBeds: 120,
    availableBeds: 45
  },
  {
    name: "Lilavati Hospital",
    location: { lat: 19.0500, lng: 72.8295 },
    totalBeds: 200,
    availableBeds: 80
  },
  {
    name: "Jaslok Hospital",
    location: { lat: 18.9629, lng: 72.8097 },
    totalBeds: 150,
    availableBeds: 60
  },
  {
    name: "Hinduja Hospital",
    location: { lat: 19.0330, lng: 72.8387 },
    totalBeds: 180,
    availableBeds: 70
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Hospital.deleteMany(); // clear old bad data
    await Hospital.insertMany(hospitalsSeed);

    console.log("✅ Hospitals seeded successfully");
    process.exit();
  } catch (err) {
    console.error("❌ Seed error:", err);
    process.exit(1);
  }
};

seedDB();