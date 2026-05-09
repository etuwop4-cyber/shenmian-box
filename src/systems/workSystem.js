import jobs from "../data/jobs";

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

export function getJobsState(saveData) {
  return jobs.map((job) => ({
    ...job,
    unlocked: saveData.affection >= job.minAffection,
    disabled:
      saveData.stamina < job.staminaCost || saveData.affection < job.minAffection,
  }));
}

export function applyWork(saveData, jobId) {
  const job = jobs.find((item) => item.id === jobId);
  if (!job) {
    return { ok: false, reason: "invalid-job", saveData };
  }

  if (saveData.affection < job.minAffection) {
    return { ok: false, reason: "affection-locked", saveData };
  }

  if (saveData.stamina < job.staminaCost) {
    return { ok: false, reason: "not-enough-stamina", saveData };
  }

  return {
    ok: true,
    reason: "worked",
    saveData: {
      ...saveData,
      stamina: clamp(saveData.stamina - job.staminaCost, 0, 100),
      coins: Math.max(0, (saveData.coins || 0) + job.coinReward),
    },
    result: {
      coinReward: job.coinReward,
      staminaCost: job.staminaCost,
      jobName: job.name,
    },
  };
}
