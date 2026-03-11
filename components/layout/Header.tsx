'use client'

import { useState, useEffect, useTransition } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { href: '/collection', label: 'Collection' },
  { href: '/about', label: 'À propos' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const [, startTransition] = useTransition()

  /* Scroll detection */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock body when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  /* Close menu on route change */
  useEffect(() => {
    startTransition(() => {
      setMenuOpen(false)
    })
  }, [pathname, startTransition])

  const isHome = pathname === '/'

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          transition:
            'background 0.5s ease, border-color 0.5s ease, padding 0.4s ease',
          background:
            scrolled || !isHome ? 'rgba(245, 240, 232, 0.96)' : 'transparent',
          backdropFilter: scrolled || !isHome ? 'blur(12px)' : 'none',
          borderBottom:
            scrolled || !isHome
              ? '1px solid var(--gris-clair)'
              : '1px solid transparent',
          padding: scrolled ? '0.75rem 0' : '1.5rem 0',
        }}
      >
        <div
          style={{
            maxWidth: 'var(--content-max)',
            margin: '0 auto',
            padding: '0 clamp(1.5rem, 5vw, 4rem)',
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            gap: '1rem',
          }}
        >
          {/* ── Navigation gauche (desktop) ── */}
          <nav
            aria-label="Navigation principale"
            style={{
              display: 'flex',
              gap: '2.5rem',
              alignItems: 'center',
            }}
            className="desktop-nav"
          >
            {navLinks.slice(0, 2).map((link) => (
              <NavItem
                key={link.href}
                {...link}
                active={pathname === link.href}
                light={isHome && !scrolled}
              />
            ))}
          </nav>

          {/* ── Logo centré ── */}
          <Link
            href="/"
            aria-label="MESSALI — Accueil"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '2px',
              textDecoration: 'none',
            }}
          >
            {/* Ornement tifinagh au-dessus du logo */}
            <span
              style={{
                fontFamily: 'var(--font-sans)',
                fontSize: '0.55rem',
                letterSpacing: '0.35em',
                color:
                  isHome && !scrolled
                    ? 'rgba(200,184,154,0.7)'
                    : 'var(--beige)',
                transition: 'color 0.5s ease',
                userSelect: 'none',
              }}
              aria-hidden
            >
              ⵎⵙⵍⵉ
            </span>

            {/* Wordmark */}
            <span
              style={{
                fontFamily: 'var(--font-serif)',
                fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
                fontWeight: 300,
                letterSpacing: '0.35em',
                textTransform: 'uppercase',
                color:
                  isHome && !scrolled ? 'var(--blanc-casse)' : 'var(--noir)',
                transition: 'color 0.5s ease',
                lineHeight: 1,
              }}
            >
              MESSALI
            </span>

            {/* Ligne or sous le logo */}
            <span
              style={{
                display: 'block',
                height: '1px',
                width: '2rem',
                background: 'var(--or)',
                transition: 'width 0.4s ease',
              }}
            />
          </Link>

          {/* ── Navigation droite (desktop) + burger (mobile) ── */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-end',
              alignItems: 'center',
              gap: '2.5rem',
            }}
          >
            {/* Lien Contact (desktop) */}
            <div className="desktop-nav">
              <NavItem
                href="/contact"
                label="Contact"
                active={pathname === '/contact'}
                light={isHome && !scrolled}
              />
            </div>

            {/* Bouton panier (placeholder) */}
            {/* <button
              aria-label="Panier"
              className="desktop-nav"
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.25rem',
                color:
                  isHome && !scrolled ? 'var(--blanc-casse)' : 'var(--noir)',
                transition: 'color 0.5s ease, opacity 0.3s ease',
                display: 'flex',
                alignItems: 'center',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.5')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.25"
              >
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </button> */}

            {/* Burger mobile */}
            <button
              aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
              aria-expanded={menuOpen}
              className="mobile-burger"
              onClick={() => setMenuOpen((v) => !v)}
              style={{
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '0.25rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '5px',
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: 'block',
                    height: '1px',
                    background:
                      isHome && !scrolled
                        ? 'var(--blanc-casse)'
                        : 'var(--noir)',
                    transition: 'all 0.4s ease',
                    transformOrigin: 'center',
                    width: i === 1 ? (menuOpen ? '1.5rem' : '1rem') : '1.5rem',
                    transform: menuOpen
                      ? i === 0
                        ? 'translateY(6px) rotate(45deg)'
                        : i === 2
                          ? 'translateY(-6px) rotate(-45deg)'
                          : 'scaleX(0)'
                      : 'none',
                    opacity: menuOpen && i === 1 ? 0 : 1,
                  }}
                />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* ── Menu mobile overlay ── */}
      <div
        role="dialog"
        aria-label="Menu mobile"
        aria-modal="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 99,
          background: 'var(--noir)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '0.5rem',
          transition: 'opacity 0.4s ease, visibility 0.4s ease',
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? 'visible' : 'hidden',
        }}
      >
        {/* Ornement tifinagh décoratif */}
        <p
          aria-hidden
          style={{
            fontFamily: 'var(--font-sans)',
            fontSize: '0.7rem',
            letterSpacing: '0.4em',
            color: 'rgba(184,151,106,0.3)',
            marginBottom: '2rem',
          }}
        >
          ⵎⵙⵍⵉ ⴰⵎⵓⵔ ⵜⴰⵎⴰⵣⵉⵖⵜ
        </p>

        {navLinks.map((link, i) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(2rem, 8vw, 3.5rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              color:
                pathname === link.href
                  ? 'var(--or-clair)'
                  : 'var(--blanc-casse)',
              letterSpacing: '0.05em',
              textDecoration: 'none',
              transition: `opacity 0.4s ease ${i * 0.07}s, color 0.3s ease`,
              opacity: menuOpen ? 1 : 0,
              transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.color = 'var(--or-clair)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.color =
                pathname === link.href
                  ? 'var(--or-clair)'
                  : 'var(--blanc-casse)')
            }
          >
            {link.label}
          </Link>
        ))}

        {/* Slogan bas de menu */}
        <p
          style={{
            position: 'absolute',
            bottom: '2.5rem',
            fontFamily: 'var(--font-sans)',
            fontSize: '0.6rem',
            fontWeight: 300,
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color: 'var(--gris)',
          }}
        >
          L&apos;élégance d&apos;un style intemporel
        </p>
      </div>

      {/* ── CSS utilitaires responsive ── */}
      <style>{`
        .desktop-nav { display: flex; }
        .mobile-burger { display: none; }

        @media (max-width: 768px) {
          .desktop-nav  { display: none !important; }
          .mobile-burger { display: flex !important; }
        }
      `}</style>
    </>
  )
}

/* ── Sous-composant lien de nav ───────────────────────────────────────────── */
function NavItem({
  href,
  label,
  active,
  light,
}: {
  href: string
  label: string
  active: boolean
  light: boolean
}) {
  return (
    <Link
      href={href}
      style={{
        fontFamily: 'var(--font-sans)',
        fontSize: '0.65rem',
        fontWeight: 400,
        letterSpacing: '0.22em',
        textTransform: 'uppercase',
        color: light ? 'rgba(245,240,232,0.85)' : 'var(--noir)',
        textDecoration: 'none',
        position: 'relative',
        paddingBottom: '3px',
        transition: 'color 0.5s ease, opacity 0.3s ease',
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.6')}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
    >
      {label}
      {/* Underline active */}
      <span
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'var(--or)',
          transform: active ? 'scaleX(1)' : 'scaleX(0)',
          transformOrigin: 'left',
          transition: 'transform 0.4s ease',
        }}
      />
    </Link>
  )
}
