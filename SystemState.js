import mongoose from "mongoose";

const systemStateSchema = new mongoose.Schema({
  mode: {
    type: String,
    default: "NORMAL" // NORMAL | EMERGENCY
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("SystemState", systemStateSchema);