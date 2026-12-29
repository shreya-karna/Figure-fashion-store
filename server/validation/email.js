export function normalizeEmail(value) {
  if (typeof value !== "string") return "";
  return value.trim().toLowerCase();
}

export function isValidEmail(value) {
  if (typeof value !== "string" || value.length > 254) return false;

  const separator = value.indexOf("@");
  if (separator <= 0 || separator !== value.lastIndexOf("@")) return false;

  const local = value.slice(0, separator);
  const domain = value.slice(separator + 1);

  if (local.length > 64 || domain.length > 253) return false;

  const localPart = /^[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[A-Za-z0-9!#$%&'*+/=?^_`{|}~-]+)*$/;
  if (!localPart.test(local)) return false;

  const labels = domain.split(".");
  if (labels.length < 2 || labels.some((label) => label.length > 63)) return false;

  const validLabel = /^[A-Za-z0-9](?:[A-Za-z0-9-]*[A-Za-z0-9])?$/;
  if (!labels.every((label) => validLabel.test(label))) return false;

  const topLevelDomain = labels.at(-1);
  return /^[A-Za-z]{2,63}$/.test(topLevelDomain)
    || /^xn--[A-Za-z0-9-]{2,59}$/.test(topLevelDomain);
}
