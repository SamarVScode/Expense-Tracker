export default function Loader({ overlay = false }) {
  return (
    <div className={overlay ? "loader-overlay active" : "loader-fullscreen"}>
      <div className="loader-ring">
        <div />
        <div />
        <div />
        <div />
      </div>
    </div>
  );
}
