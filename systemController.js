import SystemState from "../models/SystemState.js";
import Hospital from "../models/Hospital.js";

/**
 * 🚨 EMERGENCY MODE ON
 */
export const emergencyOverride = async (req, res) => {
  let state = await SystemState.findOne();

  if (!state) {
    state = await SystemState.create({ mode: "EMERGENCY" });
  } else {
    state.mode = "EMERGENCY";
    state.updatedAt = new Date();
    await state.save();
  }

  req.io.emit("system_alert", {
    mode: "EMERGENCY",
    message: "SYSTEM ENTERED EMERGENCY MODE"
  });

  res.json(state);
};

/**
 * 🛏 FIX BED DATA
 */
export const recalcBeds = async (req, res) => {
  const hospitals = await Hospital.find();

  for (let h of hospitals) {
    if (h.availableBeds < 0) {
      h.availableBeds = 0;
    }
    if (h.availableBeds > h.totalBeds) {
      h.availableBeds = h.totalBeds;
    }
    await h.save();
  }

  req.io.emit("system_sync", {
    message: "Beds recalculated"
  });

  res.json({ message: "Beds recalculated successfully" });
};

/**
 * 📡 SYSTEM SYNC (RESET TO NORMAL)
 */
export const syncSystem = async (req, res) => {
  let state = await SystemState.findOne();

  if (!state) {
    state = await SystemState.create({ mode: "NORMAL" });
  } else {
    state.mode = "NORMAL";
    state.updatedAt = new Date();
    await state.save();
  }

  req.io.emit("system_alert", {
    mode: "NORMAL",
    message: "SYSTEM BACK TO NORMAL"
  });

  res.json(state);
};