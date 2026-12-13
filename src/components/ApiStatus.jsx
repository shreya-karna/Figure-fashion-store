import { useEffect, useState } from "react";
import { apiRequest } from "../lib/api";

export default function ApiStatus() {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    let active = true;
    apiRequest("/health")
      .then(() => { if (active) setStatus("online"); })
      .catch(() => { if (active) setStatus("offline"); });

    return () => { active = false; };
  }, []);

  const label = {
    checking: "Checking store services…",
    online: "Store services online",
    offline: "Store services unavailable"
  }[status];

  return (
    <span className={`api-status api-status--${status}`} role="status" aria-live="polite">
      <span className="api-status__dot" aria-hidden="true" />
      {label}
    </span>
  );
}
