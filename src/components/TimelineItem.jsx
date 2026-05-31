import useScrollAnimation from '../hooks/useScrollAnimation'

/**
 * One entry of a vertical timeline (education or professional).
 * Slides in from the left when scrolled into view; draws a connector
 * line to the next item unless it is the last one.
 *
 * @param {object} props
 * @param {{ period: string, title: string, place: string, location: string }} props.item - Timeline entry from experience.js.
 * @param {boolean} [props.isLast=false] - Hide the connector line and bottom padding when true.
 */
const TimelineItem = ({ item, isLast = false }) => {
  const { ref, inView } = useScrollAnimation()
  return (
    <div
      ref={ref}
      className={`relative pl-8 transition-all duration-500 ${
        inView ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
      } ${!isLast ? 'pb-8' : ''}`}
    >
      {!isLast && <div className="absolute left-[11px] top-6 bottom-0 w-px bg-white/10" />}
      <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-bg-card border-2 border-accent-purple flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-accent-purple" />
      </div>
      <div className="bg-bg-card border border-white/10 rounded-xl p-5 hover:border-accent-purple/30 transition-colors">
        <p className="text-xs text-accent-purple font-medium mb-1">{item.period}</p>
        <h3 className="font-semibold text-text-primary">{item.title}</h3>
        <p className="text-text-secondary text-sm mt-0.5">{item.place}</p>
        <p className="text-text-muted text-xs mt-0.5">{item.location}</p>
      </div>
    </div>
  )
}

export default TimelineItem
