import type { Metadata } from 'next'
import ContactForm from '@/components/form/contact-form'

export const metadata: Metadata = {
  title: 'Contact — MESSALI',
  description:
    'Contactez la maison MESSALI pour toute question sur les collections, commandes ou collaborations.',
}

export default function ContactPage() {
  return (
    <main>
      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section
        style={{
          minHeight: '45svh',
          background: 'var(--noir)',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 'clamp(2rem, 6vw, 6rem)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Motifs géométriques */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            width: '600px',
            height: '600px',
            border: '1px solid rgba(184,151,106,0.06)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '50%',
            left: '20%',
            transform: 'translate(-50%,-50%) rotate(30deg)',
            width: '300px',
            height: '300px',
            border: '1px solid rgba(184,151,106,0.04)',
            pointerEvents: 'none',
          }}
        />

        <div
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: 'var(--content-max)',
            margin: '0 auto',
            width: '100%',
          }}
        >
          <p
            className="tifinagh-ornament"
            style={{ marginBottom: '1.5rem', display: 'block' }}
          >
            ⵎⵙⵍⵉ
          </p>
          <h1
            className="animate-fade-up"
            style={{
              color: 'var(--blanc-casse)',
              fontWeight: 300,
              maxWidth: '600px',
            }}
          >
            Parlons
            <br />
            <em style={{ color: 'var(--or-clair)' }}>de votre projet.</em>
          </h1>
          <span
            className="divider"
            style={{ background: 'var(--or)', marginTop: '1.5rem' }}
          />
          <p
            className="animate-fade-up delay-2"
            style={{
              color: 'rgba(245,240,232,0.55)',
              maxWidth: '480px',
              marginTop: '0.5rem',
            }}
          >
            Questions sur les collections, commandes, collaborations ou prise de
            contact — nous vous répondons dans les meilleurs délais.
          </p>
        </div>
      </section>

      {/* ══ CONTENU PRINCIPAL ═════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--blanc-casse)' }}>
        <div
          className="container contact-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.6fr',
            gap: 'clamp(3rem, 6vw, 7rem)',
            alignItems: 'start',
          }}
        >
          {/* ── Colonne gauche : infos ── */}
          <div>
            <span className="label">Nous contacter</span>
            <h2
              style={{
                marginTop: '0.75rem',
                marginBottom: '2rem',
                fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
              }}
            >
              Une question,
              <br />
              <em style={{ color: 'var(--or)' }}>une envie ?</em>
            </h2>
            <span className="divider" />

            {/* Blocs info */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                marginTop: '0.5rem',
              }}
            >
              <InfoBloc
                symbol="✉"
                title="Email"
                content={
                  <>
                    {/* **** Remplacer par l'adresse email officielle MESSALI */}
                    <a
                      href="mailto:****@messali.fr"
                      style={{
                        color: 'var(--noir)',
                        textDecoration: 'none',
                        transition: 'color 0.3s ease',
                      }}
                      className="contact-link"
                    >
                      ****@messali.fr
                    </a>
                  </>
                }
              />

              <InfoBloc
                symbol="📍"
                title="Basé à"
                content={
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.85rem',
                      color: 'var(--gris)',
                      lineHeight: 1.7,
                    }}
                  >
                    {/* **** Remplacer par la ville / région */}
                    ****, France
                  </p>
                }
              />

              <InfoBloc
                symbol="⏱"
                title="Délai de réponse"
                content={
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.85rem',
                      color: 'var(--gris)',
                      lineHeight: 1.7,
                    }}
                  >
                    Sous 48h en jours ouvrés.
                  </p>
                }
              />

              <InfoBloc
                symbol="📦"
                title="Commandes & livraisons"
                content={
                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.85rem',
                      color: 'var(--gris)',
                      lineHeight: 1.7,
                    }}
                  >
                    {/* **** Ajouter les infos de livraison : délais, zones, frais */}
                    ****
                  </p>
                }
              />
            </div>

            {/* Réseaux sociaux */}
            <div
              style={{
                marginTop: '3rem',
                paddingTop: '2rem',
                borderTop: '1px solid var(--gris-clair)',
              }}
            >
              <p className="label" style={{ marginBottom: '1rem' }}>
                Suivre MESSALI
              </p>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <SocialBtn
                  href={
                    `https://instagram.com/` /* **** Ajouter le handle Instagram */
                  }
                  label="Instagram"
                >
                  {/* **** Handle Instagram */}
                  @****
                </SocialBtn>
                <SocialBtn
                  href={
                    `https://pinterest.com/` /* **** Ajouter l'URL Pinterest */
                  }
                  label="Pinterest"
                >
                  Pinterest
                </SocialBtn>
              </div>
            </div>
          </div>

          {/* ── Colonne droite : formulaire (Client Component) ── */}
          <div>
            <ContactForm />
          </div>
        </div>
      </section>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        .contact-link:hover { color: var(--or) !important; }
      `}</style>
    </main>
  )
}

/* ── Sous-composants serveur ──────────────────────────────────────────────── */
function InfoBloc({
  symbol,
  title,
  content,
}: {
  symbol: string
  title: string
  content: React.ReactNode
}) {
  return (
    <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'flex-start' }}>
      <span
        style={{
          fontSize: '1rem',
          width: '2.25rem',
          height: '2.25rem',
          border: '1px solid var(--gris-clair)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          color: 'var(--or)',
        }}
      >
        {symbol}
      </span>
      <div>
        <p className="label" style={{ marginBottom: '0.4rem' }}>
          {title}
        </p>
        {content}
      </div>
    </div>
  )
}

function SocialBtn({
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
      className="social-btn"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        fontFamily: 'var(--font-sans)',
        fontSize: '0.7rem',
        fontWeight: 400,
        letterSpacing: '0.15em',
        color: 'var(--gris)',
        border: '1px solid var(--gris-clair)',
        padding: '0.6rem 1rem',
        textDecoration: 'none',
        transition: 'border-color 0.3s ease, color 0.3s ease',
      }}
    >
      {children}
      <style>{`
        .social-btn:hover { border-color: var(--or) !important; color: var(--or) !important; }
      `}</style>
    </a>
  )
}
