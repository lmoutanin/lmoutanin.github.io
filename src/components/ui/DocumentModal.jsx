import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'

const isPdf = (src) => src?.toLowerCase().includes('.pdf')

/**
 * @param {{ src: string|null, title?: string, onClose: () => void }} props
 */
const DocumentModal = ({ src, title = '', onClose }) => {
  useEffect(() => {
    if (!src) return
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [src, onClose])

  if (!src) return null

  return createPortal(
    <div
      className="fixed inset-0 bg-black/90 flex flex-col items-center justify-center gap-4 p-4"
      style={{ zIndex: 9999 }}
      onClick={onClose}
    >
      {/* header */}
      <div
        className="w-full max-w-5xl flex items-center justify-between"
        style={{ zIndex: 10000 }}
        onClick={(e) => e.stopPropagation()}
      >
        {title && <p className="text-white/70 text-sm font-medium truncate">{title}</p>}
        <button
          className="ml-auto p-2 rounded-full bg-white/10 hover:bg-accent-purple/60 text-white transition-colors"
          onClick={onClose}
          aria-label="Fermer"
        >
          <X size={22} />
        </button>
      </div>

      {/* content */}
      <div
        className="w-full max-w-5xl rounded-xl overflow-hidden bg-white/5 border border-white/10"
        style={{ height: 'calc(90vh - 60px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {isPdf(src) ? (
          <iframe
            src={src}
            title={title}
            className="w-full h-full"
            style={{ border: 'none' }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-4" style={{ minHeight: '60vh' }}>
            <img
              src={src}
              alt={title}
              className="max-h-full max-w-full object-contain rounded-lg"
            />
          </div>
        )}
      </div>
    </div>,
    document.body
  )
}

export default DocumentModal
