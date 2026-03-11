import Link from 'next/link'
import Image from 'next/image'
import { formatPrice, type Product } from '@/data/products'

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      href={`/collection/${product.id}`}
      style={{ textDecoration: 'none', display: 'block' }}
      className="product-card-link"
    >
      <article style={{ background: 'var(--ecru)', cursor: 'pointer' }}>
        {/* Image */}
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

        {/* Infos */}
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
