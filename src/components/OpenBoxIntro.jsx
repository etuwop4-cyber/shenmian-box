export default function OpenBoxIntro({ onOpen }) {
  return (
    <section className="open-box-intro">
      <p>入口预留：后续接入 open-box.mp4 滑动开盒动画</p>
      <button type="button" onClick={onOpen}>
        开启首饰盒
      </button>
    </section>
  );
}

