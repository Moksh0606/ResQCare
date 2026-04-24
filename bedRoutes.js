import express from "express";
import { getBeds } from "../controllers/bedController.js";

const router = express.Router();

router.get("/status", getBeds);

export default router;