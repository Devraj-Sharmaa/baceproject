import useMediaQuery from '../hooks/useMediaQuery.js'
import TimelineStacked from './timeline/TimelineStacked.jsx'
import TimelineStage from './timeline/TimelineStage.jsx'

function Timeline() {
  const isDesktop = useMediaQuery('(min-width: 1100px)')
  return isDesktop ? <TimelineStage /> : <TimelineStacked />
}

export default Timeline
