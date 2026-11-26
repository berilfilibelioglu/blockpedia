/** Decorative sky behind the whole site: sun/moon, stars and drifting clouds. */
const CLOUDS = [
  { top: "12%", width: 140, duration: 70, delay: -10 },
  { top: "28%", width: 90, duration: 95, delay: -50 },
  { top: "45%", width: 180, duration: 120, delay: -80 },
  { top: "65%", width: 110, duration: 85, delay: -30 },
];

export default function SkyBackground() {
  return (
    <div className="sky" aria-hidden="true">
      <div className="stars" />
      <div className="sun" />
      {CLOUDS.map((cloud, i) => (
        <div
          key={i}
          className="cloud"
          style={{
            top: cloud.top,
            width: cloud.width,
            animationDuration: `${cloud.duration}s`,
            animationDelay: `${cloud.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
