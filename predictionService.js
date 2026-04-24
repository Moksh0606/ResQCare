import Hospital from "../models/Hospital.js";

export const predictOverflow = async (hospitalId) => {
  const hospital = await Hospital.findById(hospitalId);

  if (!hospital) return null;

  const usageRate =
    (hospital.totalBeds - hospital.availableBeds) / hospital.totalBeds;

  let minutesToFull = null;

  if (usageRate > 0.8) minutesToFull = 3;
  else if (usageRate > 0.6) minutesToFull = 7;
  else if (usageRate > 0.4) minutesToFull = 15;
  else minutesToFull = 30;

  return {
    hospital: hospital.name,
    riskLevel: usageRate > 0.8 ? "CRITICAL" : usageRate > 0.5 ? "HIGH" : "LOW",
    estimatedFullInMinutes: minutesToFull
  };
};