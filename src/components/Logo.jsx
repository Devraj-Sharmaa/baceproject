import logo from '../assets/logo.png'

// Shield traced from the design: straight sides and a scalloped, pointed foot.
const foot =
  'V600C3 650 32 675 82 682C87 715 127 740 182 742C207 765 277 775 348.5 797C420 775 490 765 515 742C570 740 610 715 615 682C665 675 694 650 697 600'
const shield = `M0 0${foot}V0Z`
const outline = `M0 0${foot}V0`

// The logo has white artwork on a transparent background, so it sits on a plum shield.
// `outlineFrom` draws the gold edge, starting that many pixels down (below the header bar).
function Logo({ className = '', outlineFrom }) {
  return (
    <div className={className}>
      <div className="relative aspect-[697/800] w-full">
        <svg viewBox="0 0 697 800" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
          <path d={shield} fill="#3a1631" />
        </svg>
        {outlineFrom !== undefined && (
          <svg
            viewBox="0 0 697 800"
            className="absolute inset-0 h-full w-full overflow-visible"
            style={{ clipPath: `inset(${outlineFrom}px -4px -4px -4px)` }}
            aria-hidden="true"
          >
            <path d={outline} fill="none" stroke="#e8a85c" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
        )}
        <img src={logo} alt="ISKCON BACE Delhi" className="absolute top-[1.5%] left-[9%] h-[83%] w-[82%] object-contain" />
      </div>
    </div>
  )
}

export default Logo
