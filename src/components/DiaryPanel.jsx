export default function DiaryPanel({ data }) {
  return (
    <section className="diary-panel">
      <h3>日记</h3>
      {data.diary.length === 0 ? (
        <p>还没有记录，今天要写点什么吗？</p>
      ) : (
        <ul>
          {data.diary.map((entry, index) => (
            <li key={`${entry.date}-${index}`}>
              <strong>{entry.date}</strong> {entry.text}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

