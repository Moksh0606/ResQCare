import mongoose from "mongoose";

const patientSchema = new mongoose.Schema({
  name: String,
  condition: String,
  criticality: String,
  requiredBed: String,
  assignedHospital: { type: mongoose.Schema.Types.ObjectId, ref: "Hospital" }
});

export default mongoose.model("Patient", patientSchema);