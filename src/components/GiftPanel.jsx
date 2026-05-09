import gifts from "../data/gifts";
import { applyGiftEffects } from "../systems/statSystem";

export default function GiftPanel({ data, onPatch }) {
  const handleGift = (gift) => {
    const next = applyGiftEffects(data, gift);
    const giftCount = data.giftHistory[gift.id] || 0;
    onPatch({
      affection: next.affection,
      mood: next.mood,
      spoiled: next.spoiled,
      energy: next.energy,
      giftHistory: {
        ...data.giftHistory,
        [gift.id]: giftCount + 1,
      },
    });
  };

  return (
    <section className="gift-panel">
      {gifts.map((gift) => (
        <button key={gift.id} type="button" onClick={() => handleGift(gift)}>
          赠送 {gift.name}
        </button>
      ))}
    </section>
  );
}

