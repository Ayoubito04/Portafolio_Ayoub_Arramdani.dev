import bytestoreCover from '../assets/bytestore-cover.png'
import gofightCover from '../assets/gofight-cover.png'
import jin1stepLogo from '../assets/Logo J1S.png'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'
import TechIcon from './TechIcon'
import useLanguage from '../hooks/useLanguage'
import useSpotlight from '../hooks/useSpotlight'

/**
 * Los 2 proyectos principales (con capturas reales de interfaz web y móvil) se
 * presentan arriba a doble columna; el resto va debajo en una rejilla limpia de
 * tarjetas editoriales sin huecos vacíos ni iconos gigantes.
 */
const FEATURED_PROJECTS = [
  {
    id: 'bytestore',
    title: 'Byte Store',
    kind: { es: 'Web Full Stack', en: 'Full Stack Web' },
    year: '2026',
    badge: { es: 'Proyecto final de máster', en: "Master's final project" },
    shot: 'browser',
    tint: 'rgba(109, 92, 255, 0.45)',
    desc: {
      es: 'Proyecto final del Máster en Desarrollo Web Full Stack: plataforma de videojuegos con catálogo interactivo, biblioteca personal por usuario, reseñas y autenticación JWT.',
      en: "Final project of the Full Stack Web Development Master's: a video game platform with an interactive catalog, personal library, user reviews and JWT authentication.",
    },
    features: {
      es: [
        'Catálogo con búsqueda, filtrado y biblioteca personal',
        'Sistema de reseñas de usuarios',
        'Autenticación con JWT y rutas protegidas por rol',
      ],
      en: [
        'Catalog with search, filtering and personal library',
        'User review system',
        'JWT authentication and role-protected routes',
      ],
    },
    tags: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Vercel'],
    cover: bytestoreCover,
    links: [
      {
        label: { es: 'Ver demo', en: 'View demo' },
        url: 'https://byte-store-frontend-git-master-ayoubs-projects-8755d914.vercel.app/',
      },
      { label: { es: 'Repo frontend', en: 'Frontend repo' }, url: 'https://github.com/Ayoubito04/ByteStore-Frontend' },
      { label: { es: 'Repo backend', en: 'Backend repo' }, url: 'https://github.com/Ayoubito04/ByteStore-Backend' },
    ],
  },
  {
    id: 'gofight',
    title: 'GoFight',
    kind: { es: 'App móvil · Proyecto grupal', en: 'Mobile app · Team project' },
    year: '2026',
    badge: { es: 'TFG · Trabajo final de grado DAM', en: 'Final degree project · DAM' },
    shot: 'phone',
    tint: 'rgba(225, 29, 47, 0.48)',
    desc: {
      es: 'App móvil de entrenamiento para boxeo y deportes de contacto: rutinas guiadas, gamificación con rachas y puntos, ranking de usuarios y panel de administración.',
      en: 'Fitness mobile app for boxing and contact sports: guided routines, gamification with streaks and points, user rankings and an admin panel.',
    },
    features: {
      es: [
        'Rachas y puntos estilo Duolingo con ranking global',
        'Inicio de sesión con Google OAuth y panel de administración',
        'API REST con +20 endpoints protegidos (PostgreSQL y Prisma)',
        'Backend en Render, BD en Supabase y APK distribuida con Expo',
      ],
      en: [
        'Duolingo-style streaks and points with global leaderboard',
        'Google OAuth sign-in and admin panel',
        'REST API with 20+ protected endpoints (PostgreSQL & Prisma)',
        'Backend on Render, DB on Supabase and APK distributed via Expo',
      ],
    },
    tags: ['React Native', 'Expo Go', 'Node.js', 'Express', 'PostgreSQL', 'Prisma', 'Supabase', 'Google OAuth', 'Render'],
    cover: gofightCover,
    links: [
      {
        label: { es: 'Ver presentación', en: 'View showcase' },
        url: 'https://proyecto2-react-8ed4-two.vercel.app/',
      },
      { label: { es: 'Repo GitHub', en: 'GitHub repo' }, url: 'https://github.com/Ayoubito04/GoFight' },
    ],
  },
]

