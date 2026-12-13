export default function WallBackground() {
  return (
    <div aria-hidden="true" data-decorative="" className="pointer-events-none">
      <div className="wall-texture" />
      <div className="wall-light wall-light-day" />
      <div className="wall-light wall-light-night" />
    </div>
  );
}
