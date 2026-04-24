import mongoose from "mongoose";

const ambulanceSchema = new mongoose.Schema({
  id: String,

  currentLocation: {
    lat: Number,
    lng: Number
  },

  destination: {
    lat: Number,
    lng: Number
  },

  status: {
    type: String,
    default: "idle"
  },

  speed: {
    type: Number,
    default: 0.01
  },

  assignedHospital: String
});

export default mongoose.model("Ambulance", ambulanceSchema);