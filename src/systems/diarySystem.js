function toDateKey(date) {
  return date.toISOString().slice(0, 10);
}

export function addDiaryEntry(saveData, content, now = new Date()) {
  const normalizedContent = String(content || "").trim();
  if (!normalizedContent) {
    return { ok: false, reason: "empty-content", saveData };
  }

  const date = toDateKey(now);
  const hasEntryToday = (saveData.diary || []).some((entry) => entry.date === date);
  if (hasEntryToday) {
    return { ok: false, reason: "already-written-today", saveData };
  }

  const nextEntry = {
    date,
    content: normalizedContent,
    mood: saveData.mood,
  };

  return {
    ok: true,
    reason: "written",
    saveData: {
      ...saveData,
      diary: [nextEntry, ...(saveData.diary || [])],
    },
    entry: nextEntry,
  };
}
