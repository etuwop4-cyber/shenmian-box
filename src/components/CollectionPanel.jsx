export default function CollectionPanel({ data }) {
  return (
    <section className="collection-panel">
      <h3>收藏</h3>
      <p>藏品数量: {data.unlockedCollections.length}</p>
      <p>已解锁装扮: {data.unlockedOutfits.length}</p>
      <p>当前装扮: {data.currentOutfit}</p>
    </section>
  );
}

