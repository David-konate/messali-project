import type { Metadata } from 'next'
import Link from 'next/link'
import { products } from '@/data/products'
import { Suspense } from 'react'
import CollectionFilters from './collection-filters'

export const metadata: Metadata = {
  title: 'Collection — MESSALI',
  description:
    'Découvrez les collections QADIM & MIZAN — pièces structurées, séries limitées, pour femme, homme et enfant.',
}

export default function CollectionPage() {
  return (
    <main>
      {/* ══ HERO + FILTRES ════════════════════════════════════════════════════ */}
      <section
        style={{
          paddingTop: 'calc(var(--section-pad) + 5rem)',
          paddingBottom: '0',
          paddingLeft: 'clamp(1.5rem, 5vw, 4rem)',
          paddingRight: 'clamp(1.5rem, 5vw, 4rem)',
          background: 'var(--blanc-casse)',
          borderBottom: '1px solid var(--gris-clair)',
          maxWidth: 'var(--content-max)',
          margin: '0 auto',
        }}
      >
        {/* Titre */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '2rem',
          }}
        >
          <div>
            <p
              className="tifinagh-ornament"
              style={{ marginBottom: '0.75rem', display: 'block' }}
            >
              ⵇⴷⵉⵎ · ⵎⵉⵣⴰⵏ
            </p>
            <h1 style={{ fontWeight: 300, lineHeight: 1.1 }}>
              La collection
              <br />
              <em style={{ color: 'var(--or)' }}>MESSALI</em>
            </h1>
          </div>
          <div style={{ textAlign: 'right' }}>
            <p className="label" style={{ marginBottom: '0.25rem' }}>
              {products.length} pièces
            </p>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '0.95rem',
                color: 'var(--gris)',
              }}
            >
              Séries limitées · Savoir-faire artisanal
            </p>
          </div>
        </div>

        {/* Filtres + grille → Client Component */}
        <Suspense fallback={null}>
          <CollectionFilters products={products} />
        </Suspense>

        {/* Padding bas */}
        <div style={{ paddingBottom: 'var(--section-pad)' }} />
      </section>

      {/* ══ INTRO COLLECTIONS ═════════════════════════════════════════════════ */}
      <section
        style={{
          background: 'var(--ecru)',
          padding: '2.5rem clamp(1.5rem, 5vw, 4rem)',
          borderBottom: '1px solid var(--gris-clair)',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--content-max)',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '2px',
          }}
          className="collections-intro-grid"
        >
          {(['qadim', 'mizan'] as const).map((col) => (
            <div
              key={col}
              style={{
                padding: '2rem',
                background: 'var(--blanc-casse)',
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'flex-start',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.2rem',
                  color: 'var(--or)',
                  opacity: 0.6,
                  flexShrink: 0,
                  marginTop: '0.2rem',
                }}
              >
                {col === 'qadim' ? 'ⵇⴷⵉⵎ' : 'ⵎⵉⵣⴰⵏ'}
              </span>
              <div>
                <h3
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontWeight: 400,
                    fontSize: '1.3rem',
                    marginBottom: '0.4rem',
                  }}
                >
                  {col === 'qadim' ? 'QADIM' : 'MIZAN'}
                  <span
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.65rem',
                      fontWeight: 300,
                      letterSpacing: '0.15em',
                      color: 'var(--gris)',
                      marginLeft: '0.75rem',
                    }}
                  >
                    {col === 'qadim' ? "L'originel" : "L'équilibre"}
                  </span>
                </h3>
                <p
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--gris)',
                    lineHeight: 1.7,
                    maxWidth: '36rem',
                  }}
                >
                  {col === 'qadim'
                    ? "De l'arabe « ancien ». Ensemble structuré — silhouette ancrée, lignes affirmées, présence silencieuse. Décliné pour femme, homme et enfant."
                    : "De l'arabe « justesse ». Robe droite, mixte et structurée. Ni tendance, ni genre — une présence verticale intemporelle. Pour toute la famille."}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ══ CTA BAS DE PAGE ═══════════════════════════════════════════════════ */}
      <section
        className="section"
        style={{ background: 'var(--noir)', textAlign: 'center' }}
      >
        <div className="container" style={{ maxWidth: '560px' }}>
          <p
            className="tifinagh-ornament"
            style={{
              color: 'rgba(184,151,106,0.35)',
              marginBottom: '1.5rem',
              display: 'block',
            }}
          >
            ⵎⵙⵍⵉ ⴰⵎⵓⵔ
          </p>
          <h2
            style={{
              color: 'var(--blanc-casse)',
              fontWeight: 300,
              marginBottom: '1.25rem',
            }}
          >
            Une question sur
            <br />
            <em style={{ color: 'var(--or-clair)' }}>une pièce ?</em>
          </h2>
          <p
            style={{
              color: 'rgba(245,240,232,0.5)',
              marginBottom: '2.5rem',
              fontSize: '0.85rem',
            }}
          >
            Guides des tailles, disponibilités, délais de livraison — notre
            équipe vous répond sous 48h.
          </p>
          <Link
            href="/contact"
            className="btn btn-outline"
            style={{
              color: 'var(--blanc-casse)',
              borderColor: 'rgba(245,240,232,0.3)',
            }}
          >
            Nous contacter
          </Link>
        </div>
      </section>

      <style>{`
        @media (max-width: 640px) {
          .collections-intro-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </main>
  )
}
