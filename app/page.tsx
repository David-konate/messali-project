import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'

export const metadata: Metadata = {
  title: "MESSALI — L'élégance d'un style intemporel",
  description:
    'Maison de création fondée en hommage à un héritage familial. Collections QADIM & MIZAN — pièces structurées, séries limitées, savoir-faire artisanal.',
  openGraph: {
    title: 'MESSALI',
    description: "L'élégance d'un style intemporel",
    images: ['/og-image.jpg'],
  },
}

const collections = [
  {
    id: 'qadim',
    name: 'QADIM',
    subtitle: "L'originel",
    description:
      "De l'arabe « ancien ». Une silhouette ancrée, lignes structurées, présence silencieuse. La transmission dans chaque couture.",
    image: '/images/products/qadim-cover.jpg',
    href: '/collection/qadim',
    tifinagh: 'ⵇⴷⵉⵎ',
    gradient: 'linear-gradient(135deg, #1a2535 0%, #2d3748 100%)',
  },
  {
    id: 'mizan',
    name: 'MIZAN',
    subtitle: "L'équilibre",
    description:
      "De l'arabe « justesse ». Une robe droite, mixte et structurée. Ni tendance, ni genre — une présence verticale intemporelle.",
    image: '/images/products/mizan-cover.jpg',
    href: '/collection/mizan',
    tifinagh: 'ⵎⵉⵣⴰⵏ',
    gradient: 'linear-gradient(135deg, #2a2018 0%, #3d3020 100%)',
  },
]

const valeurs = [
  {
    title: 'Structure',
    symbol: '⵰',
    description:
      'Tenue, coupe, architecture du vêtement. Chaque pièce est pensée comme une silhouette ancrée.',
  },
  {
    title: 'Verticalité',
    symbol: '⵿',
    description:
      'Lignes, présence, posture. Une élévation naturelle dans chaque proportion.',
  },
  {
    title: 'Équilibre',
    symbol: 'ⴰ',
    description:
      "Sobriété, justesse, mesure. L'élégance naît de ce qui est retiré, pas ajouté.",
  },
  {
    title: 'Intemporalité',
    symbol: 'ⵜ',
    description:
      'Au-delà des saisons et des tendances. Des pièces pensées pour traverser le temps.',
  },
]

