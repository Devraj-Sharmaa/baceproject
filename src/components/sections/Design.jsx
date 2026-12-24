// Wrapper for sections laid out in the pixel grid of a reference image (see index.css).
function Design({ width, className = '', children, inner = '' }) {
  return (
    <section className={`overflow-hidden ${className}`}>
      <div className="design" style={{ '--w': width }}>
        <div className={inner}>{children}</div>
      </div>
    </section>
  )
}

export default Design
