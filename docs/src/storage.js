const STORAGE_KEY = "nexus-toolbox-v1";

const defaults = {
  links: [],
  settings: { displayName: "کاربر", compact: false },
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaults);
    const parsed = JSON.parse(raw);
    return {
      links: Array.isArray(parsed.links) ? parsed.links : [],
      settings: { ...defaults.settings, ...(parsed.settings || {}) },
    };
  } catch (error) {
    console.warn("NEXUS: local data could not be read.", error);
    return structuredClone(defaults);
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch (error) {
    console.error("NEXUS: local data could not be saved.", error);
    return false;
  }
}