export default function HomePage() {
  return (
    <main className="grain">
      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section
        style={{
          position: 'relative',
          minHeight: '100svh',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          overflow: 'hidden',
          background: 'var(--noir)',
        }}
      >
        <div
          className="img-hover-zoom"
          style={{ position: 'relative', height: '100svh' }}
        >
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 1,
              background:
                'linear-gradient(to right, transparent 70%, var(--noir))',
            }}
          />
          <Image
            src="/images/hero-left.jpg"
            alt="MESSALI — Collection QADIM"
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center top' }}
          />
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: 'clamp(2rem, 6vw, 6rem)',
            zIndex: 2,
          }}
        >
          <p
            className="tifinagh-ornament animate-fade-in"
            style={{ marginBottom: '2rem' }}
          >
            ⵎⵙⵍⵉ
          </p>

          <h1
            className="animate-fade-up"
            style={{ color: 'var(--blanc-casse)', fontWeight: 300 }}
          >
            L&apos;élégance
            <br />
            <em style={{ color: 'var(--or-clair)' }}>d&apos;un style</em>
            <br />
            intemporel
          </h1>

          <span
            className="divider animate-fade-up delay-2"
            style={{ background: 'var(--or)' }}
          />

          <p
            className="animate-fade-up delay-2"
            style={{ color: 'var(--gris-clair)', maxWidth: '28rem' }}
          >
            Maison de création née d&apos;une mémoire intime. Pièces
            structurées, séries limitées, savoir-faire artisanal.
          </p>

          <div
            className="animate-fade-up delay-3"
            style={{
              marginTop: '2.5rem',
              display: 'flex',
              gap: '1.25rem',
              flexWrap: 'wrap',
            }}
          >
            <Link href="/collection" className="btn btn-primary">
              Découvrir la collection
            </Link>
            <Link
              href="/about"
              className="btn btn-ghost"
              style={{
                color: 'var(--gris-clair)',
                borderBottomColor: 'transparent',
              }}
            >
              Notre histoire →
            </Link>
          </div>

          <div
            className="animate-fade-in delay-5"
            style={{
              position: 'absolute',
              bottom: '2.5rem',
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
            }}
          >
            <span className="label" style={{ color: 'var(--gris)' }}>
              Scroll
            </span>
            <div
              style={{
                width: '1px',
                height: '3rem',
                background:
                  'linear-gradient(to bottom, var(--gris), transparent)',
                animation: 'fadeIn 2s ease infinite alternate',
              }}
            />
          </div>
        </div>
      </section>

      {/* ══ STATEMENT ═════════════════════════════════════════════════════════ */}
      <section
        className="section"
        style={{
          background: 'var(--blanc-casse)',
          textAlign: 'center',
          borderBottom: '1px solid var(--ecru)',
        }}
      >
        <div className="container" style={{ maxWidth: '680px' }}>
          <p
            className="tifinagh-ornament"
            style={{ marginBottom: '1.5rem', display: 'block' }}
          >
            ⴰⵎⵓⵔ
          </p>
          <h2 style={{ fontStyle: 'italic', fontWeight: 300 }}>
            Le vêtement comme architecture à porter.
          </h2>
          <span className="divider divider-center" />
          <p
            style={{ fontSize: '0.9rem', lineHeight: 2, color: 'var(--gris)' }}
          >
            MESSALI naît d&apos;une histoire intime, fondée en hommage à un
            héritage familial fort. Chaque création est pensée comme une pièce
            exclusive, porteuse de sens — non comme un simple vêtement.
          </p>
        </div>
      </section>

      {/* ══ COLLECTIONS ═══════════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--ecru)' }}>
        <div className="container">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '3rem',
              borderBottom: '1px solid var(--gris-clair)',
              paddingBottom: '1.5rem',
            }}
          >
            <div>
              <span className="label">Collections</span>
              <h2 style={{ marginTop: '0.5rem' }}>Pièces signatures</h2>
            </div>
            <Link href="/collection" className="btn btn-ghost">
              Voir tout →
            </Link>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '2px',
            }}
          >
            {collections.map((col) => (
              <Link
                key={col.id}
                href={col.href}
                style={{ textDecoration: 'none', display: 'block' }}
              >
                <article
                  className="img-hover-zoom"
                  style={{
                    position: 'relative',
                    aspectRatio: '3/4',
                    background: 'var(--noir)',
                    overflow: 'hidden',
                    cursor: 'pointer',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: col.gradient,
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      zIndex: 1,
                      background:
                        'linear-gradient(to top, rgba(13,13,13,0.85) 0%, transparent 55%)',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '2rem',
                      zIndex: 2,
                    }}
                  >
                    <p
                      className="tifinagh-ornament"
                      style={{ marginBottom: '0.75rem', display: 'block' }}
                    >
                      {col.tifinagh}
                    </p>
                    <h3
                      style={{
                        color: 'var(--blanc-casse)',
                        marginBottom: '0.25rem',
                      }}
                    >
                      {col.name}
                    </h3>
                    <span
                      className="label"
                      style={{
                        color: 'var(--or-clair)',
                        display: 'block',
                        marginBottom: '0.75rem',
                      }}
                    >
                      {col.subtitle}
                    </span>
                    <p
                      style={{
                        color: 'var(--gris-clair)',
                        fontSize: '0.8rem',
                        lineHeight: 1.7,
                        opacity: 0.85,
                      }}
                    >
                      {col.description}
                    </p>
                    <div
                      style={{
                        marginTop: '1.5rem',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                      }}
                    >
                      <span
                        style={{
                          fontFamily: 'var(--font-sans)',
                          fontSize: '0.65rem',
                          fontWeight: 500,
                          letterSpacing: '0.2em',
                          textTransform: 'uppercase',
                          color: 'var(--or-clair)',
                        }}
                      >
                        Explorer
                      </span>
                      <div
                        style={{
                          height: '1px',
                          width: '2rem',
                          background: 'var(--or)',
                        }}
                      />
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ══ MANIFESTE ═════════════════════════════════════════════════════════ */}
      <section
        className="section"
        style={{
          background: 'var(--noir)',
          color: 'var(--blanc-casse)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '600px',
            height: '600px',
            border: '1px solid rgba(184,151,106,0.08)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%) rotate(45deg)',
            width: '400px',
            height: '400px',
            border: '1px solid rgba(184,151,106,0.06)',
            pointerEvents: 'none',
          }}
        />

        <div
          className="container"
          style={{ maxWidth: '720px', position: 'relative', zIndex: 1 }}
        >
          <p
            className="tifinagh-ornament"
            style={{
              color: 'var(--or)',
              opacity: 0.5,
              marginBottom: '2rem',
              display: 'block',
            }}
          >
            ⵎⵙⵍⵉ ⴰⵎⵓⵔ ⵜⴰⵎⴰⵣⵉⵖⵜ
          </p>
          <blockquote
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              fontWeight: 300,
              fontStyle: 'italic',
              lineHeight: 1.5,
              color: 'var(--blanc-casse)',
              border: 'none',
              padding: 0,
            }}
          >
            &ldquo;Il existe des vêtements qui portent plus que des formes.
            <br />
            Ils murmurent ce qui ne se dit pas.&rdquo;
          </blockquote>
          <span
            className="divider divider-center"
            style={{ background: 'var(--or)', marginTop: '2rem' }}
          />
          <p
            className="label"
            style={{ color: 'var(--or-clair)', letterSpacing: '0.3em' }}
          >
            — MESSALI, notes d&apos;intention
          </p>
        </div>
      </section>

      {/* ══ VALEURS ═══════════════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--blanc-casse)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="label">L&apos;ADN</span>
            <h2 style={{ marginTop: '0.5rem' }}>Une grammaire fondatrice</h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: '1px',
              background: 'var(--gris-clair)',
              border: '1px solid var(--gris-clair)',
            }}
          >
            {valeurs.map((val) => (
              <div key={val.title} className="valeur-card">
                <span className="valeur-symbol tifinagh-ornament">
                  {val.symbol}
                </span>
                <h4 className="valeur-title">{val.title}</h4>
                <p className="valeur-desc">{val.description}</p>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .valeur-card {
            background: var(--blanc-casse);
            padding: 2.5rem 2rem;
            transition: background 0.4s ease;
          }
          .valeur-card:hover { background: var(--noir); }

          .valeur-symbol {
            font-size: 1.5rem;
            display: block;
            margin-bottom: 1.25rem;
            color: var(--beige);
            transition: color 0.4s ease;
          }
          .valeur-card:hover .valeur-symbol { color: var(--or); }

          .valeur-title {
            font-family: var(--font-serif);
            font-size: 1.4rem;
            font-weight: 400;
            margin-bottom: 0.75rem;
            color: var(--noir);
            transition: color 0.4s ease;
          }
          .valeur-card:hover .valeur-title { color: var(--blanc-casse); }

          .valeur-desc {
            font-size: 0.8rem;
            line-height: 1.8;
            color: var(--gris);
            transition: color 0.4s ease;
          }
          .valeur-card:hover .valeur-desc { color: var(--gris-clair); }
        `}</style>
      </section>

      {/* ══ CTA FINAL ═════════════════════════════════════════════════════════ */}
      <section
        className="section"
        style={{ background: 'var(--bleu)', textAlign: 'center' }}
      >
        <div className="container" style={{ maxWidth: '600px' }}>
          <span className="label" style={{ color: 'var(--beige)' }}>
            Séries limitées
          </span>
          <h2
            style={{
              color: 'var(--blanc-casse)',
              marginTop: '0.75rem',
              marginBottom: '1.5rem',
            }}
          >
            Chaque pièce est unique.
            <br />
            <em style={{ color: 'var(--or-clair)' }}>Choisissez la vôtre.</em>
          </h2>
          <p style={{ color: 'var(--gris-clair)', marginBottom: '2.5rem' }}>
            QADIM & MIZAN — disponibles en quantités limitées.
            <br />
            Femme, homme, enfant.
          </p>
          <Link href="/collection" className="btn btn-primary">
            Voir la collection
          </Link>
        </div>
      </section>
    </main>
  )
}
