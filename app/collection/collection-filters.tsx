'use client'

import { useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { formatPrice, type Product } from '@/data/products'

type Filter = 'Tout' | 'QADIM' | 'MIZAN' | 'Femme' | 'Homme' | 'Enfant'
const filters: Filter[] = ['Tout', 'QADIM', 'MIZAN', 'Femme', 'Homme', 'Enfant']

export default function CollectionFilters({
  products,
}: {
  products: Product[]
}) {
  const searchParams = useSearchParams()
  const paramFilter = searchParams.get('filter') as Filter | null

  // Source de vérité unique : l'URL
  // Quand l'URL change (footer), useSearchParams re-rend le composant
  // → active est recalculé directement depuis l'URL, sans état parasite
  const active: Filter =
    paramFilter && filters.includes(paramFilter) ? paramFilter : 'Tout'

  // État local uniquement pour les clics sur les boutons de la page
  // On le stocke séparément et on le prioritise sur l'URL
  const [pageFilter, setPageFilter] = useState<Filter | null>(null)
  const [lastUrlFilter, setLastUrlFilter] = useState<Filter>(active)

  // Détecte un vrai changement d'URL (venant du footer)
  // et réinitialise le filtre local
  if (active !== lastUrlFilter) {
    setLastUrlFilter(active)
    setPageFilter(null)
  }

  const currentFilter: Filter = pageFilter ?? active

  const filtered = products.filter((p) => {
    if (currentFilter === 'Tout') return true
    if (currentFilter === 'QADIM') return p.collection === 'qadim'
    if (currentFilter === 'MIZAN') return p.collection === 'mizan'
    if (currentFilter === 'Femme') return p.category === 'femme'
    if (currentFilter === 'Homme') return p.category === 'homme'
    if (currentFilter === 'Enfant') return p.category === 'enfant'
    return true
  })

  const qadimItems = filtered.filter((p) => p.collection === 'qadim')
  const mizanItems = filtered.filter((p) => p.collection === 'mizan')

  return (
    <>
      {/* ── Filtres ── */}
      <div
        style={{
          display: 'flex',
          gap: '0.5rem',
          flexWrap: 'wrap',
          marginTop: '2.5rem',
          alignItems: 'center',
        }}
      >
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setPageFilter(f)}
            aria-pressed={currentFilter === f}
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.65rem',
              fontWeight: currentFilter === f ? 500 : 300,
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              padding: '0.5rem 1.25rem',
              border: '1px solid',
              borderColor:
                currentFilter === f ? 'var(--noir)' : 'var(--gris-clair)',
              background: currentFilter === f ? 'var(--noir)' : 'transparent',
              color: currentFilter === f ? 'var(--blanc-casse)' : 'var(--gris)',
              cursor: 'pointer',
              transition: 'all 0.25s ease',
            }}
          >
            {f}
          </button>
        ))}

        {/* Compteur */}
        <span
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.65rem',
            fontWeight: 300,
            letterSpacing: '0.12em',
            color: 'var(--gris)',
            marginLeft: '0.5rem',
          }}
        >
          {filtered.length} pièce{filtered.length > 1 ? 's' : ''}
        </span>
      </div>

      {/* ── Grille filtrée ── */}
      <div style={{ marginTop: 'var(--section-pad)' }}>
        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem 0' }}>
            <p
              className="tifinagh-ornament"
              style={{ display: 'block', marginBottom: '1rem' }}
            >
              ⵰
            </p>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.1rem',
                color: 'var(--gris)',
              }}
            >
              Aucune pièce dans cette sélection.
            </p>
          </div>
        )}

        {qadimItems.length > 0 && (
          <CollectionGroup
            title="QADIM"
            tifinagh="ⵇⴷⵉⵎ"
            nameAr="قديم"
            subtitle="L'originel"
            items={qadimItems}
          />
        )}

        {qadimItems.length > 0 && mizanItems.length > 0 && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              margin: '4rem 0',
            }}
          >
            <div
              style={{
                flex: 1,
                height: '1px',
                background: 'var(--gris-clair)',
              }}
            />
            <span className="tifinagh-ornament" style={{ fontSize: '1rem' }}>
              ⵰
            </span>
            <div
              style={{
                flex: 1,
                height: '1px',
                background: 'var(--gris-clair)',
              }}
            />
          </div>
        )}

        {mizanItems.length > 0 && (
          <CollectionGroup
            title="MIZAN"
            tifinagh="ⵎⵉⵣⴰⵏ"
            nameAr="ميزان"
            subtitle="L'équilibre"
            items={mizanItems}
          />
        )}
      </div>
    </>
  )
}

