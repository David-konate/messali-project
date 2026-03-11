'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function ProductGalleryClient({
  images,
  alt,
}: {
  images: string[]
  alt: string
}) {
  const [active, setActive] = useState(0)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>

      {/* Image principale */}
      <div
        style={{
          position: 'relative',
          aspectRatio: '3/4',
          background: 'var(--ecru)',
          overflow: 'hidden',
        }}
        className="img-hover-zoom"
      >
        <div
          style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(160deg, #d4cfc6 0%, #b8b0a4 100%)',
          }}
        />
        <Image
          key={active}
          src={images[active]}
          alt={`${alt} — vue ${active + 1}`}
          fill
          priority
          style={{ objectFit: 'cover', animation: 'fadeIn 0.4s ease both' }}
        />
      </div>

      {/* Miniatures */}
      {images.length > 1 && (
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`Vue ${i + 1}`}
              style={{
                position: 'relative',
                width: '5rem',
                aspectRatio: '1/1',
                border: '1px solid',
                borderColor: active === i ? 'var(--noir)' : 'var(--gris-clair)',
                background: 'var(--ecru)',
                overflow: 'hidden',
                cursor: 'pointer',
                padding: 0,
                transition: 'border-color 0.3s ease',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(160deg, #d4cfc6 0%, #b8b0a4 100%)',
                }}
              />
              <Image
                src={img}
                alt={`${alt} miniature ${i + 1}`}
                fill
                style={{ objectFit: 'cover', opacity: active === i ? 1 : 0.6, transition: 'opacity 0.3s ease' }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
