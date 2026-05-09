function toDateKey(date) {
  return date.toISOString().slice(0, 10);
}

export function getVisitPatch(save, now = new Date()) {
  const today = toDateKey(now);
  const isNewDay = save.lastVisitDate !== today;
  const isLateNight = now.getHours() >= 23 || now.getHours() < 5;

  return {
    lastVisitDate: today,
    daysMet: isNewDay ? save.daysMet + 1 : save.daysMet,
    flags: {
      lateWatchUnlocked: save.flags.lateWatchUnlocked || isLateNight,
    },
  };
}

