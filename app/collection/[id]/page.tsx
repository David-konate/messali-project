import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import {
  products,
  getProductById,
  getProductsByCollection,
  formatPrice,
} from '@/data/products'
import ProductGalleryClient from '@/components/product/ProductGallery'

/* ── Génération des routes statiques ───────────────────────────────────────── */
export async function generateStaticParams() {
  return products.map((p) => ({ id: p.id }))
}

/* ── Métadonnées dynamiques ─────────────────────────────────────────────────── */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>
}): Promise<Metadata> {
  const { id } = await params
  const product = getProductById(id)
  if (!product) return { title: 'Produit introuvable — MESSALI' }
  return {
    title: `${product.name} — ${product.subtitle} | MESSALI`,
    description: product.description,
    openGraph: {
      title: `${product.name} — MESSALI`,
      description: product.description,
      images: [{ url: product.images[0] }],
    },
  }
}

/* ── Page ───────────────────────────────────────────────────────────────────── */
export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const product = getProductById(id)
  if (!product) notFound()

  const related = getProductsByCollection(product.collection)
    .filter((p) => p.id !== product.id)
    .slice(0, 2)

  return (
    <main>
      {/* ══ FICHE PRODUIT ══════════════════════════════════════════════════════ */}
      <section
        className="section"
        style={{
          background: 'var(--blanc-casse)',
          paddingTop: 'calc(var(--section-pad) + 4rem)',
        }}
      >
        <div
          className="container product-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1.1fr 1fr',
            gap: 'clamp(3rem, 6vw, 6rem)',
            alignItems: 'start',
          }}
        >
          {/* ── Galerie (Client Component) ── */}
          <ProductGalleryClient
            images={product.images}
            alt={`${product.name} — ${product.subtitle}`}
          />

          {/* ── Infos produit ── */}
          <div style={{ position: 'sticky', top: '7rem' }}>
            {/* Fil d'ariane */}
            <nav
              aria-label="Fil d'ariane"
              style={{
                display: 'flex',
                gap: '0.5rem',
                alignItems: 'center',
                marginBottom: '1.5rem',
              }}
            >
              <Link
                href="/collection"
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  color: 'var(--gris)',
                  textDecoration: 'none',
                }}
              >
                Collection
              </Link>
              <span style={{ color: 'var(--gris-clair)', fontSize: '0.65rem' }}>
                ›
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '0.65rem',
                  letterSpacing: '0.15em',
                  color: 'var(--noir)',
                }}
              >
                {product.name}
              </span>
            </nav>

            {/* Tifinagh + nom */}
            <p
              className="tifinagh-ornament"
              style={{ marginBottom: '0.5rem', display: 'block' }}
            >
              {product.tifinagh} · {product.nameAr}
            </p>
            <h1
              style={{
                fontWeight: 300,
                fontSize: 'clamp(2rem, 4vw, 3rem)',
                lineHeight: 1.1,
              }}
            >
              {product.name}
            </h1>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '1.1rem',
                color: 'var(--gris)',
                marginTop: '0.4rem',
                marginBottom: '1.5rem',
              }}
            >
              {product.subtitle}
            </p>

            {/* Prix + badge */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.75rem',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-sans)',
                  fontSize: '1.2rem',
                  fontWeight: 400,
                  color: 'var(--noir)',
                }}
              >
                {formatPrice(product.price)}
              </span>
              {product.limited && (
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.6rem',
                    fontWeight: 500,
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: 'var(--or)',
                    border: '1px solid var(--or)',
                    padding: '0.3rem 0.75rem',
                  }}
                >
                  Série limitée
                </span>
              )}
            </div>

            <span className="divider" />

            {/* Description */}
            <p style={{ marginBottom: '1rem', marginTop: '0.25rem' }}>
              {product.description}
            </p>

            {/* Tailles */}
            <div style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
              <p className="label" style={{ marginBottom: '0.75rem' }}>
                Tailles disponibles
              </p>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {product.sizes.map((size) => (
                  <span
                    key={size}
                    className="size-option"
                    style={{
                      fontFamily: 'var(--font-sans)',
                      fontSize: '0.7rem',
                      fontWeight: 400,
                      letterSpacing: '0.1em',
                      border: '1px solid var(--gris-clair)',
                      padding: '0.5rem 0.875rem',
                      color: 'var(--noir)',
                      cursor: 'pointer',
                      transition:
                        'border-color 0.3s ease, background 0.3s ease',
                    }}
                  >
                    {size}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA Acheter */}
            <a
              href={product.stripeLink !== '****' ? product.stripeLink : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
              style={{
                width: '100%',
                justifyContent: 'center',
                display: 'flex',
                marginBottom: '1rem',
                pointerEvents: product.stripeLink === '****' ? 'none' : 'auto',
                opacity: product.stripeLink === '****' ? 0.5 : 1,
              }}
            >
              {product.stripeLink === '****'
                ? 'Bientôt disponible'
                : 'Acheter cette pièce'}
            </a>

            <Link
              href="/contact"
              style={{
                display: 'flex',
                justifyContent: 'center',
                fontFamily: 'var(--font-sans)',
                fontSize: '0.65rem',
                fontWeight: 300,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                color: 'var(--gris)',
                textDecoration: 'none',
                padding: '0.75rem',
                transition: 'color 0.3s ease',
              }}
              className="contact-cta"
            >
              Une question ? Nous contacter →
            </Link>

            {/* Histoire de la pièce */}
            <div
              style={{
                marginTop: '2rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--gris-clair)',
              }}
            >
              <p className="label" style={{ marginBottom: '0.75rem' }}>
                L&apos;histoire de la pièce
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '0.95rem',
                  color: 'var(--gris)',
                  lineHeight: 1.8,
                  borderLeft: '2px solid var(--or)',
                  paddingLeft: '1.25rem',
                }}
              >
                {product.story}
              </p>
            </div>

            {/* Catégorie */}
            <div
              style={{
                marginTop: '1.5rem',
                display: 'flex',
                gap: '0.5rem',
                flexWrap: 'wrap',
              }}
            >
              {[
                product.collection.toUpperCase(),
                product.category.charAt(0).toUpperCase() +
                  product.category.slice(1),
                'Série limitée',
              ].map((tag) => (
                <span
                  key={tag}
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.6rem',
                    fontWeight: 400,
                    letterSpacing: '0.15em',
                    textTransform: 'uppercase',
                    color: 'var(--gris)',
                    background: 'var(--ecru)',
                    padding: '0.3rem 0.75rem',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ PIÈCES DE LA MÊME COLLECTION ══════════════════════════════════════ */}
      {related.length > 0 && (
        <section className="section" style={{ background: 'var(--ecru)' }}>
          <div className="container">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                marginBottom: '2.5rem',
                paddingBottom: '1.25rem',
                borderBottom: '1px solid var(--gris-clair)',
              }}
            >
              <div>
                <span className="label">
                  Collection {product.collection.toUpperCase()}
                </span>
                <h2
                  style={{
                    marginTop: '0.4rem',
                    fontSize: 'clamp(1.4rem, 2.5vw, 2rem)',
                    fontWeight: 300,
                  }}
                >
                  Autres pièces
                </h2>
              </div>
              <Link href="/collection" className="btn btn-ghost">
                Voir tout →
              </Link>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${related.length}, 1fr)`,
                gap: '2px',
              }}
            >
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/collection/${p.id}`}
                  style={{ textDecoration: 'none' }}
                  className="related-card"
                >
                  <div
                    style={{
                      position: 'relative',
                      aspectRatio: '3/4',
                      background: 'var(--beige-clair)',
                      overflow: 'hidden',
                    }}
                    className="img-hover-zoom"
                  >
                    <div
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          p.collection === 'qadim'
                            ? 'linear-gradient(160deg, #d4cfc6 0%, #b8b0a4 100%)'
                            : 'linear-gradient(160deg, #c8c0b4 0%, #a89e94 100%)',
                      }}
                    />
                  </div>
                  <div style={{ padding: '1rem 0.25rem' }}>
                    <p
                      className="tifinagh-ornament"
                      style={{
                        fontSize: '0.6rem',
                        marginBottom: '0.2rem',
                        display: 'block',
                      }}
                    >
                      {p.tifinagh}
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontSize: '1rem',
                        fontWeight: 400,
                        color: 'var(--noir)',
                        marginBottom: '0.2rem',
                      }}
                    >
                      {p.name}
                    </p>
                    <p
                      style={{
                        fontFamily: 'var(--font-serif)',
                        fontStyle: 'italic',
                        fontSize: '0.8rem',
                        color: 'var(--gris)',
                      }}
                    >
                      {p.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <style>{`
        @media (max-width: 768px) {
          .product-grid { grid-template-columns: 1fr !important; }
        }
        .size-option:hover { border-color: var(--noir) !important; }
        .contact-cta:hover { color: var(--noir) !important; }
        .related-card:hover img { transform: scale(1.04); }
      `}</style>
    </main>
  )
}
