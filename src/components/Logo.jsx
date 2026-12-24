import logo from '../assets/logo.png'

// The logo has white artwork on a transparent background, so it sits on a plum shield.
function Logo({ className = '' }) {
  return (
    <div className={className}>
      <div className="relative aspect-[4/5] w-full">
        <svg viewBox="0 0 120 150" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <path d="M0 0H120V104Q120 126 60 150Q0 126 0 104Z" fill="#3a1631" />
        </svg>
        <img src={logo} alt="ISKCON BACE Delhi" className="relative h-full w-full object-contain px-[7%] pt-[3%] pb-[9%]" />
      </div>
    </div>
  )
}

export default Logo
