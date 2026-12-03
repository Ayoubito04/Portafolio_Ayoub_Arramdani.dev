import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import useLanguage from '../hooks/useLanguage'
import useSpotlight from '../hooks/useSpotlight'

const STATS = [
  { value: '2+', label: { es: 'Años formándome', en: 'Years of training' } },
  { value: '5', label: { es: 'Proyectos destacados', en: 'Featured projects' } },
  { value: '4', label: { es: 'Grados y másteres', en: "Degrees & master's" } },
]

const FACTS = [
  {
    term: { es: 'Titulado', en: 'Graduated' },
    desc: {
      es: 'DAM + Máster Desarrollo Web Full Stack (Prometeo)',
      en: 'DAM + Full Stack Web Master (Prometeo)',
    },
  },
  {
    term: { es: 'Cursando', en: 'Studying now' },
    desc: {
      es: 'DAW + Máster en Ciberseguridad en Prometeo',
      en: 'DAW + Cybersecurity Master at Prometeo',
    },
  },
  {
    term: { es: 'Ubicación', en: 'Location' },
    desc: { es: 'Cocentaina / Alcoy · Remoto o híbrido', en: 'Cocentaina / Alcoy · Remote or hybrid' },
  },
  {
    term: { es: 'Idiomas', en: 'Languages' },
    desc: { es: 'Español · Valenciano · Inglés', en: 'Spanish · Valencian · English' },
  },
]

const PARAGRAPHS = {
  es: (
    <>
      <p className="about__lead">
        Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM) y Máster en Desarrollo Web Full Stack.
        Actualmente amplío mi perfil cursando <strong>Desarrollo de Aplicaciones Web (DAW)</strong> y el{' '}
        <strong>Máster en Ciberseguridad</strong> en Prometeo (thePower).
      </p>
      <p>
        Cuento con experiencia profesional desarrollando en <strong>.NET, React y SQL Server</strong> en Mercanza, y
        he construido proyectos propios y en equipo como <strong>GoFight</strong>, <strong>Byte Store</strong> o el
        agente de IA <strong>Casa</strong>, cuidando la arquitectura, la seguridad y el despliegue.
      </p>
      <p>
        Stack principal: React · React Native · Node.js · Express · .NET · PostgreSQL · Prisma ORM · Java · Docker ·
        JWT. Busco incorporarme a una empresa donde aportar valor desde el primer día y seguir creciendo.
      </p>
    </>
  ),
  en: (
    <>
      <p className="about__lead">
        Multiplatform Application Development (DAM) graduate with a Master&apos;s in Full Stack Web Development. I am
        currently expanding my profile by studying <strong>Web Application Development (DAW)</strong> and a{' '}
        <strong>Master&apos;s in Cybersecurity</strong> at Prometeo (thePower).
      </p>
      <p>
        I have professional experience building with <strong>.NET, React and SQL Server</strong> at Mercanza, alongside
        solo and team projects like <strong>GoFight</strong>, <strong>Byte Store</strong> and the AI agent{' '}
        <strong>Casa</strong>, paying close attention to architecture, security and deployment.
      </p>
      <p>
        Main stack: React · React Native · Node.js · Express · .NET · PostgreSQL · Prisma ORM · Java · Docker · JWT.
        I&apos;m looking to join a company where I can bring value from day one and keep growing.
      </p>
    </>
  ),
}

function About() {
  const onSpotlight = useSpotlight()
  const { t } = useLanguage()

  return (
    <section id="sobre-mi" className="about">
      <SectionHeading
        index="01"
        title={t({ es: 'Sobre mí', en: 'About me' })}
        subtitle={t({ es: 'Quién hay detrás del código', en: "Who's behind the code" })}
      />

      <div className="about__grid">
        <Reveal as="div" className="about__text" delay={100}>
          {t(PARAGRAPHS)}

          <dl className="about__facts">
            {FACTS.map((fact) => (
              <div key={fact.term.es} className="about__fact">
                <dt>{t(fact.term)}</dt>
                <dd>{t(fact.desc)}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="about__stats">
          {STATS.map((stat, i) => (
            <Reveal
              as="div"
              key={stat.label.es}
              className="stat-card"
              delay={150 + i * 100}
              onMouseMove={onSpotlight}
            >
              <span className="stat-card__value">{stat.value}</span>
              <span className="stat-card__label">{t(stat.label)}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About
