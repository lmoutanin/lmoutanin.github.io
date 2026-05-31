/**
 * @param {{ variant?: 'primary'|'secondary'|'ghost', size?: 'sm'|'md'|'lg', children: React.ReactNode, className?: string }} props
 */
const Button = ({ variant = 'primary', size = 'md', children, className = '', ...props }) => {
  const base = 'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 cursor-pointer'
  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-7 py-3 text-base',
  }
  const variants = {
    primary: 'bg-gradient-to-r from-accent-purple to-accent-cyan text-white hover:shadow-glow hover:scale-105',
    secondary: 'border border-accent-purple/50 text-text-primary hover:border-accent-purple hover:shadow-glow hover:scale-105',
    ghost: 'text-text-secondary hover:text-text-primary hover:bg-bg-card',
  }
  return (
    <button className={`${base} ${sizes[size]} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

export default Button
