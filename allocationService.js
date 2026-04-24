import Hospital from "../models/Hospital.js";

/**
 * 🧠 Simple smart allocation engine
 */
export const allocateHospital = async (patient) => {
  try {
    const hospitals = await Hospital.find();

    if (!hospitals || hospitals.length === 0) return null;

    // prioritize hospitals with most beds
    let bestHospital = hospitals
      .filter(h => h.availableBeds > 0)
      .sort((a, b) => b.availableBeds - a.availableBeds)[0];

    return bestHospital || null;

  } catch (err) {
    console.error("Allocation error:", err);
    return null;
  }
};