/* ── Groupe collection ────────────────────────────────────────────────────── */
function CollectionGroup({
  title,
  tifinagh,
  nameAr,
  subtitle,
  items,
}: {
  title: string
  tifinagh: string
  nameAr: string
  subtitle: string
  items: Product[]
}) {
  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
          marginBottom: '2.5rem',
          paddingBottom: '1.25rem',
          borderBottom: '1px solid var(--gris-clair)',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '1rem' }}>
          <div>
            <p
              className="tifinagh-ornament"
              style={{ marginBottom: '0.25rem', display: 'block' }}
            >
              {tifinagh}
            </p>
            <h2
              style={{
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                fontWeight: 300,
              }}
            >
              {title}
            </h2>
          </div>
          <div style={{ marginBottom: '0.3rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '0.95rem',
                color: 'var(--gris)',
              }}
            >
              {subtitle}
            </span>
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.7rem',
                color: 'var(--beige)',
                marginLeft: '0.75rem',
                letterSpacing: '0.1em',
              }}
            >
              {nameAr}
            </span>
          </div>
        </div>
        <span className="label" style={{ color: 'var(--gris)' }}>
          {items.length} pièce{items.length > 1 ? 's' : ''}
        </span>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '2px',
        }}
      >
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  )
}

/* ── Carte produit ────────────────────────────────────────────────────────── */
function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/collection/${product.id}`}
      style={{ textDecoration: 'none', display: 'block' }}
      className="product-card-link"
    >
      <article style={{ background: 'var(--ecru)', cursor: 'pointer' }}>
        <div
          className="img-hover-zoom"
          style={{
            position: 'relative',
            aspectRatio: '3/4',
            overflow: 'hidden',
            background: 'var(--beige-clair)',
          }}
        >
          {product.limited && (
            <div
              style={{
                position: 'absolute',
                top: '1rem',
                left: '1rem',
                zIndex: 2,
                background: 'var(--noir)',
                color: 'var(--blanc-casse)',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.55rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                padding: '0.35rem 0.7rem',
              }}
            >
              Série limitée
            </div>
          )}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                product.collection === 'qadim'
                  ? 'linear-gradient(160deg, #d4cfc6 0%, #b8b0a4 100%)'
                  : 'linear-gradient(160deg, #c8c0b4 0%, #a89e94 100%)',
            }}
          />
          <Image
            src={product.images[0]}
            alt={`${product.name} — ${product.subtitle}`}
            fill
            style={{ objectFit: 'cover' }}
          />
        </div>

        <div style={{ padding: '1.25rem 1.25rem 1.5rem' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              marginBottom: '0.5rem',
            }}
          >
            <div>
              <p
                className="tifinagh-ornament"
                style={{
                  fontSize: '0.65rem',
                  marginBottom: '0.2rem',
                  display: 'block',
                }}
              >
                {product.tifinagh}
              </p>
              <h3
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontSize: '1.2rem',
                  fontWeight: 400,
                  color: 'var(--noir)',
                  lineHeight: 1.2,
                }}
              >
                {product.name}
              </h3>
            </div>
            <span
              className="label"
              style={{
                color: 'var(--or)',
                textAlign: 'right',
                flexShrink: 0,
                marginLeft: '0.5rem',
              }}
            >
              {product.category === 'femme'
                ? 'Femme'
                : product.category === 'homme'
                  ? 'Homme'
                  : product.category === 'enfant'
                    ? 'Enfant'
                    : 'Mixte'}
            </span>
          </div>

          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '0.85rem',
              color: 'var(--gris)',
              marginBottom: '1rem',
            }}
          >
            {product.subtitle}
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '1rem',
              borderTop: '1px solid var(--gris-clair)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.85rem',
                fontWeight: 400,
                color: 'var(--noir)',
              }}
            >
              {formatPrice(product.price)}
            </span>
            <span
              className="product-card-cta"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.6rem',
                fontWeight: 500,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--gris)',
              }}
            >
              Voir →
            </span>
          </div>
        </div>
      </article>

      <style>{`
        .product-card-link:hover article { background: var(--blanc-casse); }
        .product-card-link:hover .product-card-cta { color: var(--noir) !important; }
      `}</style>
    </Link>
  )
}
