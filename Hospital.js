import mongoose from "mongoose";

const hospitalSchema = new mongoose.Schema({
  name: String,
  location: {
    lat: Number,
    lng: Number
  },
  specialties: [String],
  totalBeds: Number,
  availableBeds: Number
});

export default mongoose.model("Hospital", hospitalSchema);