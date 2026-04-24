import express from "express";
import { createEmergency } from "../controllers/emergencyController.js";

const router = express.Router();

router.post("/request", createEmergency);

export default router;