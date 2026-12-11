import { Router } from "express";
import Newsletter from "./Newsletter.js";

const router = Router();

router.post("/", async (req, res, next) => {
  try {
    const email = typeof req.body?.email === "string"
      ? req.body.email.trim().toLowerCase()
      : "";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
      return res.status(400).json({ success: false, message: "Please provide a valid email address." });
    }

    const subscriber = await Newsletter.findOneAndUpdate(
      { email },
      { $setOnInsert: { email } },
      { new: true, upsert: true, runValidators: true }
    );

    return res.status(201).json({
      success: true,
      message: "Thanks for subscribing to Figure.",
      subscriber: { id: subscriber.id, email: subscriber.email }
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "This email is already subscribed." });
    }
    next(error);
  }
});

export default router;
