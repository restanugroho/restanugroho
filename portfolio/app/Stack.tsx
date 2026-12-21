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
  siCoreldraw,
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
  [
    { path: '', label: 'Ps' },
    'Adobe Photoshop',
    'Design',
    'Retouching photos and combining images for digital artwork.',
  ],
  [
    { path: '', label: 'Ai' },
    'Adobe Illustrator',
    'Design',
    'Drawing vector illustrations, icons and scalable logos.',
  ],
  [
    siCoreldraw,
    'CorelDRAW',
    'Design',
    'Creating vector graphics and preparing layouts for print.',
  ],
] as const

export default function Stack() {
  const keys = 'QWERTYASDFGHZXCVBNUJM'
  const skills = rows.map(([icon, name, group, description], i) => ({
    key: keys[i],
    name,
    group,
    description,
    path: icon.path,
    label: 'label' in icon ? icon.label : undefined,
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
      '#006dcc',
      '#bf5100',
      '#248423',
    ][i],
  }))
  // Keep the original shortcuts and place the design tools in the new column.
  const layout = [0, 1, 2, 3, 4, 5, 18, 6, 7, 8, 9, 10, 11, 19, 12, 13, 14, 15, 16, 17, 20]
  return <Keyboard skills={layout.map(index => skills[index])} />
}