const OTHER_PROJECTS = [
  {
    id: 'casa',
    title: 'Casa',
    kind: { es: 'Agente de IA · Hackathon', en: 'AI Agent · Hackathon' },
    year: '2026',
    badge: { es: 'Open Agent Hackathon 2026', en: 'Open Agent Hackathon 2026' },
    iconType: 'svg',
    svgPath: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z',
    tint: 'rgba(16, 185, 129, 0.4)',
    desc: {
      es: 'Agente creado en equipo en 6 días que audita anuncios de alquiler en España antes de pagar la fianza, cruzando datos catastrales, precio oficial y legalidad del contrato.',
      en: 'Agent built as a team in 6 days that audits rental listings in Spain before paying the deposit, cross-checking Catastro surface data, official price index and contract legality.',
    },
    features: {
      es: [
        'Compara metros anunciados con el Catastro real',
        'Valida precio con Zetaris y fianza/gastos según la ley',
        'Mi rol: desarrollo de la API, deploy y lectura de contratos PDF',
      ],
      en: [
        'Compares listed size against official Catastro data',
        'Checks rent via Zetaris and deposit/fees against Spanish law',
        'My role: API development, deployment and PDF contract parsing',
      ],
    },
    tags: ['AI Agents', 'REST API', 'PDF', 'Zetaris'],
    links: [
      { label: { es: 'Ver repositorio', en: 'View repository' }, url: 'https://lnkd.in/eAAgXutJ' },
      {
        label: { es: 'Post en LinkedIn', en: 'LinkedIn post' },
        url: 'https://www.linkedin.com/feed/update/urn:li:activity:7521607706739130368/',
      },
    ],
  },
  {
    id: 'jin1step',
    title: 'JIn1Step',
    kind: { es: 'Plataforma web y móvil', en: 'Web & mobile platform' },
    year: '2026',
    status: { es: 'En proceso', en: 'In progress' },
    iconType: 'image',
    logo: jin1stepLogo,
    tint: 'rgba(56, 189, 248, 0.4)',
    desc: {
      es: 'Plataforma de empleo que conecta candidatos y reclutadores: analiza el CV, calcula la compatibilidad con las ofertas y automatiza candidaturas mediante un autopiloto.',
      en: 'Job platform connecting candidates and recruiters: analyzes CVs, calculates compatibility with job listings and automates applications with an autopilot.',
    },
    features: {
      es: [
        'Perfiles de candidato, reclutador y administración',
        'Análisis de CV y puntuación de compatibilidad',
        'Autopiloto configurable para enviar postulaciones',
      ],
      en: [
        'Candidate, recruiter and administrator profiles',
        'CV analysis and job compatibility scoring',
        'Configurable autopilot for submitting applications',
      ],
    },
    tags: ['Flutter', 'Dart', 'Node.js', 'TypeScript', 'Express', 'PostgreSQL', 'Prisma', 'Docker'],
    links: [
      {
        label: { es: 'Ver repositorio', en: 'View repository' },
        url: 'https://github.com/Ayoubito04/JIn1step',
      },
    ],
  },
  {
    id: 'lampreas',
    title: 'Lampreas Violeta',
    kind: { es: 'App de escritorio · DAM', en: 'Desktop app · DAM' },
    year: '2025',
    badge: { es: 'Proyecto DAM', en: 'DAM Project' },
    iconType: 'tech',
    techIcon: 'Java',
    tint: 'rgba(139, 92, 246, 0.42)',
    desc: {
      es: 'Sistema de gestión en JavaFX para una distribuidora (clientes, comerciales y repartidores), centrado en arquitectura limpia de acceso a datos con patrón DAO y doble persistencia.',
      en: 'JavaFX management system for a distributor (customers, sales reps and delivery drivers), focused on clean data access with the DAO pattern and dual persistence.',
    },
    features: {
      es: [
        'CRUD completo sobre PostgreSQL vía JDBC',
        'Patrón DAO y DAO Factory para desacoplar datos',
        'Doble persistencia intercambiable: SQL y JSON (Jackson)',
      ],
      en: [
        'Full CRUD over PostgreSQL via JDBC',
        'DAO and DAO Factory patterns to isolate data access',
        'Interchangeable dual persistence: SQL and JSON (Jackson)',
      ],
    },
    tags: ['Java', 'PostgreSQL'],
    links: [
      {
        label: { es: 'Ver repositorio', en: 'View repository' },
        url: 'https://github.com/Ayoubito04/Lampreas-Violeta',
      },
    ],
  },
]

/** Dominio legible para la barra de la ventana del navegador. */
function hostnameOf(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return 'localhost'
  }
}

