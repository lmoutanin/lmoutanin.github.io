/**
 * @param {{ children: React.ReactNode, hover?: boolean, className?: string }} props
 */
const Card = ({ children, hover = true, className = '' }) => (
  <div
    className={`bg-bg-card border border-white/10 rounded-xl p-6 transition-all duration-300 ${
      hover ? 'hover:border-accent-purple/40 hover:shadow-glow hover:-translate-y-1' : ''
    } ${className}`}
  >
    {children}
  </div>
)

export default Card
