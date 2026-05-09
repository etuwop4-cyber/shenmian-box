function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

export function getAffectionLevel(affection) {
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

export function getAffectionTitle(level) {
  const mapping = {
    1: "陌生人",
    2: "熟人",
    3: "亲近",
    4: "心腹",
    5: "独家",
  };
  return mapping[level] || "陌生人";
}

export function getUnlockedDialogueLevels(level) {
  const maxLevel = clamp(level, 1, 5);
  return Array.from({ length: maxLevel }, (_, index) => index + 1);
}

const INTERACTION_EFFECTS = {
  chat: { affection: 1, mood: 2, spoiled: 0, energy: -2 },
  praise: { affection: 2, mood: 5, spoiled: 3, energy: 0 },
  comfort: { affection: 3, mood: 10, spoiled: 1, energy: 0 },
};

export function applyInteraction(saveData, interactionType) {
  const effect = INTERACTION_EFFECTS[interactionType];
  if (!effect) {
    return saveData;
  }

  const affection = clamp(saveData.affection + effect.affection, 0, 100);

  return {
    ...saveData,
    affection,
    affectionLevel: getAffectionLevel(affection),
    mood: clamp(saveData.mood + effect.mood),
    spoiled: clamp(saveData.spoiled + effect.spoiled),
    energy: clamp(saveData.energy + effect.energy),
  };
}

export function applyGiftEffects(save, gift) {
  const affection = clamp(save.affection + (gift.affectionGain || 0), 0, 100);
  return {
    ...save,
    affection,
    affectionLevel: getAffectionLevel(affection),
    mood: clamp(save.mood + (gift.moodGain || 0)),
    spoiled: clamp(save.spoiled + (gift.spoiledGain || 0)),
    energy: clamp(save.energy - 5),
  };
}

