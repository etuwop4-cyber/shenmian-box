export const SAVE_KEY = "shenmian-box-save";

export const defaultSave = {
  version: 2,
  affection: 0,
  affectionLevel: 1,
  mood: 70,
  spoiled: 30,
  energy: 80,
  coins: 0,
  stamina: 100,
  daysMet: 0,
  totalVisits: 0,
  lastVisitDate: null,
  unlockedCollections: [],
  unlockedOutfits: [],
  unlockedTitles: [],
  decorations: [],
  currentOutfit: "default",
  giftHistory: {},
  inventory: {},
  diary: [],
  flags: {
    firstOpen: false,
    nightRoseUnlocked: false,
    lateWatchUnlocked: false,
  },
};

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function normalizeSave(raw) {
  if (!raw || typeof raw !== "object") {
    return deepClone(defaultSave);
  }

  return {
    ...deepClone(defaultSave),
    ...raw,
    flags: {
      ...deepClone(defaultSave.flags),
      ...(raw.flags || {}),
    },
  };
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function resolveAffectionLevel(affection) {
  if (affection >= 100) {
    return 5;
  }
  if (affection >= 80) {
    return 4;
  }
  if (affection >= 60) {
    return 3;
  }
  if (affection >= 30) {
    return 2;
  }
  return 1;
}

function applyOpenRecovery(save) {
  const recovered = clamp((save.stamina || 0) + 20, 0, 100);
  const affectionValue = clamp(save.affection || 0, 0, 100);

  return {
    ...save,
    stamina: recovered,
    affection: affectionValue,
    affectionLevel: resolveAffectionLevel(affectionValue),
  };
}

export function loadSave() {
  try {
    const saved = localStorage.getItem(SAVE_KEY);
    if (!saved) {
      return deepClone(defaultSave);
    }

    const parsed = JSON.parse(saved);
    return normalizeSave(parsed);
  } catch (error) {
    console.warn("[saveSystem] Failed to load save data:", error);
    return deepClone(defaultSave);
  }
}

export function initSave() {
  const existing = localStorage.getItem(SAVE_KEY);
  if (!existing) {
    return writeSave(defaultSave);
  }

  const loaded = loadSave();
  const recovered = applyOpenRecovery(loaded);
  return writeSave(recovered);
}

export function writeSave(data) {
  const normalized = normalizeSave(data);
  localStorage.setItem(SAVE_KEY, JSON.stringify(normalized));
  return normalized;
}

export function patchSave(partial) {
  const current = loadSave();
  const merged = {
    ...current,
    ...partial,
    flags: {
      ...current.flags,
      ...(partial?.flags || {}),
    },
  };
  return writeSave(merged);
}

export function resetSave() {
  return writeSave(defaultSave);
}

