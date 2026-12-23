import { Course, CourseCategory } from '../types';
import { GENERATED_IMAGES } from './images';

export const COURSE_CATEGORIES: {
  name: CourseCategory;
  description: string;
  courseCount: number;
}[] = [
  {
    name: 'Web Development',
    description: 'React, TypeScript, accessibility, and resilient frontend architecture.',
    courseCount: 14,
  },
  {
    name: 'Data Science',
    description: 'Python analytics, statistical inference, and storytelling with data.',
    courseCount: 9,
  },
  {
    name: 'UI/UX Design',
    description: 'Design systems, typography hierarchy, prototyping, and usability.',
    courseCount: 8,
  },
  {
    name: 'Cloud & DevOps',
    description: 'Containers, Kubernetes orchestration, CI/CD pipelines, and reliability.',
    courseCount: 7,
  },
  {
    name: 'AI & Machine Learning',
    description: 'Model evaluation, neural architectures, and production ML workflows.',
    courseCount: 6,
  },
  {
    name: 'Mobile Development',
    description: 'Cross-platform mobile apps, offline storage, and smooth gestures.',
    courseCount: 4,
  },
  {
    name: 'Databases & SQL',
    description: 'Relational modeling, query tuning, indexing strategies, and Postgres.',
    courseCount: 5,
  },
  {
    name: 'Product & Analytics',
    description: 'Retention metrics, experimentation design, and product discovery.',
    courseCount: 5,
  },
];

