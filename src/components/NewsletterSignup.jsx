import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { apiRequest } from "../lib/api";

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "idle", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setStatus({ type: "error", message: "Please enter your email address." });
      return;
    }

    setStatus({ type: "loading", message: "" });

    try {
      const result = await apiRequest("/newsletter", {
        method: "POST",
        body: JSON.stringify({ email: normalizedEmail })
      });
      setStatus({
        type: "success",
        message: result.message || "Thanks for subscribing to Figure."
      });
      setEmail("");
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message === "Failed to fetch"
          ? "We couldn't reach the store server. Please try again shortly."
          : error.message
      });
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="email"
          aria-label="Email address"
          placeholder="Your email address"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          maxLength={254}
          autoComplete="email"
          disabled={status.type === "loading"}
        />
        <button type="submit" disabled={status.type === "loading"}>
          {status.type === "loading" ? "Joining..." : "Sign me up"} <ArrowRight size={16} />
        </button>
      </form>
      {status.message && (
        <p className={`newsletter-message ${status.type}`} role="status" aria-live="polite">
          {status.message}
        </p>
      )}
      <small>By subscribing, you agree to receive occasional updates from FIGURE.</small>
    </>
  );
}
