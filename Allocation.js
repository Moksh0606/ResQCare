import mongoose from "mongoose";

const allocationSchema = new mongoose.Schema({
  patientId: String,
  hospitalId: String,
  status: String,
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("Allocation", allocationSchema);