/**
 * @param {{ label?: string, id?: string, rows?: number, className?: string }} props
 */
const Textarea = ({ label, id, rows = 5, className = '', ...props }) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label htmlFor={id} className="text-sm text-text-secondary font-medium">
        {label}
      </label>
    )}
    <textarea
      id={id}
      rows={rows}
      className={`bg-bg-card border border-white/10 rounded-lg px-4 py-3 text-text-primary placeholder-text-muted focus:outline-none focus:border-accent-purple/60 focus:shadow-glow transition-all duration-200 resize-none ${className}`}
      {...props}
    />
  </div>
)

export default Textarea
