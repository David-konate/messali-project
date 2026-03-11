import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'À propos — MESSALI',
  description:
    "L'histoire de MESSALI, maison de création fondée par Meg en hommage à son père. Une vision de la mode comme expression d'identité et d'élégance intemporelle.",
}

export default function AboutPage() {
  return (
    <main>
      {/* ══ HERO ══════════════════════════════════════════════════════════════ */}
      <section
        style={{
          minHeight: '70svh',
          background: 'var(--noir)',
          display: 'flex',
          alignItems: 'flex-end',
          padding: 'clamp(2rem, 6vw, 6rem)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Image de fond fondatrice */}
        <div style={{ position: 'absolute', inset: 0 }}>
          <div
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 1,
              background:
                'linear-gradient(to top, var(--noir) 30%, rgba(13,13,13,0.5) 100%)',
            }}
          />
          {/* **** Remplacer par une photo de la fondatrice ou une image de la marque */}
          <Image
            src="/images/about-hero.jpg"
            alt="MESSALI — La fondatrice"
            fill
            priority
            style={{ objectFit: 'cover', objectPosition: 'center 30%' }}
          />
        </div>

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
              maxWidth: '700px',
            }}
          >
            Une histoire intime,
            <br />
            <em style={{ color: 'var(--or-clair)' }}>un nom en héritage.</em>
          </h1>
        </div>
      </section>

      {/* ══ L'HISTOIRE DE MEG ═════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--blanc-casse)' }}>
        <div
          className="container about-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(3rem, 6vw, 7rem)',
            alignItems: 'center',
          }}
        >
          {/* Image */}
          <div
            className="img-hover-zoom"
            style={{
              position: 'relative',
              aspectRatio: '4/5',
              background: 'var(--ecru)',
              overflow: 'hidden',
            }}
          >
            {/* **** Remplacer par un portrait de Meg / photo éditoriale */}
            <Image
              src="/images/about-meg.jpg"
              alt="Meg — Fondatrice de MESSALI"
              fill
              style={{ objectFit: 'cover' }}
            />
            {/* Légende photo */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                padding: '1.25rem 1.5rem',
                background:
                  'linear-gradient(to top, rgba(13,13,13,0.7), transparent)',
                zIndex: 1,
              }}
            >
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '0.85rem',
                  color: 'var(--blanc-casse)',
                  opacity: 0.8,
                }}
              >
                {/* **** Ajouter une légende si souhaitée, ex : "Meg, fondatrice — Paris, 2024" */}
                Meg, fondatrice — **** ville, **** année
              </p>
            </div>
          </div>

          {/* Texte */}
          <div>
            <span className="label" style={{ color: 'var(--gris)' }}>
              La fondatrice
            </span>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.5rem' }}>
              Meg &amp; l&apos;histoire
              <br />
              <em style={{ color: 'var(--or)' }}>de MESSALI</em>
            </h2>
            <span className="divider" />

            <p style={{ marginBottom: '1.25rem' }}>
              MESSALI est plus qu&apos;une marque : c&apos;est une histoire
              intime, née d&apos;une mémoire et d&apos;une sensibilité. Meg a
              choisi d&apos;honorer la mémoire de son père en donnant son nom à
              la marque.
            </p>
            <p style={{ marginBottom: '1.25rem' }}>
              {/* **** Ajouter le texte personnel de Meg sur son histoire, sa relation avec son père, ce que MESSALI représente pour elle */}
              ****
            </p>
            <p>
              À travers MESSALI, elle exprime une nostalgie du passé, une
              exigence de coupe et de tenue, et une volonté d&apos;ancrer
              l&apos;intemporel dans le présent.
            </p>

            <div style={{ marginTop: '2.5rem' }}>
              <p
                style={{
                  fontFamily: 'var(--font-serif)',
                  fontStyle: 'italic',
                  fontSize: '1.15rem',
                  color: 'var(--noir)',
                  lineHeight: 1.7,
                  borderLeft: '2px solid var(--or)',
                  paddingLeft: '1.5rem',
                }}
              >
                {/* **** Citation personnelle de Meg sur la création de la marque */}
                &ldquo; **** &rdquo;
                <br />
                <span
                  className="label"
                  style={{
                    fontStyle: 'normal',
                    marginTop: '0.75rem',
                    display: 'block',
                  }}
                >
                  — Meg, fondatrice
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ══ L'HÉRITAGE FAMILIAL ═══════════════════════════════════════════════ */}
      <section
        className="section"
        style={{
          background: 'var(--noir)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Motif géométrique */}
        <div
          aria-hidden
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%,-50%)',
            width: '500px',
            height: '500px',
            border: '1px solid rgba(184,151,106,0.07)',
            borderRadius: '50%',
            pointerEvents: 'none',
          }}
        />

        <div
          className="container"
          style={{ maxWidth: '720px', textAlign: 'center' }}
        >
          <p
            className="tifinagh-ornament"
            style={{
              color: 'var(--or)',
              opacity: 0.4,
              marginBottom: '2rem',
              display: 'block',
            }}
          >
            ⴰⵎⵓⵔ ⵏ ⵢⵉⵎⵎⴰ
          </p>
          <span className="label" style={{ color: 'var(--beige)' }}>
            L&apos;héritage
          </span>
          <h2
            style={{
              color: 'var(--blanc-casse)',
              marginTop: '0.75rem',
              marginBottom: '1.5rem',
            }}
          >
            Le nom du père,
            <br />
            <em style={{ color: 'var(--or-clair)' }}>
              l&apos;âme de la marque.
            </em>
          </h2>
          <span
            className="divider divider-center"
            style={{ background: 'var(--or)' }}
          />
          <p style={{ color: 'rgba(245,240,232,0.6)', marginBottom: '1.5rem' }}>
            {/* **** Texte sur l'héritage familial, la relation avec le père, ce que son nom représente */}
            ****
          </p>
          <p style={{ color: 'rgba(245,240,232,0.6)' }}>
            Chaque pièce est pensée comme une œuvre porteuse de sens — un fil
            invisible entre les corps, les âmes et le temps.
          </p>
        </div>
      </section>

      {/* ══ LA TOUCHE BERBÈRE ═════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--ecru)' }}>
        <div
          style={{
            maxWidth: 'var(--content-max)',
            margin: '0 auto',
            padding: '0 clamp(1.5rem, 5vw, 4rem)',
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 'clamp(3rem, 6vw, 7rem)',
            alignItems: 'center',
          }}
          className="about-grid"
        >
          <div>
            <span className="label">L&apos;identité culturelle</span>
            <h2 style={{ marginTop: '0.75rem', marginBottom: '1.5rem' }}>
              Une touche berbère,
              <br />
              <em style={{ color: 'var(--or)' }}>discrète et ancrée.</em>
            </h2>
            <span className="divider" />
            <p style={{ marginBottom: '1.25rem' }}>
              Le choix d&apos;inscrire MESSALI en tifinagh sur l&apos;étiquette
              n&apos;est pas anodin. Il ancre l&apos;identité de la marque dans
              son héritage culturel, de façon discrète, raffinée et
              contemporaine — sans tomber dans le folklorique.
            </p>
            <p style={{ marginBottom: '1.25rem' }}>
              {/* **** Ajouter le contexte culturel personnel de Meg — ses origines, son rapport à la culture berbère */}
              ****
            </p>
            <p>
              Artistique et affirmé, l&apos;univers MESSALI intègre cette
              dimension avec finesse : couleurs sobres, formes géométriques, un
              côté berbère subtil qui renforce l&apos;intemporalité.
            </p>
          </div>

          {/* Étiquette / logo visuel */}
          <div
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            <div
              className="img-hover-zoom"
              style={{
                position: 'relative',
                aspectRatio: '4/3',
                overflow: 'hidden',
                background: 'var(--beige-clair)',
              }}
            >
              {/* **** Remplacer par une photo de l'étiquette MESSALI */}
              <Image
                src="/images/about-etiquette.jpg"
                alt="Étiquette MESSALI avec inscription en tifinagh"
                fill
                style={{ objectFit: 'cover' }}
              />
            </div>
            <p
              style={{
                fontFamily: 'var(--font-serif)',
                fontStyle: 'italic',
                fontSize: '0.85rem',
                color: 'var(--gris)',
                textAlign: 'center',
              }}
            >
              L&apos;étiquette MESSALI — inscription en tifinagh, validée comme
              base officielle de l&apos;identité visuelle.
            </p>
          </div>
        </div>
      </section>

      {/* ══ VALEURS & VISION ══════════════════════════════════════════════════ */}
      <section className="section" style={{ background: 'var(--blanc-casse)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <span className="label">Notre vision</span>
            <h2 style={{ marginTop: '0.5rem' }}>
              La mode comme
              <br />
              <em style={{ color: 'var(--or)' }}>
                expression d&apos;identité.
              </em>
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '2rem',
            }}
          >
            {[
              {
                symbol: 'ⵎ',
                title: 'Mémoire',
                text: "Chaque création porte une histoire. MESSALI naît d'une mémoire familiale forte, transmise à travers chaque couture.",
              },
              {
                symbol: 'ⵙ',
                title: 'Savoir-faire',
                text: `Pièces produites en séries limitées, valorisant un savoir-faire artisanal local. **** Ajouter le nom des ateliers / lieu de fabrication si souhaité.`,
              },
              {
                symbol: 'ⵍ',
                title: 'Responsabilité',
                text: 'Une démarche consciente, sans sur-promesse. MESSALI avance avec soin, dans le respect de ce qui est fait et de ceux qui le font.',
              },
              {
                symbol: 'ⵉ',
                title: 'Intemporalité',
                text: 'Au-delà des saisons. Des pièces pensées pour traverser le temps — ni tendance, ni genre, juste une présence juste.',
              },
            ].map((val) => (
              <div
                key={val.title}
                style={{
                  padding: '2rem',
                  border: '1px solid var(--gris-clair)',
                  transition: 'border-color 0.4s ease',
                }}
                className="vision-card"
              >
                <span
                  style={{
                    fontFamily: 'var(--font-sans)',
                    fontSize: '1.2rem',
                    color: 'var(--or)',
                    display: 'block',
                    marginBottom: '1rem',
                    opacity: 0.7,
                  }}
                >
                  {val.symbol}
                </span>
                <h4
                  style={{
                    fontFamily: 'var(--font-serif)',
                    fontSize: '1.3rem',
                    fontWeight: 400,
                    marginBottom: '0.75rem',
                  }}
                >
                  {val.title}
                </h4>
                <p style={{ fontSize: '0.8rem', lineHeight: 1.85 }}>
                  {val.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <style>{`
          .vision-card:hover { border-color: var(--or) !important; }
          @media (max-width: 768px) {
            .about-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ══ COLLECTIONS ═══════════════════════════════════════════════════════ */}
      <section
        className="section"
        style={{ background: 'var(--bleu)', textAlign: 'center' }}
      >
        <div className="container" style={{ maxWidth: '600px' }}>
          <p
            className="tifinagh-ornament"
            style={{
              color: 'rgba(184,151,106,0.4)',
              marginBottom: '1.5rem',
              display: 'block',
            }}
          >
            ⵇⴷⵉⵎ · ⵎⵉⵣⴰⵏ
          </p>
          <span className="label" style={{ color: 'var(--beige)' }}>
            Les collections
          </span>
          <h2
            style={{
              color: 'var(--blanc-casse)',
              marginTop: '0.75rem',
              marginBottom: '1.5rem',
            }}
          >
            QADIM &amp; MIZAN —
            <br />
            <em style={{ color: 'var(--or-clair)' }}>
              deux pièces, une intention.
            </em>
          </h2>
          <p style={{ color: 'rgba(245,240,232,0.6)', marginBottom: '2.5rem' }}>
            L&apos;originel et l&apos;équilibre. Structure et verticalité. Deux
            silhouettes pensées pour exister sans s&apos;expliquer.
          </p>
          <Link href="/collection" className="btn btn-primary">
            Découvrir la collection
          </Link>
        </div>
      </section>
    </main>
  )
}
