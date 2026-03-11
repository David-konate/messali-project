'use client'

import Link from 'next/link'

export default function NotFoundClient() {
  return (
    <main
      style={{
        minHeight: '100svh',
        background: 'var(--noir)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'clamp(2rem, 6vw, 6rem)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* ── Cercles géométriques décoratifs ── */}
      {[600, 420, 260].map((size, i) => (
        <div
          key={i}
          aria-hidden
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: `${size}px`,
            height: `${size}px`,
            border: `1px solid rgba(184,151,106,${0.04 + i * 0.03})`,
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
      ))}

      {/* ── Ligne verticale décorative ── */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '50%',
          width: '1px',
          background:
            'linear-gradient(to bottom, transparent, rgba(184,151,106,0.08), transparent)',
          pointerEvents: 'none',
        }}
      />

      {/* ── Contenu ── */}
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '560px' }}>
        {/* Ornement tifinagh */}
        <p
          aria-hidden
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.65rem',
            letterSpacing: '0.4em',
            color: 'rgba(184,151,106,0.4)',
            marginBottom: '2rem',
            animation: 'fadeIn 1s ease both',
          }}
        >
          ⵎⵙⵍⵉ ⴰⵎⵓⵔ
        </p>

        {/* 404 */}
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(6rem, 18vw, 12rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            lineHeight: 0.9,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(245,240,232,0.12)',
            letterSpacing: '0.05em',
            marginBottom: '1.5rem',
            animation: 'fadeUp 1s ease both',
            userSelect: 'none',
          }}
          aria-hidden
        >
          404
        </p>

        {/* Titre */}
        <h1
          style={{
            fontFamily: 'var(--font-serif)',
            fontSize: 'clamp(1.6rem, 4vw, 2.5rem)',
            fontWeight: 300,
            fontStyle: 'italic',
            color: 'var(--blanc-casse)',
            marginBottom: '0.5rem',
            animation: 'fadeUp 1s 0.15s ease both',
          }}
        >
          Cette page n&apos;existe pas.
        </h1>

        {/* Ligne or */}
        <span
          style={{
            display: 'block',
            height: '1px',
            width: '2rem',
            background: 'var(--or)',
            margin: '1.5rem auto',
            animation: 'fadeIn 1s 0.3s ease both',
          }}
        />

        {/* Sous-titre */}
        <p
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.8rem',
            fontWeight: 300,
            letterSpacing: '0.08em',
            color: 'rgba(245,240,232,0.45)',
            lineHeight: 1.8,
            marginBottom: '2.5rem',
            animation: 'fadeUp 1s 0.3s ease both',
          }}
        >
          La page que vous cherchez a peut-être été déplacée,
          <br />
          renommée, ou n&apos;existe plus.
        </p>

        {/* CTAs */}
        <div
          style={{
            display: 'flex',
            gap: '1rem',
            justifyContent: 'center',
            flexWrap: 'wrap',
            animation: 'fadeUp 1s 0.45s ease both',
          }}
        >
          <Link
            href="/"
            className="btn-404-primary"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.65rem',
              fontWeight: 500,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--noir)',
              background: 'var(--blanc-casse)',
              padding: '1rem 2.25rem',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'background 0.4s ease',
            }}
          >
            Accueil
          </Link>

          <Link
            href="/collection"
            className="btn-404-outline"
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.65rem',
              fontWeight: 500,
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              color: 'var(--blanc-casse)',
              border: '1px solid rgba(245,240,232,0.2)',
              padding: '1rem 2.25rem',
              textDecoration: 'none',
              display: 'inline-block',
              transition: 'border-color 0.4s ease, color 0.4s ease',
            }}
          >
            Collection
          </Link>
        </div>

        {/* Citation */}
        <p
          style={{
            fontFamily: 'var(--font-serif)',
            fontStyle: 'italic',
            fontSize: '0.85rem',
            color: 'rgba(245,240,232,0.18)',
            marginTop: '4rem',
            animation: 'fadeIn 1.5s 0.8s ease both',
          }}
        >
          &ldquo;Le style est un langage. Un fil invisible entre les corps, les
          âmes et le temps.&rdquo;
        </p>
      </div>

      {/* Hover via CSS — pas de onMouseEnter */}
      <style>{`
        .btn-404-primary:hover {
          background: var(--or) !important;
        }
        .btn-404-outline:hover {
          border-color: var(--or) !important;
          color: var(--or-clair) !important;
        }
      `}</style>
    </main>
  )
}