export const COURSES: Course[] = [
  {
    id: 'react-typescript-architecture',
    slug: 'react-typescript-architecture',
    title: 'Full-Stack React & TypeScript Architecture',
    shortDescription:
      'Design scalable component libraries, strict TypeScript state machines, and production-ready web apps.',
    description:
      'Go beyond introductory tutorials to master how senior engineering teams structure modern React and TypeScript applications. You will architect accessible design primitives, normalize server and client state, prevent unnecessary re-renders, and ship fully typed interactive workflows with confidence.',
    category: 'Web Development',
    level: 'Intermediate',
    rating: 4.9,
    reviewCount: 1284,
    enrolledCount: 8420,
    durationHours: 14.5,
    durationLabel: '14h 30m',
    updatedAt: 'November 2026',
    language: 'English',
    price: 79,
    featured: true,
    thumbnail: GENERATED_IMAGES.fullstackWeb,
    instructor: {
      name: 'David Chen',
      role: 'Principal Frontend Engineer',
      company: 'Northstar Systems',
      bio: 'David has spent 11 years building high-traffic React web applications and internal design systems for engineering teams across San Francisco and Toronto.',
      initials: 'DC',
      coursesCount: 4,
      studentsCount: '19,400',
      rating: 4.9,
    },
    learningOutcomes: [
      'Model complex UI states with discriminated unions instead of tangled booleans',
      'Build reusable, keyboard-accessible React primitives with strict TypeScript generics',
      'Optimize list rendering and bundle splitting with measurable profiling data',
      'Structure feature-based folders and shared context layers that scale smoothly',
    ],
    prerequisites: [
      'Comfortable writing modern JavaScript (ES6+, promises, modules)',
      'Basic familiarity with React components, props, and useState/useEffect',
    ],
    modules: [
      {
        id: 'm1',
        title: 'Foundations of Scalable Component Design',
        lessons: [
          {
            id: 'l1-1',
            title: 'Course Overview & Architecture Mindset',
            duration: '08:15',
            durationMinutes: 8,
            isPreview: true,
            summary:
              'Establish the architectural trade-offs that separate fragile prototypes from durable React codebases maintained by teams.',
            keyTakeaways: [
              'Favor composition over deep prop drilling or over-generalized config objects.',
              'Define clear ownership boundaries between display components and stateful containers.',
              'Use TypeScript types as living documentation for component contracts.',
            ],
          },
          {
            id: 'l1-2',
            title: 'Modeling State with Discriminated Unions',
            duration: '14:40',
            durationMinutes: 15,
            isPreview: true,
            summary:
              'Replace contradictory boolean flags like isLoading and isError with impossible-state-proof TypeScript unions.',
            keyTakeaways: [
              'Eliminate invalid UI states at compile time rather than patching runtime bugs.',
              'Combine switch exhaustion checks with clean status-driven rendering.',
            ],
            codeExample: {
              language: 'typescript',
              label: 'AsyncState<T>',
              code: `type AsyncState<T> =\n  | { status: 'idle' }\n  | { status: 'loading' }\n  | { status: 'success'; data: T }\n  | { status: 'error'; message: string };\n\nfunction renderView(state: AsyncState<Course[]>) {\n  switch (state.status) {\n    case 'loading':\n      return <CourseSkeleton />;\n    case 'error':\n      return <ErrorNotice message={state.message} />;\n    case 'success':\n      return <CourseGrid items={state.data} />;\n    default:\n      return null;\n  }\n}`,
            },
          },
          {
            id: 'l1-3',
            title: 'Compound Components & Context Boundaries',
            duration: '18:20',
            durationMinutes: 18,
            summary:
              'Build flexible Tabs, Accordion, and Modal APIs that share implicit state while letting consumers control markup.',
            keyTakeaways: [
              'Scope Context providers tightly to avoid global re-render cascades.',
              'Throw explicit developer-friendly errors when subcomponents render outside their parent.',
            ],
          },
        ],
      },
      {
        id: 'm2',
        title: 'Performance, Accessibility & State Persistence',
        lessons: [
          {
            id: 'l2-1',
            title: 'Profiling Re-renders and Memoization Trade-offs',
            duration: '16:10',
            durationMinutes: 16,
            summary:
              'Learn when React memoization helps, when it adds unnecessary overhead, and how state colocation solves most lag.',
            keyTakeaways: [
              'Move rapidly changing state down to the smallest leaf component that needs it.',
              'Always verify optimizations with React DevTools Profiler before shipping.',
            ],
          },
          {
            id: 'l2-2',
            title: 'Keyboard Navigation & Focus Management',
            duration: '12:55',
            durationMinutes: 13,
            summary:
              'Ensure dialogs, dropdown menus, and custom tabs meet WCAG AA keyboard and screen-reader standards.',
            keyTakeaways: [
              'Use semantic button and nav landmarks before reaching for ARIA attributes.',
              'Return focus reliably to the trigger element when closing overlays.',
            ],
          },
          {
            id: 'l2-3',
            title: 'Safe Client Persistence with localStorage',
            duration: '11:30',
            durationMinutes: 12,
            summary:
              'Write defensive hooks for serializing preferences and progress with versioning and graceful JSON fallback handling.',
            keyTakeaways: [
              'Wrap reads and writes in try/catch to handle private browsing quota errors.',
              'Include schema validation defaults so older saved state never crashes new releases.',
            ],
          },
        ],
      },
    ],
    quiz: {
      title: 'React & TypeScript Architecture Assessment',
      passingScore: 70,
      estimatedMinutes: 8,
      questions: [
        {
          id: 'q1',
          question: 'Why are discriminated unions preferred over separate isLoading, isError, and data booleans?',
          options: [
            'They reduce the final JavaScript bundle size by 40%.',
            'They make impossible UI states (like loading and error simultaneously) unrepresentable in TypeScript.',
            'They replace the need for React hooks entirely.',
            'They automatically cache network responses in localStorage.',
          ],
          correctIndex: 1,
          explanation:
            'Discriminated unions encode mutually exclusive states directly in the type system, preventing contradictory combinations at compile time.',
        },
        {
          id: 'q2',
          question: 'What is usually the most effective first step before adding useMemo or React.memo?',
          options: [
            'Wrap every component in React.memo globally.',
            'Replace all Context providers with URL query parameters.',
            'Profile the slow interaction and colocate state closer to where it is actually used.',
            'Disable TypeScript strict mode during rendering.',
          ],
          correctIndex: 2,
          explanation:
            'Measuring first with DevTools and colocating state removes unnecessary re-renders cleanly without premature memoization overhead.',
        },
        {
          id: 'q3',
          question: 'Which approach best supports accessible keyboard navigation for dialogs?',
          options: [
            'Move focus inside the dialog when it opens and restore focus to the trigger on close.',
            'Hide all buttons from tab order using tabindex="-1".',
            'Attach click handlers only to div elements.',
            'Remove CSS focus outlines to keep the UI minimal.',
          ],
          correctIndex: 0,
          explanation:
            'Managing focus entry and restoration keeps keyboard and screen-reader users oriented when opening and closing modal overlays.',
        },
        {
          id: 'q4',
          question: 'Why should custom localStorage helpers wrap JSON.parse in a try/catch block?',
          options: [
            'Because JSON.parse is asynchronous in modern browsers.',
            'Because corrupted data or restricted storage access can throw runtime exceptions.',
            'Because React forbids calling JSON.parse during initial state setup.',
            'Because TypeScript automatically converts try/catch blocks into Promises.',
          ],
          correctIndex: 1,
          explanation:
            'Defensively handling parse errors or storage quota exceptions prevents the entire application from crashing on boot.',
        },
        {
          id: 'q5',
          question: 'What characterizes the Compound Component pattern in React?',
          options: [
            'Passing 20+ configuration props into a single monolithic component.',
            'Cooperating subcomponents that share implicit state via Context while letting callers compose markup.',
            'Compiling React templates directly into WebAssembly.',
            'Storing all application state inside global window variables.',
          ],
          correctIndex: 1,
          explanation:
            'Compound components (such as Tabs + TabList + TabPanel) provide flexible composition with shared state under the hood.',
        },
      ],
    },
  },
  {
    id: 'applied-data-science-python',
    slug: 'applied-data-science-python',
    title: 'Applied Data Science & Statistical Analysis',
    shortDescription:
      'Turn messy real-world datasets into trustworthy forecasts, clear visualizations, and executive recommendations.',
    description:
      'Build a rigorous analytical toolkit grounded in Python, pandas, statistical inference, and clear chart design. Instead of memorizing formulas in isolation, you will clean messy operational logs, run hypothesis tests, evaluate regression models, and present findings that stakeholders can actually act on.',
    category: 'Data Science',
    level: 'Beginner',
    rating: 4.8,
    reviewCount: 962,
    enrolledCount: 6890,
    durationHours: 12,
    durationLabel: '12h 00m',
    updatedAt: 'October 2026',
    language: 'English',
    price: 69,
    featured: true,
    thumbnail: GENERATED_IMAGES.dataScience,
    instructor: {
      name: 'Dr. Priya Nair',
      role: 'Lead Data Scientist',
      company: 'Clearview Analytics',
      bio: 'Priya holds a PhD in Applied Statistics and leads experimentation and forecasting initiatives for healthcare and retail analytics teams.',
      initials: 'PN',
      coursesCount: 3,
      studentsCount: '14,200',
      rating: 4.9,
    },
    learningOutcomes: [
      'Clean, reshape, and audit multi-source datasets responsibly using Python and pandas',
      'Spot sampling bias, Simpson’s paradox, and misleading averages before reporting',
      'Design and interpret A/B experiments with confidence intervals and effect sizes',
      'Communicate analytical stories through honest, clutter-free visual charts',
    ],
    prerequisites: [
      'Basic comfort reading spreadsheets and high-school algebra',
      'No prior machine learning or advanced Python background required',
    ],
    modules: [
      {
        id: 'ds-m1',
        title: 'Exploratory Analysis & Data Quality',
        lessons: [
          {
            id: 'ds-1-1',
            title: 'Auditing Missing Values and Outliers',
            duration: '13:20',
            durationMinutes: 13,
            isPreview: true,
            summary:
              'Learn systematic checklists for profiling nulls, duplicate identifiers, and skewed distributions before running any model.',
            keyTakeaways: [
              'Always distinguish missing-at-random data from structurally omitted events.',
              'Inspect medians and interquartile ranges alongside arithmetic means.',
            ],
          },
          {
            id: 'ds-1-2',
            title: 'Grouped Aggregations in pandas',
            duration: '15:45',
            durationMinutes: 16,
            summary:
              'Master groupby pipelines, pivot tables, and window functions to summarize time-series cohorts cleanly.',
            keyTakeaways: [
              'Verify row counts before and after every merge to prevent silent join explosions.',
              'Prefer method chaining for readable, reproducible notebook transforms.',
            ],
            codeExample: {
              language: 'python',
              label: 'cohort_summary.py',
              code: `summary = (\n  orders\n  .assign(month=lambda df: df["created_at"].dt.to_period("M"))\n  .groupby(["month", "channel"], as_index=False)\n  .agg(\n    orders_count=("order_id", "nunique"),\n    median_revenue=("total_usd", "median"),\n  )\n  .sort_values("month")\n)`,
            },
          },
        ],
      },
      {
        id: 'ds-m2',
        title: 'Inference, Experiments & Visual Communication',
        lessons: [
          {
            id: 'ds-2-1',
            title: 'Confidence Intervals vs. P-Values',
            duration: '17:10',
            durationMinutes: 17,
            summary:
              'Interpret statistical significance properly so product teams focus on practical business impact rather than arbitrary thresholds.',
            keyTakeaways: [
              'A tiny p-value with a large sample can still reflect a negligible effect size.',
              'Report interval estimates so decision-makers understand uncertainty.',
            ],
          },
          {
            id: 'ds-2-2',
            title: 'Choosing Charts That Clarify Decisions',
            duration: '11:40',
            durationMinutes: 12,
            summary:
              'Match data encodings to questions—line charts for trend, scatter plots for correlation, and clean bar baselines.',
            keyTakeaways: [
              'Start bar chart y-axes at zero so relative proportions remain honest.',
              'Direct-label key series instead of forcing readers to scan legends.',
            ],
          },
        ],
      },
    ],
    quiz: {
      title: 'Applied Data Science Checkpoint',
      passingScore: 70,
      estimatedMinutes: 7,
      questions: [
        {
          id: 'dsq1',
          question: 'When a dataset contains extreme high-income outliers, which measure best represents a typical value?',
          options: ['Arithmetic mean', 'Median', 'Maximum value', 'Sum divided by range'],
          correctIndex: 1,
          explanation:
            'The median is resistant to extreme outliers and accurately reflects the central position of skewed distributions.',
        },
        {
          id: 'dsq2',
          question: 'What should you verify immediately after merging two pandas DataFrames?',
          options: [
            'Whether row counts match your expected join cardinality.',
            'Whether the chart font matches your slide deck.',
            'Whether every column is converted to strings.',
            'Whether alphabetical column ordering is preserved.',
          ],
          correctIndex: 0,
          explanation:
            'Unexpected many-to-many joins silently duplicate rows and corrupt downstream totals unless you check row counts.',
        },
        {
          id: 'dsq3',
          question: 'Why are confidence intervals often more informative than a p-value alone?',
          options: [
            'They eliminate the need to collect sample data.',
            'They convey both the plausible range and practical magnitude of an effect.',
            'They guarantee causality in observational datasets.',
            'They only apply to pie charts.',
          ],
          correctIndex: 1,
          explanation:
            'Confidence intervals express uncertainty and scale directly in the units of the metric being measured.',
        },
        {
          id: 'dsq4',
          question: 'For a standard vertical bar chart comparing revenue across regions, where should the y-axis start?',
          options: ['At the minimum region value', 'At zero', 'At the median value', 'Axis origin does not affect interpretation'],
          correctIndex: 1,
          explanation:
            'Because viewers judge bar charts by area and length, truncating the baseline exaggerates small differences.',
        },
      ],
    },
  },
  {
    id: 'product-design-systems',
    slug: 'product-design-systems',
    title: 'Product Design & UI Systems Mastery',
    shortDescription:
      'Create cohesive typographic scales, accessible color tokens, responsive layouts, and maintainable Figma libraries.',
    description:
      'Learn the practical craft behind calm, unmistakable digital products. We cover layout geometry, 60-30-10 color balance, typographic pairing, WCAG contrast auditing, interactive prototyping, and handing off clean design tokens directly to frontend engineers.',
    category: 'UI/UX Design',
    level: 'Beginner',
    rating: 4.9,
    reviewCount: 745,
    enrolledCount: 5640,
    durationHours: 10.5,
    durationLabel: '10h 30m',
    updatedAt: 'December 2026',
    language: 'English',
    price: 59,
    featured: true,
    thumbnail: GENERATED_IMAGES.uiUxDesign,
    instructor: {
      name: 'Elena Morales',
      role: 'Staff Product Designer',
      company: 'Kestrel Studio',
      bio: 'Elena has directed multi-brand design systems and accessibility programs for fintech and developer tool startups for over 9 years.',
      initials: 'EM',
      coursesCount: 3,
      studentsCount: '11,800',
      rating: 4.9,
    },
    learningOutcomes: [
      'Build predictable spacing scales and balanced multi-column responsive grids',
      'Select purposeful typography pairings with crisp tabular numerals for data views',
      'Audit foreground/background contrast ratios for WCAG AA compliance',
      'Document component anatomy, states, and edge cases clearly for engineering handoff',
    ],
    prerequisites: [
      'An interest in digital product design; Figma basics helpful but not required',
    ],
    modules: [
      {
        id: 'ux-m1',
        title: 'Visual Hierarchy & Spatial Systems',
        lessons: [
          {
            id: 'ux-1-1',
            title: 'The 4px / 8px Spacing Grid in Practice',
            duration: '12:05',
            durationMinutes: 12,
            isPreview: true,
            summary:
              'Remove arbitrary pixel guesswork by deriving container padding, gaps, and section rhythm from a disciplined scale.',
            keyTakeaways: [
              'Keep outer container padding greater than or equal to inner gap between siblings.',
              'Use whitespace and subtle hairline dividers instead of excessive nested borders.',
            ],
          },
          {
            id: 'ux-1-2',
            title: 'Typography Hierarchy & Reading Measure',
            duration: '14:30',
            durationMinutes: 15,
            summary:
              'Set scannable display headings, balanced body copy around 65 characters per line, and aligned numeric tables.',
            keyTakeaways: [
              'Constrain body paragraphs so readers never lose their place across wide monitors.',
              'Apply tabular-nums wherever prices, durations, or percentages align vertically.',
            ],
          },
        ],
      },
      {
        id: 'ux-m2',
        title: 'Color Architecture & Accessibility',
        lessons: [
          {
            id: 'ux-2-1',
            title: 'Semantic Tokens & 60-30-10 Balance',
            duration: '15:10',
            durationMinutes: 15,
            summary:
              'Separate raw palette swatches from semantic roles like canvas, surface, ink, border, and primary action.',
            keyTakeaways: [
              'Concentrate saturated accent hues strictly on high-intent interactive moments.',
              'Never rely on red or green hue alone to signal success or validation errors.',
            ],
          },
          {
            id: 'ux-2-2',
            title: 'Designing Empty, Loading & Error States',
            duration: '11:25',
            durationMinutes: 11,
            summary:
              'Turn overlooked edge cases into calm, helpful moments that keep users confident and moving forward.',
            keyTakeaways: [
              'Every empty view should explain what belongs there and offer one clear next step.',
              'Skeleton loaders should match final content geometry to prevent jarring layout shift.',
            ],
          },
        ],
      },
    ],
    quiz: {
      title: 'UI Systems & Design Principles Quiz',
      passingScore: 70,
      estimatedMinutes: 6,
      questions: [
        {
          id: 'uxq1',
          question: 'What is the ideal approximate reading measure (line length) for long-form body copy?',
          options: ['15–25 characters', '55–75 characters', '120–160 characters', 'Unlimited full viewport width'],
          correctIndex: 1,
          explanation:
            'Lines between 55 and 75 characters let the eye travel comfortably from the end of one line to the start of the next.',
        },
        {
          id: 'uxq2',
          question: 'Why should critical statuses never be communicated by color alone?',
          options: [
            'CSS gradients override status colors on mobile screens.',
            'Users with color-vision deficiency need explicit text labels or icons to distinguish states.',
            'Dark mode disables semantic hues automatically.',
            'High-contrast borders slow down rendering.',
          ],
          correctIndex: 1,
          explanation:
            'Pairing color with clear copy or iconography ensures universal accessibility and faster comprehension for every user.',
        },
        {
          id: 'uxq3',
          question: 'Which typographic feature aligns numeric columns cleanly in dashboards?',
          options: ['Small caps', 'Italicized ligatures', 'Tabular numerals (tabular-nums)', 'Negative word spacing'],
          correctIndex: 2,
          explanation:
            'Tabular numerals give every digit identical advance width so numbers stack neatly without horizontal jitter.',
        },
        {
          id: 'uxq4',
          question: 'In a 60-30-10 color allocation, what gets the smallest 10% budget?',
          options: [
            'The dominant page background canvas',
            'Secondary borders and neutral text',
            'High-intent accent colors for primary actions and active states',
            'Card surfaces',
          ],
          correctIndex: 2,
          explanation:
            'Reserving bright accents for ~10% of the viewport keeps primary CTAs unmistakable and avoids visual fatigue.',
        },
      ],
    },
  },
  {
    id: 'cloud-architecture-kubernetes',
    slug: 'cloud-architecture-kubernetes',
    title: 'Cloud Architecture & Kubernetes in Production',
    shortDescription:
      'Containerize resilient microservices, automate zero-downtime deployments, and monitor reliability with confidence.',
    description:
      'Bridge the gap between writing application code and operating it reliably in the cloud. Walk through immutable Docker builds, declarative Kubernetes deployments, health checks, secret management, CI/CD automation, and practical incident readiness.',
    category: 'Cloud & DevOps',
    level: 'Advanced',
    rating: 4.8,
    reviewCount: 518,
    enrolledCount: 3920,
    durationHours: 16,
    durationLabel: '16h 00m',
    updatedAt: 'November 2026',
    language: 'English',
    price: 89,
    featured: true,
    thumbnail: GENERATED_IMAGES.cloudDevops,
    instructor: {
      name: 'Marcus Lindholm',
      role: 'Principal Platform Architect',
      company: 'Nordic Cloud Co.',
      bio: 'Marcus builds multi-region container platforms and teaches practical reliability engineering to software teams worldwide.',
      initials: 'ML',
      coursesCount: 2,
      studentsCount: '8,150',
      rating: 4.8,
    },
    learningOutcomes: [
      'Author lean, multi-stage Docker images with non-root runtime security',
      'Configure Kubernetes Deployments, Services, Ingress, and rolling update probes',
      'Automate build, test, scan, and rollout pipelines using GitHub Actions',
      'Define meaningful SLOs, structured logging, and actionable alert thresholds',
    ],
    prerequisites: [
      'Basic familiarity with Linux command line and HTTP APIs',
      'Prior experience running a local backend service (Node.js, Python, or Go)',
    ],
    modules: [
      {
        id: 'cl-m1',
        title: 'Containers & Declarative Infrastructure',
        lessons: [
          {
            id: 'cl-1-1',
            title: 'Multi-Stage Docker Builds for Production',
            duration: '14:50',
            durationMinutes: 15,
            isPreview: true,
            summary:
              'Shrink container image footprints from gigabytes to tens of megabytes while minimizing attack surface.',
            keyTakeaways: [
              'Separate build toolchains from slim runtime base images.',
              'Pin base image digests and run application processes as a non-root user.',
            ],
          },
          {
            id: 'cl-1-2',
            title: 'Kubernetes Pods, Deployments & Probes',
            duration: '19:15',
            durationMinutes: 19,
            summary:
              'Configure readiness and liveness probes properly so traffic only reaches healthy replicas during rolling deploys.',
            keyTakeaways: [
              'Readiness gates traffic; liveness restarts wedged containers.',
              'Set realistic CPU and memory requests to help the scheduler pack nodes safely.',
            ],
          },
        ],
      },
      {
        id: 'cl-m2',
        title: 'CI/CD & Production Reliability',
        lessons: [
          {
            id: 'cl-2-1',
            title: 'Zero-Downtime Rollouts & Rollbacks',
            duration: '13:40',
            durationMinutes: 14,
            summary:
              'Pair graceful shutdown hooks with maxUnavailable budgets so deploys never drop active user requests.',
            keyTakeaways: [
              'Handle SIGTERM signals cleanly to drain in-flight HTTP requests.',
              'Practice backward-compatible database migrations before flipping app traffic.',
            ],
          },
        ],
      },
    ],
    quiz: {
      title: 'Cloud & Kubernetes Assessment',
      passingScore: 70,
      estimatedMinutes: 7,
      questions: [
        {
          id: 'clq1',
          question: 'What is the primary benefit of a multi-stage Dockerfile?',
          options: [
            'It compiles YAML manifests into Python.',
            'It leaves build-time compilers out of the final image, cutting size and security surface.',
            'It automatically scales Kubernetes pods across cloud regions.',
            'It removes the need for container registries.',
          ],
          correctIndex: 1,
          explanation:
            'Multi-stage builds copy only compiled artifacts into a lean runtime image, reducing pull times and vulnerability exposure.',
        },
        {
          id: 'clq2',
          question: 'Which Kubernetes probe determines whether a pod should receive Service traffic?',
          options: ['Liveness probe', 'Readiness probe', 'Cron probe', 'NodePort probe'],
          correctIndex: 1,
          explanation:
            'Readiness probes inform Kubernetes when a container is prepared to serve incoming requests; failing pods are pulled from endpoints.',
        },
        {
          id: 'clq3',
          question: 'Why should containerized apps handle the SIGTERM signal gracefully?',
          options: [
            'To bypass TLS certificate verification.',
            'To finish active requests and close database connections cleanly before exiting.',
            'To grant root permissions to the ingress controller.',
            'To persist temporary files inside the image layer.',
          ],
          correctIndex: 1,
          explanation:
            'Graceful termination prevents dropped user requests during rolling updates and node drains.',
        },
      ],
    },
  },
  {
    id: 'applied-ai-engineering',
    slug: 'applied-ai-engineering',
    title: 'Applied Machine Learning & AI Engineering',
    shortDescription:
      'Evaluate models rigorously, understand transformer fundamentals, and build reliable AI-assisted features.',
    description:
      'Cut through hype with disciplined engineering fundamentals. Learn how modern supervised models and embeddings work under the hood, design reproducible evaluation harnesses, prevent hallucinated outputs, and deploy practical workflows responsibly.',
    category: 'AI & Machine Learning',
    level: 'Intermediate',
    rating: 4.9,
    reviewCount: 814,
    enrolledCount: 6210,
    durationHours: 13,
    durationLabel: '13h 00m',
    updatedAt: 'December 2026',
    language: 'English',
    price: 94,
    thumbnail: GENERATED_IMAGES.aiEngineering,
    instructor: {
      name: 'Hannah Okafor',
      role: 'Senior ML Engineer',
      company: 'Vectorfield Labs',
      bio: 'Hannah specializes in semantic search, evaluation frameworks, and production model reliability for enterprise software products.',
      initials: 'HO',
      coursesCount: 2,
      studentsCount: '10,450',
      rating: 4.9,
    },
    learningOutcomes: [
      'Understand vector embeddings, cosine similarity, and retrieval-augmented workflows',
      'Build repeatable golden evaluation sets before changing prompts or model weights',
      'Measure precision, recall, latency, and cost trade-offs honestly',
      'Apply grounded guardrails and fallback flows for unpredictable edge cases',
    ],
    prerequisites: [
      'Comfort reading Python or TypeScript functions and JSON APIs',
      'Basic familiarity with statistics or probability concepts',
    ],
    modules: [
      {
        id: 'ai-m1',
        title: 'Representations, Embeddings & Search',
        lessons: [
          {
            id: 'ai-1-1',
            title: 'How Embeddings Capture Semantic Meaning',
            duration: '14:00',
            durationMinutes: 14,
            isPreview: true,
            summary:
              'Visualize high-dimensional vector spaces and learn when dense retrieval outperforms keyword matching.',
            keyTakeaways: [
              'Hybrid search combining BM25 keywords with vector similarity handles exact part numbers reliably.',
              'Chunk size directly affects both recall quality and citation precision.',
            ],
          },
          {
            id: 'ai-1-2',
            title: 'Designing Golden Evaluation Datasets',
            duration: '16:25',
            durationMinutes: 16,
            summary:
              'Replace ad-hoc vibe checks with structured test cases covering normal inputs, ambiguous phrasing, and adversarial edge cases.',
            keyTakeaways: [
              'Log real user failure modes to grow your benchmark continuously.',
              'Compare candidate models side-by-side on both accuracy and median latency.',
            ],
          },
        ],
      },
    ],
    quiz: {
      title: 'AI Engineering Fundamentals Quiz',
      passingScore: 70,
      estimatedMinutes: 6,
      questions: [
        {
          id: 'aiq1',
          question: 'Why do production search systems frequently combine keyword search with vector embeddings?',
          options: [
            'To double GPU memory requirements.',
            'To preserve exact-match accuracy (like IDs or acronyms) alongside semantic relevance.',
            'Because embeddings cannot rank text passages.',
            'To avoid indexing source documents.',
          ],
          correctIndex: 1,
          explanation:
            'Hybrid retrieval gives you the best of both worlds: exact lexical precision and conceptual similarity.',
        },
        {
          id: 'aiq2',
          question: 'What is the main purpose of a golden evaluation dataset?',
          options: [
            'To replace version control for application code.',
            'To objectively measure regressions whenever models, retrieval logic, or prompts change.',
            'To train larger foundational models from scratch on a laptop.',
            'To hide API latency from end users.',
          ],
          correctIndex: 1,
          explanation:
            'Systematic evaluations convert subjective tweaking into measurable engineering progress.',
        },
        {
          id: 'aiq3',
          question: 'Which metric tracks the fraction of actual positive cases a classifier successfully catches?',
          options: ['Latency', 'Recall', 'Token count', 'Batch size'],
          correctIndex: 1,
          explanation:
            'Recall equals true positives divided by all actual positives, measuring how rarely the system misses a real case.',
        },
      ],
    },
  },
  {
    id: 'react-native-mobile',
    slug: 'react-native-mobile',
    title: 'Cross-Platform Mobile Apps with React Native',
    shortDescription:
      'Ship responsive iOS and Android interfaces with tactile gestures, offline persistence, and smooth navigation.',
    description:
      'Bring your React skills to mobile hardware with disciplined UX craft. Cover thumb-zone ergonomics, native stack navigation, safe-area layout insets, offline-first caching, and release checklists for the App Store and Google Play.',
    category: 'Mobile Development',
    level: 'Intermediate',
    rating: 4.7,
    reviewCount: 412,
    enrolledCount: 3180,
    durationHours: 11,
    durationLabel: '11h 00m',
    updatedAt: 'October 2026',
    language: 'English',
    price: 0,
    artworkVariant: 'mobile',
    instructor: {
      name: 'Tomasz Nowak',
      role: 'Mobile Engineering Lead',
      company: 'Fieldwork Apps',
      bio: 'Tomasz has shipped offline-first mobile tools used by field engineers and logistics teams across 30 countries.',
      initials: 'TN',
      coursesCount: 2,
      studentsCount: '6,900',
      rating: 4.8,
    },
    learningOutcomes: [
      'Design touch-friendly navigation flows with ≥44px tap targets and safe-area spacing',
      'Build 60fps gestures and list views without JS-thread jank',
      'Persist user sessions and queued offline mutations reliably on device',
    ],
    prerequisites: ['Solid familiarity with React hooks and flexbox layout'],
    modules: [
      {
        id: 'mob-m1',
        title: 'Mobile Ergonomics & Navigation',
        lessons: [
          {
            id: 'mob-1-1',
            title: 'Thumb Zones, Safe Areas & Touch Targets',
            duration: '11:50',
            durationMinutes: 12,
            isPreview: true,
            summary:
              'Adapt desktop instincts for one-handed phone use, notch clearances, and dynamic system font scaling.',
            keyTakeaways: [
              'Keep primary interactive targets at least 44×44 logical pixels.',
              'Respect hardware insets on both iOS and Android gesture bars.',
            ],
          },
          {
            id: 'mob-1-2',
            title: 'Virtualized Lists & Smooth Scrolling',
            duration: '14:10',
            durationMinutes: 14,
            summary:
              'Use FlatList recycling, memoized row renderers, and stable keys to keep feeds silky on mid-range hardware.',
            keyTakeaways: [
              'Never nest large vertical lists inside an unvirtualized ScrollView.',
              'Cache image dimensions to avoid layout jumps during fast flinging.',
            ],
          },
        ],
      },
    ],
    quiz: {
      title: 'Mobile Engineering Basics Quiz',
      passingScore: 70,
      estimatedMinutes: 5,
      questions: [
        {
          id: 'mq1',
          question: 'What is the recommended minimum touch target size on mobile interfaces?',
          options: ['16×16 px', '24×24 px', '44×44 px', '120×120 px'],
          correctIndex: 2,
          explanation:
            'A minimum of 44×44 points prevents mis-taps and satisfies accessibility guidelines across iOS and Android.',
        },
        {
          id: 'mq2',
          question: 'Why should long mobile feeds use a virtualized list component?',
          options: [
            'It renders only visible items (plus a small buffer), preserving memory and frame rate.',
            'It disables scrolling animations completely.',
            'It forces all images to load sequentially before boot.',
            'It turns mobile layouts into desktop tables.',
          ],
          correctIndex: 0,
          explanation:
            'Virtualization recycles off-screen rows so RAM stays low even with thousands of records.',
        },
        {
          id: 'mq3',
          question: 'Why do mobile layouts need safe-area insets?',
          options: [
            'To keep text centered vertically on monitors.',
            'To prevent interactive controls from colliding with notches, rounded corners, and home gesture bars.',
            'To boost Wi-Fi signal strength.',
            'To shrink font sizes automatically.',
          ],
          correctIndex: 1,
          explanation:
            'Safe-area padding keeps headers and bottom navigation bars clear of physical device cutouts and system chrome.',
        },
      ],
    },
  },
  {
    id: 'modern-sql-postgres',
    slug: 'modern-sql-postgres',
    title: 'Modern SQL & Relational Database Design',
    shortDescription:
      'Normalize schemas cleanly, write expressive window queries, and diagnose slow Postgres execution plans.',
    description:
      'Databases last decades longer than frontend frameworks. Learn how to model clean relational tables with meaningful constraints, solve real reporting problems with CTEs and window functions, and read EXPLAIN ANALYZE output like a seasoned backend engineer.',
    category: 'Databases & SQL',
    level: 'Beginner',
    rating: 4.9,
    reviewCount: 688,
    enrolledCount: 5120,
    durationHours: 9.5,
    durationLabel: '9h 30m',
    updatedAt: 'November 2026',
    language: 'English',
    price: 0,
    artworkVariant: 'sql',
    instructor: {
      name: 'Rachel Alvarez',
      role: 'Staff Database Engineer',
      company: 'Harbor Ledger',
      bio: 'Rachel maintains high-volume PostgreSQL clusters supporting financial settlements and real-time analytics.',
      initials: 'RA',
      coursesCount: 2,
      studentsCount: '9,730',
      rating: 4.9,
    },
    learningOutcomes: [
      'Design normalized relational schemas with primary, foreign, and check constraints',
      'Write readable CTEs, running totals, and ranking queries using window functions',
      'Select effective B-tree and composite indexes based on real query patterns',
    ],
    prerequisites: ['No prior SQL experience required; ideal for beginners and developers'],
    modules: [
      {
        id: 'sql-m1',
        title: 'Expressive Queries & Schema Integrity',
        lessons: [
          {
            id: 'sql-1-1',
            title: 'Window Functions for Analytics',
            duration: '13:15',
            durationMinutes: 13,
            isPreview: true,
            summary:
              'Calculate rankings, rolling 7-day averages, and period-over-period comparisons without losing row-level detail.',
            keyTakeaways: [
              'PARTITION BY defines subgroups without collapsing rows like GROUP BY.',
              'Combine LAG() and COALESCE() for clean month-over-month deltas.',
            ],
            codeExample: {
              language: 'sql',
              label: 'rolling_revenue.sql',
              code: `SELECT\n  day,\n  daily_revenue,\n  ROUND(\n    AVG(daily_revenue) OVER (\n      ORDER BY day\n      ROWS BETWEEN 6 PRECEDING AND CURRENT ROW\n    ),\n    2\n  ) AS avg_7d_revenue\nFROM daily_sales\nORDER BY day;`,
            },
          },
          {
            id: 'sql-1-2',
            title: 'Composite Indexes & Column Order',
            duration: '16:00',
            durationMinutes: 16,
            summary:
              'Understand leftmost prefix rules so your indexes speed up both WHERE filters and ORDER BY clauses.',
            keyTakeaways: [
              'Place equality predicates before range predicates in composite B-tree indexes.',
              'Every extra index speeds reads slightly while adding write amplification.',
            ],
          },
        ],
      },
    ],
    quiz: {
      title: 'SQL & Postgres Fundamentals Quiz',
      passingScore: 70,
      estimatedMinutes: 6,
      questions: [
        {
          id: 'sq1',
          question: 'How does a SQL window function differ from GROUP BY?',
          options: [
            'Window functions compute aggregates across related rows while preserving each individual row.',
            'Window functions delete duplicate rows automatically.',
            'GROUP BY can only run inside temporary tables.',
            'Window functions do not support ORDER BY.',
          ],
          correctIndex: 0,
          explanation:
            'Window functions let you attach rankings or rolling averages directly alongside raw row details.',
        },
        {
          id: 'sq2',
          question: 'What is the trade-off of adding too many indexes to a write-heavy table?',
          options: [
            'SELECT queries become impossible to run.',
            'INSERT, UPDATE, and DELETE operations slow down because each index must be maintained.',
            'Foreign keys stop enforcing referential integrity.',
            'Rows become alphabetically scrambled.',
          ],
          correctIndex: 1,
          explanation:
            'Indexes accelerate targeted reads but add storage overhead and extra work on every write.',
        },
        {
          id: 'sq3',
          question: 'Which SQL clause filters rows *after* GROUP BY aggregation has occurred?',
          options: ['WHERE', 'HAVING', 'JOIN', 'DISTINCT'],
          correctIndex: 1,
          explanation:
            'WHERE filters individual rows before grouping; HAVING filters aggregated groups afterward.',
        },
      ],
    },
  },
  {
    id: 'product-strategy-analytics',
    slug: 'product-strategy-analytics',
    title: 'Product Metrics, Retention & Growth Analytics',
    shortDescription:
      'Define meaningful north-star metrics, analyze user cohorts, and prioritize roadmap bets with evidence.',
    description:
      'Strong product decisions combine customer empathy with crisp measurement. Learn how to construct activation funnels, diagnose retention curves, avoid vanity metrics, and run disciplined quarterly roadmap reviews.',
    category: 'Product & Analytics',
    level: 'Beginner',
    rating: 4.8,
    reviewCount: 406,
    enrolledCount: 4320,
    durationHours: 8,
    durationLabel: '8h 00m',
    updatedAt: 'December 2026',
    language: 'English',
    price: 49,
    artworkVariant: 'analytics',
    instructor: {
      name: 'Nadia Benali',
      role: 'VP of Product',
      company: 'Metricly',
      bio: 'Nadia advises B2B SaaS teams on activation onboarding, self-serve pricing, and retention modeling.',
      initials: 'NB',
      coursesCount: 2,
      studentsCount: '7,600',
      rating: 4.8,
    },
    learningOutcomes: [
      'Separate leading behavioral indicators from lagging vanity metrics',
      'Read cohort retention triangles to spot genuine product-market fit',
      'Pair quantitative funnel drop-offs with targeted qualitative user interviews',
    ],
    prerequisites: ['No technical prerequisites; open to designers, PMs, and engineers'],
    modules: [
      {
        id: 'pm-m1',
        title: 'Measuring Real User Value',
        lessons: [
          {
            id: 'pm-1-1',
            title: 'Flattening the Retention Curve',
            duration: '12:30',
            durationMinutes: 13,
            isPreview: true,
            summary:
              'Understand why retention—not raw top-of-funnel signups—determines long-term compounding growth.',
            keyTakeaways: [
              'Group users by signup week or month to distinguish acquisition noise from product health.',
              'Focus activation work on the first moment a new learner experiences clear value.',
            ],
          },
          {
            id: 'pm-1-2',
            title: 'Avoiding Vanity Metrics in Reviews',
            duration: '10:45',
            durationMinutes: 11,
            summary:
              'Reframe cumulative totals into actionable rates paired with clear timeframes and baselines.',
            keyTakeaways: [
              'Cumulative signups only go up; weekly active retention reveals truth.',
              'Always pair a target metric with a counter-metric to prevent gaming.',
            ],
          },
        ],
      },
    ],
    quiz: {
      title: 'Product Analytics Checkpoint',
      passingScore: 70,
      estimatedMinutes: 5,
      questions: [
        {
          id: 'pmq1',
          question: 'Which metric best guards against gaming a signup-volume goal?',
          options: [
            'Total lifetime pageviews',
            'Day-30 active retention rate (a counter-metric)',
            'Number of internal meetings held',
            'Email subject line length',
          ],
          correctIndex: 1,
          explanation:
            'Pairing acquisition goals with retention counter-metrics ensures growth reflects genuinely satisfied users.',
        },
        {
          id: 'pmq2',
          question: 'Why are cumulative user totals often considered vanity metrics?',
          options: [
            'They can only increase over time and hide recent drops in engagement or churn.',
            'They require SQL window functions to compute.',
            'They are too granular for executive summaries.',
            'They expire after 24 hours.',
          ],
          correctIndex: 0,
          explanation:
            'Cumulative charts mask whether new cohorts are staying active or leaving shortly after signup.',
        },
        {
          id: 'pmq3',
          question: 'What visual pattern on a cohort retention curve indicates healthy product-market fit?',
          options: [
            'A curve that drops steadily to 0%',
            'A curve that flattens out horizontally above zero over time',
            'Random vertical spikes every Tuesday',
            'A single horizontal line at 100% with 1 user',
          ],
          correctIndex: 1,
          explanation:
            'A flattening curve shows a loyal core of users who repeatedly return for ongoing value.',
        },
      ],
    },
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Samira Patel',
    role: 'Frontend Developer',
    company: 'Redwood Financial',
    initials: 'SP',
    course: 'Full-Stack React & TypeScript Architecture',
    quote:
      'Before Learnwell, I kept hitting TypeScript walls whenever our dashboard state grew complex. After completing the React architecture track and quiz project, I refactored our team’s table module and cut rendering lag in half within a month.',
  },
  {
    id: 't2',
    name: 'Jonas Berg',
    role: 'Operations Analyst',
    company: 'Helio Logistics',
    initials: 'JB',
    course: 'Applied Data Science & Statistical Analysis',
    quote:
      'Our weekly reports used to rely on fragile spreadsheet copy-pastes. The SQL and Data Science lessons gave me a repeatable workflow—now I deliver clean cohort summaries in twenty minutes instead of half a day.',
  },
  {
    id: 't3',
    name: 'Maya Lin',
    role: 'Product Designer',
    company: 'Cairn Software',
    initials: 'ML',
    course: 'Product Design & UI Systems Mastery',
    quote:
      'The typography and contrast modules are refreshingly practical. No fluff or vague moodboards—just concrete spatial math and token patterns my engineering partners genuinely appreciate during handoff.',
  },
];

