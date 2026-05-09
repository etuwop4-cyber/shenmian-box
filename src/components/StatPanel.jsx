export default function StatPanel({ data }) {
  return (
    <section className="stat-panel">
      <div>好感度: {data.affection}</div>
      <div>心情值: {data.mood}</div>
      <div>娇气值: {data.spoiled}</div>
      <div>陪伴天数: {data.daysMet}</div>
    </section>
  );
}

