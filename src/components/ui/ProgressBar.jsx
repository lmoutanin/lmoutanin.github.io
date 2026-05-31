/**
 * @param {{ value?: number, label?: string }} props
 */
const ProgressBar = ({ value = 0, label }) => (
  <div className="w-full">
    {label && (
      <div className="flex justify-between mb-1">
        <span className="text-sm text-text-secondary">{label}</span>
        <span className="text-sm text-accent-purple font-medium">{value}%</span>
      </div>
    )}
    <div className="h-2 bg-bg-secondary rounded-full overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-accent-purple to-accent-cyan transition-all duration-1000"
        style={{ width: `${value}%` }}
      />
    </div>
  </div>
)

export default ProgressBar
