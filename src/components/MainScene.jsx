export default function MainScene({ characterName }) {
  return (
    <main className="main-scene">
      <div className="jewel-box">
        <div className="heart-gem" />
      </div>
      <h2>{characterName}</h2>
      <p className="subtitle">暗红夜色中的专属陪伴</p>
    </main>
  );
}

