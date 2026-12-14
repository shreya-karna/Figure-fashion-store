import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import mongoose from "mongoose";
import { connectDatabase } from "./db.js";
import newsletterRoutes from "./newsletter.js";

const app = express();
const PORT = Number(process.env.PORT) || 5000;
const allowedOrigins = new Set(
  (process.env.CLIENT_ORIGIN || "http://localhost:5173")
    .split(",").map((origin) => origin.trim()).filter(Boolean)
);

// Reject unknown browser origins instead of reflecting arbitrary origins.
app.use((req, res, next) => {
  const origin = req.get("origin");
  if (!origin || allowedOrigins.has(origin)) return next();
  return res.status(403).json({ success: false, message: "Origin is not allowed." });
});

app.use(helmet());
app.use(cors({ origin: [...allowedOrigins], credentials: false }));
app.use(express.json({ limit: "10kb", strict: true }));

app.get("/api/health", (_req, res) => {
  const databaseReady = mongoose.connection.readyState === 1;
  res.set("Cache-Control", "no-store");
  return res.status(databaseReady ? 200 : 503).json({
    success: databaseReady,
    service: "figure-fashion-store-api",
    status: databaseReady ? "ready" : "not_ready",
    database: databaseReady ? "connected" : "disconnected"
  });
});

app.use("/api/newsletter", rateLimit({
  windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: "draft-7", legacyHeaders: false,
  message: { success: false, message: "Too many signup attempts. Please try again later." }
}), newsletterRoutes);
app.use((_req, res) => res.status(404).json({ success: false, message: "Route not found." }));
app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ success: false, message: "Request body must contain valid JSON." });
  }
  console.error("API error:", error.message);
  return res.status(500).json({ success: false, message: "An unexpected server error occurred." });
});

let httpServer;
let isShuttingDown = false;

async function shutdown(signal) {
  if (isShuttingDown) return;
  isShuttingDown = true;
  console.info(signal + " received; shutting down Figure API.");

  try {
    if (httpServer) {
      await new Promise((resolve, reject) => {
        httpServer.close((error) => error ? reject(error) : resolve());
      });
    }
    await mongoose.disconnect();
    console.info("Figure API shut down cleanly.");
  } catch (error) {
    console.error("Error during API shutdown:", error.message);
    process.exitCode = 1;
  }
}

process.once("SIGINT", () => shutdown("SIGINT"));
process.once("SIGTERM", () => shutdown("SIGTERM"));

connectDatabase()
  .then(() => {
    httpServer = app.listen(PORT, () => console.info("Figure API listening on port " + PORT));
  })
  .catch((error) => { console.error("Could not initialize the database:", error.message); process.exit(1); });

export default app;