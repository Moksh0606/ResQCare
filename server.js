import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { Server } from "socket.io";

import { connectDB } from "./config/db.js";

// routes
import hospitalRoutes from "./routes/hospitalRoutes.js";
import emergencyRoutes from "./routes/emergencyRoutes.js";
import ambulanceRoutes from "./routes/ambulanceRoutes.js";

// engine
import { startAmbulanceSimulation } from "./services/ambulanceSimulationService.js";

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());

// inject socket
app.use((req, res, next) => {
  req.io = io;
  next();
});

// routes
app.use("/api/hospitals", hospitalRoutes);
app.use("/api/emergency", emergencyRoutes);
app.use("/api/ambulance", ambulanceRoutes);

// socket
io.on("connection", (socket) => {
  console.log("⚡ connected:", socket.id);
});

// start engine
startAmbulanceSimulation(io);

// start server
connectDB().then(() => {
  server.listen(5000, () =>
    console.log("🚀 Server running on 5000")
  );
});