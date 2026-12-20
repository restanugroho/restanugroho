import { Title } from './Depth'
import {
  siReact,
  siTypescript,
  siNextdotjs,
  siJavascript,
  siTailwindcss,
  siMapbox,
  siNodedotjs,
  siLaravel,
  siPostgresql,
  siSupabase,
  siFirebase,
  siPython,
  siFigma,
  siCanva,
  siGit,
  siGithub,
  siVercel,
  siPhp,
} from 'simple-icons'
import Keyboard from './Keyboard'

const rows = [
  [
    siReact,
    'React',
    'Interfaces',
    'Building reusable screens and components for web and mobile apps.',
  ],
  [
    siTypescript,
    'TypeScript',
    'Language',
    'Defining shared types so the interface and the API agree on data.',
  ],
  [
    siNextdotjs,
    'Next.js',
    'Web',
    'Rendering the pages and interactive sections of this portfolio.',
  ],
  [
    siJavascript,
    'JavaScript',
    'Language',
    'Connecting browser events to live changes on screen.',
  ],
  [
    siTailwindcss,
    'Tailwind CSS',
    'Interfaces',
    'Composing responsive layouts with consistent spacing and typography.',
  ],
  [
    siMapbox,
    'Mapbox',
    'Mapping',
    'Displaying maps, routes and location data for outdoor experiences.',
  ],
  [
    siNodedotjs,
    'Node.js',
    'Backend',
    'Running JavaScript services and connecting third-party APIs.',
  ],
  [
    siLaravel,
    'Laravel',
    'Backend',
    'Organizing routes, validation and business logic for web applications.',
  ],
  [
    siPostgresql,
    'PostgreSQL',
    'Database',
    'Modeling relationships between users, orders and transactions.',
  ],
  [
    siSupabase,
    'Supabase',
    'Backend',
    'Connecting an application to hosted Postgres and authentication.',
  ],
  [
    siFirebase,
    'Firebase',
    'Backend',
    'Keeping data in sync across connected clients.',
  ],
  [
    siPython,
    'Python',
    'Language',
    'Automating repetitive tasks and processing structured data.',
  ],
  [
    siFigma,
    'Figma',
    'Design',
    'Exploring screen layouts, components and clickable prototypes.',
  ],
  [
    siCanva,
    'Canva',
    'Design',
    'Adapting brand assets for social posts and presentations.',
  ],
  [
    siGit,
    'Git',
    'Workflow',
    'Isolating experiments in branches and tracking changes across versions.',
  ],
  [
    siGithub,
    'GitHub',
    'Workflow',
    'Reviewing source changes and connecting branches to preview builds.',
  ],
  [
    siVercel,
    'Vercel',
    'Deployment',
    'Publishing previews of this portfolio from GitHub.',
  ],
  [
    siPhp,
    'PHP',
    'Language',
    'Handling requests, form submissions and server-side integrations.',
  ],
] as const

export default function Stack() {
  const keys = 'QWERTYASDFGHZXCVBN'
  const skills = rows.map(([icon, name, group, description], i) => ({
    key: keys[i],
    name,
    group,
    description,
    path: icon.path,
    color: [
      '#007ea3',
      '#2265c8',
      '#101528',
      '#ce9400',
      '#07849b',
      '#2754eb',
      '#348544',
      '#eb3828',
      '#315781',
      '#078260',
      '#eb8200',
      '#366ca0',
      '#7c49e6',
      '#008695',
      '#ec482d',
      '#171827',
      '#191b29',
      '#6965a6',
    ][i],
  }))
  return (
    <section id="skills" className="block stack">
      <small>02 / Skills</small>
      <Title text="My toolkit." />
      <Keyboard skills={skills} />
    </section>
  )
}
