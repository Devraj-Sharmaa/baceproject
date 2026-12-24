// Keeps the design's line breaks on desktop and lets text wrap freely on small screens.
function Lines({ items }) {
  return items.map((line) => (
    <span key={line} className="lg:block">
      {line}{' '}
    </span>
  ))
}

export default Lines
