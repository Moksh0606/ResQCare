import Hospital from "../models/Hospital.js";

export const getHospitals = async (req, res) => {
  const hospitals = await Hospital.find();
  res.json(hospitals);
};

export const updateHospital = async (req, res) => {
  const { id, data } = req.body;
  const updated = await Hospital.findByIdAndUpdate(id, data, { new: true });
  res.json(updated);
};