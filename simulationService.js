import Hospital from "../models/Hospital.js";

export const startSimulation = () => {
  setInterval(async () => {
    const hospitals = await Hospital.find();

    for (let h of hospitals) {
      // simulate random patient inflow
      const incoming = Math.random() < 0.4 ? 1 : 0;

      if (h.availableBeds > 0 && incoming) {
        h.availableBeds -= 1;
      }

      await h.save();
    }
  }, 8000); // every 8 seconds
};