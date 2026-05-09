import dialogues from "../data/dialogues";
import gifts from "../data/gifts";
import { applyGiftEffects } from "./statSystem";

function getGiftDialogue(giftId) {
  const pool = dialogues.gift?.[giftId] || dialogues.praise || [];
  if (pool.length === 0) {
    return "哼，这个勉强能看。";
  }
  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}

export function sendGift(saveData, giftId) {
  const gift = gifts.find((item) => item.id === giftId);
  if (!gift) {
    return { ok: false, reason: "invalid-gift", saveData };
  }

  const count = saveData.inventory?.[giftId] || 0;
  if (count <= 0) {
    return { ok: false, reason: "gift-not-in-bag", saveData };
  }

  const next = applyGiftEffects(saveData, gift);
  const nextInventory = {
    ...(saveData.inventory || {}),
    [giftId]: count - 1,
  };
  if (nextInventory[giftId] <= 0) {
    delete nextInventory[giftId];
  }

  return {
    ok: true,
    reason: "sent",
    saveData: {
      ...next,
      inventory: nextInventory,
      giftHistory: {
        ...(saveData.giftHistory || {}),
        [giftId]: (saveData.giftHistory?.[giftId] || 0) + 1,
      },
    },
    dialogue: getGiftDialogue(giftId),
    gift,
  };
}
