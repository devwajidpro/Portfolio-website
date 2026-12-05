// Subtle, neutral page background: a faint grid on the theme surface.
// The previous multi-colour animated blobs were removed as part of the
// clean redesign — the background should stay out of the way.
const BackgroundEffect = () => {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      <div className="theme-grid absolute inset-0 opacity-60" />
    </div>
  )
}

export default BackgroundEffect
