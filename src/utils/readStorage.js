// Safely reads and parses a JSON value from localStorage
export const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);

    // "undefined" can be stored by mistake, so treat it as a missing value
    if (!raw || raw === "undefined") return fallback;

    return JSON.parse(raw);
  } catch {
    // Corrupted JSON or storage not available: use the default value
    return fallback;
  }
};