function FeaturedShowcase({ project, index, flip, onSpotlight }) {
  const { t } = useLanguage()
  const [primaryLink, ...secondaryLinks] = project.links

  return (
    <Reveal
      as="article"
      delay={index * 90}
      onMouseMove={onSpotlight}
      className={[
        'project-showcase',
        flip && 'project-showcase--flip',
        index === 0 && 'project-showcase--featured',
      ]
        .filter(Boolean)
        .join(' ')}
      style={{ '--tint': project.tint }}
    >
      <div className="project-showcase__media">
        <span className="project-showcase__glow" aria-hidden="true" />

        <a
          href={primaryLink.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`shot shot--${project.shot}`}
          aria-label={t({ es: `Abrir ${project.title}`, en: `Open ${project.title}` })}
        >
          {project.shot === 'browser' && (
            <span className="shot__chrome" aria-hidden="true">
              <span className="shot__dots">
                <i />
                <i />
                <i />
              </span>
              <span className="shot__url">{hostnameOf(primaryLink.url)}</span>
            </span>
          )}

          <img
            src={project.cover}
            alt={t({ es: `Captura de ${project.title}`, en: `${project.title} screenshot` })}
            loading="lazy"
          />
        </a>
      </div>

      <div className="project-showcase__body">
        <div className="project-showcase__meta">
          <span className="project-showcase__index">{String(index + 1).padStart(2, '0')}</span>
          <span className="project-showcase__kind">{t(project.kind)}</span>
          {project.year && <span className="project-showcase__year">{project.year}</span>}
        </div>

        {project.badge && <span className="project-showcase__badge">★ {t(project.badge)}</span>}

        <h3>{project.title}</h3>
        <p className="project-showcase__desc">{t(project.desc)}</p>

        <ul className="project-showcase__features">
          {t(project.features).map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <ul className="project-showcase__tags chip-row">
          {project.tags.map((tag) => (
            <li key={tag} className="chip">
              <TechIcon name={tag} className="chip__icon" />
              {tag}
            </li>
          ))}
        </ul>

        <div className="project-showcase__actions">
          <a href={primaryLink.url} className="btn btn--accent" target="_blank" rel="noopener noreferrer">
            {t(primaryLink.label)}
            <span className="btn__arrow" aria-hidden="true">
              →
            </span>
          </a>

          {secondaryLinks.map((link) => (
            <a
              key={link.url}
              href={link.url}
              className="project-showcase__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t(link.label)}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

function ProjectTile({ project, index, onSpotlight }) {
  const { t } = useLanguage()

  return (
    <Reveal
      as="article"
      delay={index * 80}
      onMouseMove={onSpotlight}
      className="project-tile"
      style={{ '--tint': project.tint }}
    >
      <div className="project-tile__head">
        <span
          className={`project-tile__icon${project.iconType === 'image' ? ' project-tile__icon--img' : ''}`}
          aria-hidden="true"
        >
          {project.iconType === 'svg' && (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d={project.svgPath} />
            </svg>
          )}
          {project.iconType === 'tech' && <TechIcon name={project.techIcon} className="project-tile__tech-icon" />}
          {project.iconType === 'image' && <img src={project.logo} alt="" loading="lazy" />}
        </span>

        <span className="project-tile__number">{String(index + 1).padStart(2, '0')}</span>
      </div>

      <div className="project-tile__meta">
        <span>{t(project.kind)}</span>
        <span className="project-tile__year">{project.year}</span>
      </div>

      {project.badge && <span className="project-showcase__badge">★ {t(project.badge)}</span>}
      {project.status && <span className="project-showcase__status">{t(project.status)}</span>}

      <h3 className="project-tile__title">{project.title}</h3>
      <p className="project-tile__desc">{t(project.desc)}</p>

      <ul className="project-tile__features">
        {t(project.features).map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <ul className="project-tile__tags chip-row">
        {project.tags.map((tag) => (
          <li key={tag} className="chip">
            <TechIcon name={tag} className="chip__icon" />
            {tag}
          </li>
        ))}
      </ul>

      <div className="project-tile__links">
        {project.links.map((link, li) => (
          <a
            key={link.url}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className={li === 0 ? 'project-tile__primary' : 'project-showcase__link'}
          >
            {t(link.label)}
            <span aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
    </Reveal>
  )
}

function Projects() {
  const onSpotlight = useSpotlight()
  const { t } = useLanguage()

  return (
    <section id="proyectos" className="projects">
      <SectionHeading
        index="06"
        title={t({ es: 'Proyectos', en: 'Projects' })}
        subtitle={t({ es: 'Lo que he construido de principio a fin', en: "What I've built from start to finish" })}
      />

      <div className="projects__list">
        {FEATURED_PROJECTS.map((project, i) => (
          <FeaturedShowcase
            key={project.id}
            project={project}
            index={i}
            flip={i % 2 === 1}
            onSpotlight={onSpotlight}
          />
        ))}
      </div>

      <div className="projects__grid">
        {OTHER_PROJECTS.map((project, i) => (
          <ProjectTile
            key={project.id}
            project={project}
            index={FEATURED_PROJECTS.length + i}
            onSpotlight={onSpotlight}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects
