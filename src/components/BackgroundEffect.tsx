
// Subtle, neutral page background: a faint grid on a solid dark surface.
// The previous multi-colour animated blobs were removed as part of the
// clean redesign — the background should stay out of the way.
const BackgroundEffect = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#09090b]">
      <div
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />
    </div>
  )
}

export default BackgroundEffect
