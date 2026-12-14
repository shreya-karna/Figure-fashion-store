import { Router } from "express";
import Newsletter from "./Newsletter.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: "Please provide a valid email address." });
    }
    // Idempotent upsert; do not reveal whether an address already exists.
    await Newsletter.updateOne({ email }, { $setOnInsert: { email } }, { upsert: true, runValidators: true });
    return res.status(200).json({ success: true, message: "Thanks for your interest in the Figure newsletter." });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({ success: true, message: "Thanks for your interest in the Figure newsletter." });
    }
    return next(error);
  }
});

export default router;