/** A website screenshot in a plain browser frame. Images are 1280 × 800. */
export function Screenshot({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="shot">
      <span className="shot-bar" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <img src={src} alt={alt} width={1280} height={800} loading="lazy" />
    </div>
  )
}
