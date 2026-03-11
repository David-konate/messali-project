'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'

const staticLinks = {
  marque: [
    { href: '/about', label: 'Notre histoire' },
    { href: '/contact', label: 'Contact' },
  ],
  legal: [
    { href: '/mentions-legales', label: 'Mentions légales' },
    { href: '/cgv', label: 'CGV' },
    { href: '/confidentialite', label: 'Confidentialité' },
  ],
}

export default function Footer() {
  const year = new Date().getFullYear()
  const router = useRouter()

  // Force un rechargement du filtre même si on est déjà sur la page
  function goToFilter(filter: string) {
    router.push(`/collection?filter=${filter}&t=${Date.now()}`)
  }

  return (
    <footer
      style={{
        background: 'var(--noir)',
        color: 'var(--blanc-casse)',
        paddingTop: 'clamp(3rem, 6vw, 6rem)',
        paddingBottom: '2rem',
        marginTop: 'auto',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-max)',
          margin: '0 auto',
          padding: '0 clamp(1.5rem, 5vw, 4rem)',
        }}
      >
        {/* ── Grille principale ── */}
        <div
          className="footer-grid"
          style={{
            display: 'grid',
            gap: '3rem',
            paddingBottom: '3rem',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Colonne marque */}
          <div>
            <p
              aria-hidden
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.6rem',
                letterSpacing: '0.4em',
                color: 'rgba(184,151,106,0.4)',
                marginBottom: '0.5rem',
              }}
            >
              ⵎⵙⵍⵉ
            </p>
            <Link
              href="/"
              className="footer-logo-link"
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                fontWeight: 300,
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color: 'var(--blanc-casse)',
                textDecoration: 'none',
                display: 'block',
                marginBottom: '0.5rem',
              }}
            >
              MESSALI
            </Link>
            <span
              style={{
                display: 'block',
                height: '1px',
                width: '2rem',
                background: 'var(--or)',
                marginBottom: '1.5rem',
              }}
            />
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '0.95rem',
                color: 'rgba(245,240,232,0.5)',
                lineHeight: 1.7,
                maxWidth: '22rem',
                marginBottom: '1.5rem',
              }}
            >
              L&apos;élégance d&apos;un style intemporel.
              <br />
              Maison de création, pièces en séries limitées.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <SocialLink href="https://instagram.com" label="Instagram">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle
                    cx="17.5"
                    cy="6.5"
                    r="0.5"
                    fill="currentColor"
                    stroke="none"
                  />
                </svg>
              </SocialLink>
              <SocialLink href="https://pinterest.com" label="Pinterest">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.25"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.22-5.17 1.22-5.17s-.31-.63-.31-1.56c0-1.46.85-2.55 1.9-2.55.9 0 1.33.67 1.33 1.48 0 .9-.58 2.26-.87 3.52-.25 1.05.52 1.9 1.54 1.9 1.85 0 3.09-2.38 3.09-5.19 0-2.14-1.44-3.64-3.49-3.64-2.38 0-3.77 1.79-3.77 3.63 0 .72.28 1.49.62 1.91.07.08.08.15.06.23-.06.27-.2.85-.23.97-.04.15-.13.19-.29.11-1.09-.51-1.77-2.1-1.77-3.38 0-2.74 1.99-5.26 5.74-5.26 3.01 0 5.35 2.15 5.35 5.01 0 2.99-1.88 5.39-4.49 5.39-.88 0-1.71-.46-1.99-1l-.54 2.03c-.2.75-.72 1.69-1.07 2.26.8.25 1.66.38 2.54.38 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
                </svg>
              </SocialLink>
            </div>
          </div>

          {/* Colonne Univers — boutons pour forcer le rechargement du filtre */}
          <div>
            <p
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.6rem',
                fontWeight: 500,
                letterSpacing: '0.25em',
                textTransform: 'uppercase',
                color: 'var(--or)',
                marginBottom: '1.25rem',
              }}
            >
              Univers
            </p>
            <ul
              style={{
                listStyle: 'none',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}
            >
              <li>
                <Link
                  href="/collection"
                  className="footer-nav-link"
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '0.75rem',
                    fontWeight: 300,
                    letterSpacing: '0.08em',
                    color: 'rgba(245,240,232,0.55)',
                    textDecoration: 'none',
                  }}
                >
                  Collection
                </Link>
              </li>
              <li>
                <button
                  onClick={() => goToFilter('QADIM')}
                  className="footer-nav-link footer-filter-btn"
                >
                  QADIM
                </button>
              </li>
              <li>
                <button
                  onClick={() => goToFilter('MIZAN')}
                  className="footer-nav-link footer-filter-btn"
                >
                  MIZAN
                </button>
              </li>
            </ul>
          </div>

          <FooterColumn title="La marque" links={staticLinks.marque} />
          <FooterColumn title="Informations" links={staticLinks.legal} />
        </div>

        {/* ── Barre du bas ── */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '1rem',
            paddingTop: '1.75rem',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.65rem',
              fontWeight: 300,
              letterSpacing: '0.15em',
              color: 'rgba(245,240,232,0.3)',
            }}
          >
            © {year} MESSALI. Tous droits réservés.
          </p>
          <p
            aria-hidden
            style={{
              fontFamily: 'var(--font-sans)',
              fontSize: '0.6rem',
              letterSpacing: '0.3em',
              color: 'rgba(184,151,106,0.2)',
            }}
          >
            ⵎⵙⵍⵉ ⴰⵎⵓⵔ ⵜⴰⵎⴰⵣⵉⵖⵜ
          </p>
          <p
            style={{
              fontFamily: 'var(--font-serif)',
              fontStyle: 'italic',
              fontSize: '0.75rem',
              color: 'rgba(245,240,232,0.2)',
            }}
          >
            Structure · Verticalité · Équilibre
          </p>
        </div>
      </div>

      <style>{`
        .footer-grid { grid-template-columns: 2fr 1fr 1fr 1fr; }
        @media (max-width: 900px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 520px)  { .footer-grid { grid-template-columns: 1fr !important; } }
        .footer-logo-link  { transition: opacity 0.3s ease; }
        .footer-logo-link:hover  { opacity: 0.7 !important; }
        .footer-nav-link   { transition: color 0.3s ease; }
        .footer-nav-link:hover   { color: var(--blanc-casse) !important; }
        .footer-filter-btn {
          background: none; border: none; padding: 0; cursor: pointer;
          font-family: var(--font-sans); font-size: 0.75rem; font-weight: 300;
          letter-spacing: 0.08em; color: rgba(245,240,232,0.55);
          text-align: left;
        }
        .footer-social-link { transition: border-color 0.3s ease, color 0.3s ease; }
        .footer-social-link:hover { border-color: var(--or) !important; color: var(--or-clair) !important; }
      `}</style>
    </footer>
  )
}

function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { href: string; label: string }[]
}) {
  return (
    <div>
      <p
        style={{
          fontFamily: 'var(--font-sans)',
          fontSize: '0.6rem',
          fontWeight: 500,
          letterSpacing: '0.25em',
          textTransform: 'uppercase',
          color: 'var(--or)',
          marginBottom: '1.25rem',
        }}
      >
        {title}
      </p>
      <ul
        style={{
          listStyle: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.75rem',
        }}
      >
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="footer-nav-link"
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.75rem',
                fontWeight: 300,
                letterSpacing: '0.08em',
                color: 'rgba(245,240,232,0.55)',
                textDecoration: 'none',
              }}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="footer-social-link"
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '2rem',
        height: '2rem',
        border: '1px solid rgba(255,255,255,0.12)',
        color: 'rgba(245,240,232,0.5)',
      }}
    >
      {children}
    </a>
  )
}
