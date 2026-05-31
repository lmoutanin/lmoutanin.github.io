import { useState } from 'react'

/**
 * @param {{ initials?: string, image?: string, alt?: string, size?: 'sm'|'md'|'lg'|'xl' }} props
 */
const Avatar = ({ initials = 'LM', image, alt = '', size = 'lg' }) => {
  const [failed, setFailed] = useState(false)
  const sizes = {
    sm: 'w-10 h-10 text-sm',
    md: 'w-16 h-16 text-lg',
    lg: 'w-24 h-24 text-2xl',
    xl: 'w-32 h-32 text-3xl',
  }

  if (image && !failed) {
    return (
      <img
        src={image}
        alt={alt || `Photo ${initials}`}
        onError={() => setFailed(true)}
        className={`${sizes[size]} rounded-full object-cover shadow-glow flex-shrink-0 ring-2 ring-accent-purple/40`}
      />
    )
  }

  return (
    <div
      className={`${sizes[size]} rounded-full bg-gradient-to-br from-accent-purple to-accent-cyan flex items-center justify-center font-bold text-white shadow-glow flex-shrink-0`}
      aria-label={`Avatar ${initials}`}
    >
      {initials}
    </div>
  )
}

export default Avatar
