import { useState } from "react";
import "./styles/app.css";
import MainScene from "./components/MainScene";
import DialogueBox from "./components/DialogueBox";
import InteractPanel from "./components/InteractPanel";
import StatPanel from "./components/StatPanel";
import GiftPanel from "./components/GiftPanel";
import DiaryPanel from "./components/DiaryPanel";
import CollectionPanel from "./components/CollectionPanel";
import OpenBoxIntro from "./components/OpenBoxIntro";
import { initSave, patchSave } from "./systems/saveSystem";

const TABS = [
  { id: "main", label: "主界面" },
  { id: "interact", label: "互动" },
  { id: "gift", label: "送礼" },
  { id: "diary", label: "日记" },
  { id: "collection", label: "收藏" },
];

export default function App() {
  const [saveData, setSaveData] = useState(() => initSave());
  const [activeTab, setActiveTab] = useState("main");
  const [boxOpened, setBoxOpened] = useState(false);
  const [currentDialogue, setCurrentDialogue] = useState("你来了。今天想和我待多久？");

  const handleSavePatch = (partial) => {
    const next = patchSave(partial);
    setSaveData(next);
  };

  return (
    <div className="app-shell">
      {!boxOpened && <OpenBoxIntro onOpen={() => setBoxOpened(true)} />}

      {boxOpened && (
        <>
          <header className="top-bar">
            <h1>沈眠殊 · 陪伴盒</h1>
          </header>

          <StatPanel data={saveData} />
          <MainScene characterName="沈眠殊" />
          <DialogueBox dialogue={currentDialogue} />

          <nav className="tab-bar">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={activeTab === tab.id ? "tab active" : "tab"}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <section className="panel-wrap">
            {activeTab === "main" && <p>今天也打开了她的首饰盒。</p>}
            {activeTab === "interact" && (
              <InteractPanel
                saveData={saveData}
                onSaveDataChange={setSaveData}
                onDialogueChange={setCurrentDialogue}
              />
            )}
            {activeTab === "gift" && <GiftPanel data={saveData} onPatch={handleSavePatch} />}
            {activeTab === "diary" && <DiaryPanel data={saveData} />}
            {activeTab === "collection" && <CollectionPanel data={saveData} />}
          </section>
        </>
      )}
    </div>
  );
}

