import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema({
  hospitalId: String,
  oxygenCount: Number,
  ventilatorCount: Number
});

export default mongoose.model("Resource", resourceSchema);