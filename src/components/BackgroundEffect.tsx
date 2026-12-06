// Plain page background — no grid, glow or gradient. The background
// should stay out of the way.
const BackgroundEffect = () => {
  return <div className="pointer-events-none fixed inset-0 -z-10 bg-background" />;
};

export default BackgroundEffect
