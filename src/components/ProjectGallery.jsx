import { useState, useEffect, useCallback } from 'react'
import { createPortal } from 'react-dom'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

const Lightbox = ({ images, index, onClose, onPrev, onNext }) => {
  useEffect(() => {
    const handler = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [onClose, onPrev, onNext])

  return createPortal(
    <div
      className="fixed inset-0 bg-black/95 flex items-center justify-center"
      style={{ zIndex: 9999 }}
      onClick={onClose}
    >
      <button
        className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-accent-purple/60 text-white transition-colors"
        onClick={onClose}
        aria-label="Fermer"
        style={{ zIndex: 10000 }}
      >
        <X size={24} />
      </button>

      <span className="absolute top-4 left-1/2 -translate-x-1/2 text-white/60 text-sm tabular-nums">
        {index + 1} / {images.length}
      </span>

      {images.length > 1 && (
        <>
          <button
            className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-accent-purple/60 text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); onPrev() }}
            aria-label="Précédent"
            style={{ zIndex: 10000 }}
          >
            <ChevronLeft size={32} />
          </button>
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/10 hover:bg-accent-purple/60 text-white transition-colors"
            onClick={(e) => { e.stopPropagation(); onNext() }}
            aria-label="Suivant"
            style={{ zIndex: 10000 }}
          >
            <ChevronRight size={32} />
          </button>
        </>
      )}

      <img
        src={images[index]}
        alt={`Screenshot ${index + 1}`}
        className="rounded-lg shadow-2xl object-contain"
        style={{ maxHeight: '90vh', maxWidth: '90vw' }}
        onClick={(e) => e.stopPropagation()}
      />
    </div>,
    document.body
  )
}

const ProjectGallery = ({ images = [], projectTitle = '' }) => {
  const [lightbox, setLightbox] = useState(null)

  const prev = useCallback(() => setLightbox((i) => (i === 0 ? images.length - 1 : i - 1)), [images.length])
  const next = useCallback(() => setLightbox((i) => (i === images.length - 1 ? 0 : i + 1)), [images.length])
  const close = useCallback(() => setLightbox(null), [])

  if (!images.length) return null

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {images.map((src, i) => (
          <button
            key={i}
            onClick={() => setLightbox(i)}
            className="rounded-lg overflow-hidden border border-white/10 hover:border-accent-purple/40 transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-accent-purple/60"
            aria-label={`Voir screenshot ${i + 1} de ${projectTitle}`}
          >
            <img src={src} alt={`${projectTitle} screenshot ${i + 1}`} className="w-full h-32 object-cover" />
          </button>
        ))}
      </div>

      {lightbox !== null && (
        <Lightbox
          images={images}
          index={lightbox}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </>
  )
}

export default ProjectGallery
