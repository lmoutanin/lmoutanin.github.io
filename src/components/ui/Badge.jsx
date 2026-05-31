/**
 * @param {{ children: React.ReactNode, active?: boolean, onClick?: function, className?: string }} props
 */
const Badge = ({ children, active = false, onClick, className = '' }) => {
  const base = 'inline-flex items-center px-3 py-1 rounded-full text-xs font-medium transition-all duration-200'
  const style = active
    ? 'bg-accent-purple text-white shadow-glow'
    : 'bg-bg-card border border-white/10 text-text-secondary hover:border-accent-purple/50 hover:text-text-primary'
  return (
    <span
      className={`${base} ${style} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
    >
      {children}
    </span>
  )
}

export default Badge
