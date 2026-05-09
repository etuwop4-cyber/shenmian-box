import dialogues from "../data/dialogues";
import { patchSave } from "../systems/saveSystem";
import { applyInteraction } from "../systems/statSystem";

function getRandomDialogue(type) {
  const pool = dialogues[type] || [];
  if (pool.length === 0) {
    return "沈眠殊静静看着你。";
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}

export default function InteractPanel({ saveData, onSaveDataChange, onDialogueChange }) {
  const handleInteraction = (interactionType) => {
    const dialogue = getRandomDialogue(interactionType);
    const nextSave = applyInteraction(saveData, interactionType);
    const writtenSave = patchSave(nextSave);

    onSaveDataChange(writtenSave);
    onDialogueChange(dialogue);
  };

  return (
    <section className="gift-panel">
      <button type="button" onClick={() => handleInteraction("chat")}>
        陪她说话
      </button>
      <button type="button" onClick={() => handleInteraction("praise")}>
        夸她漂亮
      </button>
      <button type="button" onClick={() => handleInteraction("comfort")}>
        哄她
      </button>
    </section>
  );
}

