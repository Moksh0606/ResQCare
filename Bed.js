import mongoose from "mongoose";

const bedSchema = new mongoose.Schema({
  hospitalId: String,
  type: String, // ICU / general
  status: String // available / occupied / cleaning / reserved
});

export default mongoose.model("Bed", bedSchema);