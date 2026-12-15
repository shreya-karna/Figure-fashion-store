import { Router } from "express";
import Newsletter from "./Newsletter.js";
import { isValidEmail, normalizeEmail } from "./validation/email.js";

const router = Router();

router.post("/", async (req, res, next) => {
  const email = normalizeEmail(req.body?.email);

  if (!isValidEmail(email)) {
    return res.status(400).json({
      success: false,
      message: "Please provide a valid email address."
    });
  }

  try {
    // An upsert keeps repeated subscriptions safe and avoids account enumeration.
    await Newsletter.updateOne(
      { email },
      { $setOnInsert: { email } },
      { upsert: true, runValidators: true }
    );

    return res.status(200).json({
      success: true,
      message: "Thanks for your interest in the Figure newsletter."
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(200).json({
        success: true,
        message: "Thanks for your interest in the Figure newsletter."
      });
    }
    return next(error);
  }
});

export default router;
