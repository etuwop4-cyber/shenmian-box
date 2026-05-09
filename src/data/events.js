const events = [
  {
    id: "night-rose",
    name: "夜玫瑰",
    condition: (save) => save.affection >= 20 && save.mood >= 75,
    unlockFlag: "nightRoseUnlocked",
  },
  {
    id: "late-watch",
    name: "深夜守望",
    condition: (save) => save.daysMet >= 7,
    unlockFlag: "lateWatchUnlocked",
  },
];

export default events;

