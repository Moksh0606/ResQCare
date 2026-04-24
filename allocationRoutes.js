import express from "express";

const router = express.Router();

router.post("/", (req, res) => {
  res.json({ message: "Allocation handled via emergency route" });
});

export default router;