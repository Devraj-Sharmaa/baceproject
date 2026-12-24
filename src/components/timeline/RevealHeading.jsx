import { headingLines } from './data.js'
import { reveal } from './reveal.js'

// Heading that appears word by word, keeping the two-line break from the design.
function RevealHeading({ active, className, style }) {
  return (
    <h2 className={className} style={style} aria-label={headingLines.join(' ')}>
      {headingLines.map((line, row) => (
        <span key={line} aria-hidden="true" className="block">
          {line.split(' ').map((word, i) => (
            <span key={word}>
              <span className="inline-block" style={reveal(active, 100 + (row * 3 + i) * 120, 14)}>
                {word}
              </span>{' '}
            </span>
          ))}
        </span>
      ))}
    </h2>
  )
}

export default RevealHeading
