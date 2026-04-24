import mongoose from "mongoose";

const emergencySchema = new mongoose.Schema({
  name: String,
  condition: String,
  criticality: String,
  requiredBed: String,
  assignedHospital: String,
  status: { type: String, default: "pending" }
});

export default mongoose.model("Emergency", emergencySchema);