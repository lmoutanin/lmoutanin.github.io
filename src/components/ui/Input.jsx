/**
 * @param {{ label?: string, id?: string, type?: string, className?: string }} props
 */
const Input = ({ label, id, type = 'text', className = '', ...props }) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label htmlFor={id} className="text-sm text-text-secondary font-medium">
        {label}
      </label>
    )}
    <input
      id={id}
      type={type}
      className={`bg-bg-card border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-purple/60 focus:shadow-glow transition-all duration-200 ${className}`}
      {...props}
    />
  </div>
)

export default Input