export const FAQS = [
  {
    category: 'Getting Started',
    question: 'Do I need any prior experience to enroll in Learnwell courses?',
    answer:
      'Every course clearly labels its level—Beginner, Intermediate, or Advanced—along with prerequisites on the course details page. Beginner tracks assume zero prior coding or analytics experience.',
  },
  {
    category: 'Getting Started',
    question: 'How is my learning progress saved?',
    answer:
      'Your enrollments, completed lessons, personal notes, quiz scores, preferences, and earned certificates are saved automatically in your browser using localStorage so you can close the tab and pick right back up.',
  },
  {
    category: 'Courses & Learning',
    question: 'Can I preview lessons before enrolling?',
    answer:
      'Yes. Open any course details page and click a lesson marked Preview, or start learning directly to explore the curriculum structure, lesson takeaways, and code examples.',
  },
  {
    category: 'Courses & Learning',
    question: 'Can I take notes during video lessons?',
    answer:
      'Yes. Every lesson inside the Learning Studio includes a dedicated Notes tab that saves automatically per lesson in your browser storage so you can revisit key ideas anytime.',
  },
  {
    category: 'Quizzes & Certificates',
    question: 'How do I earn a Learnwell course certificate?',
    answer:
      'Complete the course assessment quiz with a score of 70% or higher. As soon as you pass, your personalized certificate is automatically generated with a unique credential ID inside your Certificates page.',
  },
  {
    category: 'Quizzes & Certificates',
    question: 'Can I retake a quiz if I do not pass on the first try?',
    answer:
      'Absolutely. You can review the detailed explanation for every question after submitting and retake any quiz as many times as needed. Your highest score is always preserved.',
  },
  {
    category: 'Account & Billing',
    question: 'Are certificates printable as PDFs?',
    answer:
      'Yes. Open any earned certificate and click Print / Save PDF to generate a clean, high-resolution landscape diploma suitable for saving or sharing.',
  },
  {
    category: 'Account & Billing',
    question: 'Is this demo connected to a payment processor?',
    answer:
      'No. Learnwell runs completely in the browser with sample course data and simulated authentication—clicking Enroll Now grants immediate access with no payment required.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Claire Henderson',
    role: 'Co-founder & Chief Executive',
    initials: 'CH',
    bio: 'Former curriculum director focused on turning complex technical disciplines into calm, structured self-paced paths.',
  },
  {
    name: 'David Chen',
    role: 'Head of Engineering Curriculum',
    initials: 'DC',
    bio: 'Principal frontend engineer specializing in React, TypeScript, accessibility, and resilient architecture.',
  },
  {
    name: 'Dr. Priya Nair',
    role: 'Director of Data & AI',
    initials: 'PN',
    bio: 'Applied statistician passionate about honest visualizations, reproducible analysis, and practical experimentation.',
  },
  {
    name: 'Elena Morales',
    role: 'Head of Design Education',
    initials: 'EM',
    bio: 'Staff product designer leading systems thinking, typographic craft, and accessible interface standards.',
  },
];

export function getCourseById(id: string): Course | undefined {
  return COURSES.find((c) => c.id === id || c.slug === id);
}

export function getAllLessons(course: Course) {
  return course.modules.flatMap((m) =>
    m.lessons.map((l) => ({ ...l, moduleId: m.id, moduleTitle: m.title }))
  );
}
