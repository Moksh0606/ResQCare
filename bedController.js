import Bed from "../models/Bed.js";

export const getBeds = async (req, res) => {
  const beds = await Bed.find();
  res.json(beds);
};