import shopItems from "../data/shopItems";

function increaseInventory(inventory, itemId, amount = 1) {
  return {
    ...inventory,
    [itemId]: (inventory[itemId] || 0) + amount,
  };
}

export function buyGift(saveData, giftId) {
  const gift = shopItems.gifts.find((item) => item.id === giftId);
  if (!gift) {
    return { ok: false, reason: "invalid-gift", saveData };
  }
  if (saveData.coins < gift.price) {
    return { ok: false, reason: "not-enough-coins", saveData };
  }

  return {
    ok: true,
    reason: "purchased",
    saveData: {
      ...saveData,
      coins: saveData.coins - gift.price,
      inventory: increaseInventory(saveData.inventory || {}, gift.id, 1),
    },
    item: gift,
  };
}

export function unlockTitle(saveData, titleId) {
  const title = shopItems.titles.find((item) => item.id === titleId);
  if (!title) {
    return { ok: false, reason: "invalid-title", saveData };
  }
  if (saveData.affection < title.minAffection) {
    return { ok: false, reason: "affection-locked", saveData };
  }
  if (saveData.coins < title.price) {
    return { ok: false, reason: "not-enough-coins", saveData };
  }
  if ((saveData.unlockedTitles || []).includes(title.id)) {
    return { ok: false, reason: "already-unlocked", saveData };
  }

  return {
    ok: true,
    reason: "unlocked",
    saveData: {
      ...saveData,
      coins: saveData.coins - title.price,
      unlockedTitles: [...(saveData.unlockedTitles || []), title.id],
    },
    item: title,
  };
}

export function listShopItems() {
  return shopItems;
}
