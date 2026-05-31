/**
 * Page section heading: small uppercase eyebrow + gradient H1.
 *
 * @param {object} props
 * @param {string} props.eyebrow - Small uppercase label above the title.
 * @param {string} props.title - Main heading text (rendered with gradient).
 * @param {boolean} [props.centered=false] - Center-align the block.
 * @param {string} [props.className] - Extra classes on the wrapper.
 */
const SectionTitle = ({ eyebrow, title, centered = false, className = '' }) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''} ${className}`}>
    {eyebrow && (
      <p className="text-accent-purple text-sm font-medium mb-2 uppercase tracking-widest">
        {eyebrow}
      </p>
    )}
    <h1 className="text-4xl font-bold gradient-text">{title}</h1>
  </div>
)

export default SectionTitle
