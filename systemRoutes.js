import express from "express";
import {
  emergencyOverride,
  recalcBeds,
  syncSystem
} from "../controllers/systemController.js";

const router = express.Router();

router.post("/override", emergencyOverride);
router.post("/recalculate", recalcBeds);
router.post("/sync", syncSystem);

export default router;