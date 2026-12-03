import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import useLanguage from '../hooks/useLanguage'
import useSpotlight from '../hooks/useSpotlight'

const EDUCATION = [
  {
    id: 'daw',
    degree: {
      es: 'Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
      en: 'Higher Technician in Web Application Development (DAW)',
    },
    school: 'Prometeo by thePower',
    period: { es: '2026 - Actualidad', en: '2026 - Present' },
    status: { es: 'Cursando actualmente', en: 'Currently studying' },
    current: true,
    desc: {
      es: ' Segundo ciclo formativo de grado superior para profundizar en arquitecturas web, desarrollo frontend y backend, despliegue de aplicaciones y estándares modernos de la web.',
      en: 'Second official higher vocational degree focused on web architectures, frontend and backend development, application deployment, and modern web standards.',
    },
    tags: ['HTML5 & CSS3', 'JavaScript', 'PHP / Backend', 'Despliegue Web', 'Arquitectura Cliente-Servidor'],
  },
  {
    id: 'cyber',
    degree: {
      es: 'Máster en Ciberseguridad',
      en: "Master's in Cybersecurity",
    },
    school: 'Prometeo by thePower',
    period: { es: '2026 - Actualidad', en: '2026 - Present' },
    status: { es: 'Cursando actualmente', en: 'Currently studying' },
    current: true,
    desc: {
      es: 'Especialización enfocada en seguridad ofensiva y defensiva, auditoría de aplicaciones web, protección de APIs, hardening de sistemas Linux/redes y desarrollo seguro (DevSecOps).',
      en: 'Specialization focused on offensive and defensive security, web application auditing, API protection, Linux/network hardening, and secure development (DevSecOps).',
    },
    tags: ['Seguridad Web', 'Pentesting', 'Kali Linux', 'OWASP', 'Protección de APIs'],
  },
  {
    id: 'dam',
    degree: {
      es: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
      en: 'Higher Technician in Multiplatform Application Development (DAM)',
    },
    school: 'Prometeo by thePower',
    period: '2024 - 2026',
    badge: { es: 'Titulación oficial obtenida', en: 'Official degree obtained' },
    desc: {
      es: 'Formación oficial en programación orientada a objetos, acceso a datos relacionales, aplicaciones móviles multiplataforma, interfaces de escritorio, procesos y servicios, con prácticas en Mercanza.',
      en: 'Official degree in object-oriented programming, relational data access, cross-platform mobile apps, desktop interfaces, processes and services, including my internship at Mercanza.',
    },
    tags: ['Java', 'Kotlin', 'React Native', 'PostgreSQL', 'JDBC / ORM', '.NET'],
  },
  {
    id: 'fullstack',
    degree: {
      es: 'Máster en Desarrollo Web Full Stack',
      en: "Master's in Full Stack Web Development",
    },
    school: 'Prometeo by thePower',
    period: '2024 - 2026',
    badge: { es: 'Finalizado', en: 'Completed' },
    desc: {
      es: 'Programa intensivo práctico centrado en el ecosistema JavaScript/TypeScript de extremo a extremo: SPA con React, APIs REST con Node.js y Express, bases de datos SQL/NoSQL y autenticación JWT.',
      en: 'Hands-on intensive program focused on the end-to-end JavaScript/TypeScript ecosystem: SPAs with React, REST APIs with Node.js and Express, SQL/NoSQL databases, and JWT authentication.',
    },
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Vite'],
  },
]

function Education() {
  const onSpotlight = useSpotlight()
  const { t } = useLanguage()

  return (
    <section id="formacion" className="education">
      <SectionHeading
        index="04"
        title={t({ es: 'Formación', en: 'Education' })}
        subtitle={t({
          es: 'Titulaciones oficiales y especializaciones que respaldan mi perfil',
          en: 'Official degrees and specializations backing my profile',
        })}
      />

      <div className="education__grid">
        {EDUCATION.map((item, i) => (
          <Reveal
            as="article"
            key={item.id}
            delay={i * 90}
            onMouseMove={onSpotlight}
            className={`education-card${item.current ? ' education-card--current' : ''}`}
          >
            <div className="education-card__top">
              {item.current ? (
                <span className="education-card__status">
                  <span className="education-card__dot" aria-hidden="true" />
                  {t(item.status)}
                </span>
              ) : (
                <span className="education-card__badge">✓ {t(item.badge)}</span>
              )}
              <span className="education-card__period">{t(item.period)}</span>
            </div>

            <h3 className="education-card__degree">{t(item.degree)}</h3>
            <p className="education-card__school">{item.school}</p>
            <p className="education-card__desc">{t(item.desc).trim()}</p>

            <ul className="education-card__tags">
              {item.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

export default Education
