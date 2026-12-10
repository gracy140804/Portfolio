export const PROJECTS = [
  {
    id: 'zway-taxi',
    title: 'Zway Taxi',
    subtitle: 'Taxi Service & Booking Platform',
    category: 'web',
    featured: true,
    year: '2026',
    image: 'images/zway_taxi.png',
    stack: ['WordPress', 'Booking Flow', 'WhatsApp Integration'],
    summary:
      'Implemented WhatsApp-based booking and direct customer communication features for a regional taxi service website.',
    highlights: [
      'Built vehicle category pages (Sedan, SUV, MUV) with structured tariff tables.',
      'Implemented pickup/drop location inputs, distance-based fare estimates, and streamlined WhatsApp booking requests.',
      'Optimized mobile booking steps for quick on-the-go customer enquiries.',
    ],
    liveUrl: null,
    detailUrl: 'wordpress-projects.html#zway-taxi',
  },
  {
    id: 'sweet-heaven',
    title: 'Sweet Heaven',
    subtitle: 'Bakery E-Commerce Storefront',
    category: 'ecommerce',
    featured: true,
    year: '2026',
    image: 'images/sweet_heaven_bakery.png',
    stack: ['WordPress', 'WooCommerce', 'Elementor Pro', 'Click to Chat'],
    summary:
      'Integrated a click-to-chat feature for customer enquiries alongside custom cake variations on a bakery e-commerce website.',
    highlights: [
      'Configured WooCommerce product variations (half kg / 1 kg, egg / eggless) for cakes, desserts, and baked goods.',
      'Integrated Click to Chat so customers can place custom order enquiries directly from product pages.',
      'Customized page layouts with Elementor Pro for consistent display across desktop and mobile.',
    ],
    liveUrl: 'https://byteskew.com/web%20tech/',
    detailUrl: 'wordpress-projects.html#sweet-heaven',
  },
  {
    id: 'redoyoou',
    title: 'Redoyoou',
    subtitle: 'Shopify Apparel Storefront',
    category: 'ecommerce',
    featured: true,
    year: '2026',
    image: 'images/redoyoou_shopify.png',
    stack: ['Shopify', 'Storefront UI', 'Navigation Design'],
    summary:
      'Coordinated client feedback to refine a Shopify t-shirt storefront, catalog structure, and customer navigation.',
    highlights: [
      'Individually configured storefront pages, collection menus, and product presentation sections in Shopify.',
      'Incorporated iterative client feedback to simplify browsing and checkout clarity.',
      'Verified responsive behavior across mobile and desktop shopping flows.',
    ],
    liveUrl: 'https://redoyoou.com/',
    detailUrl: 'wordpress-projects.html#redoyoou',
  },
  {
    id: 'clowak-innovations',
    title: 'Clowak Innovations',
    subtitle: 'Business Landing Page',
    category: 'web',
    featured: false,
    year: '2026',
    image: 'images/clowak_innovations.png',
    stack: ['AI-Assisted Dev', 'Netlify', 'Responsive UI'],
    summary:
      'Designed and deployed a clean corporate landing page focused on clear service communication and fast load times.',
    highlights: [
      'Translated client requirements into clear service sections and call-to-action flows.',
      'Leveraged AI-assisted web development tools for rapid layout iteration.',
      'Deployed and hosted the production site on Netlify.',
    ],
    liveUrl: 'http://clowakinnovations.com',
    detailUrl: 'wordpress-projects.html#clowak',
  },
  {
    id: 'enset-farm',
    title: 'Enset Farm',
    subtitle: 'Agricultural Business Website',
    category: 'web',
    featured: false,
    year: '2026',
    image: 'images/enset_farm.png',
    stack: ['WordPress', 'AI-Assisted Dev', 'Netlify'],
    summary:
      'Created a responsive business website presenting company offerings, brand identity, and enquiry paths.',
    highlights: [
      'Structured content hierarchy for clear product and company storytelling.',
      'Customized visual themes and responsive breakpoints across devices.',
      'Deployed and maintained via Netlify hosting.',
    ],
    liveUrl: 'http://ensectfarm.com',
    detailUrl: 'wordpress-projects.html#enset-farm',
  },
  {
    id: 'vision-one',
    title: 'Vision One',
    subtitle: 'EMS & Help Portal',
    category: 'web',
    featured: false,
    year: '2026',
    image: 'images/vision_one.png',
    stack: ['Web Development', 'Portal UI', 'Interface Customization'],
    summary:
      'Contributed to interface sections and layout refinements for an employee management and help portal.',
    highlights: [
      'Customized assigned UI components to improve clarity and visual consistency.',
      'Collaborated with the team to align portal sections with operational workflows.',
    ],
    liveUrl: null,
    detailUrl: 'wordpress-projects.html#vision-one',
  },
  {
    id: 'client-portfolio',
    title: 'Client Portfolio Websites',
    subtitle: 'Personal Branding Builds',
    category: 'web',
    featured: false,
    year: '2026',
    image: 'images/client_portfolio.png',
    stack: ['WordPress', 'Personal Branding', 'Netlify'],
    summary:
      'Built customized portfolio websites for individual clients featuring projects, credentials, and contact workflows.',
    highlights: [
      'Tailored layout structure and typography to each client’s career profile.',
      'Configured responsive layouts and Netlify deployment.',
    ],
    liveUrl: 'https://gunasekarme.netlify.app',
    detailUrl: 'wordpress-projects.html#client-portfolio',
  },
  {
    id: 'telehealth-ai',
    title: 'Multimodal AI Telehealth Platform',
    subtitle: 'MCA Final-Year Academic Project',
    category: 'ai',
    featured: false,
    year: '2026',
    image: 'images/project_telehealth.jpg',
    stack: ['Python', 'Flask', 'TensorFlow', 'MySQL'],
    summary:
      'AI-driven telehealth consultation platform supporting voice/text symptom entry and specialist recommendation.',
    highlights: [
      'Implemented speech-to-text symptom entry and Med-BERT analysis for specialist routing.',
      'Designed distinct Patient, Doctor, and Admin workflows including appointments, video consultations, and prescriptions.',
    ],
    liveUrl: 'https://github.com/gracy140804/multimodel_ai_telehealth',
    detailUrl: 'telehealth-project.html',
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio Website',
    subtitle: 'Interactive Web Resume',
    category: 'web',
    featured: false,
    year: '2026',
    image: 'images/portfolio_new.png',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'GitHub Pages'],
    summary:
      'Hand-crafted responsive personal portfolio showcasing customer support credentials, web projects, and academic background.',
    highlights: [
      'Built custom responsive layouts, interactive project filtering, and accessible modal case study views.',
      'Published and version-controlled using Git and GitHub Pages.',
    ],
    liveUrl: 'https://gracy140804.github.io/Portfolio/',
    detailUrl: 'wordpress-projects.html#personal-portfolio',
  },
];

export const FILTER_OPTIONS = [
  { id: 'all', label: 'All Projects' },
  { id: 'featured', label: 'Resume Highlights' },
  { id: 'ecommerce', label: 'E-Commerce' },
  { id: 'web', label: 'Web & Service' },
  { id: 'ai', label: 'AI & Academic' },
];

export function filterProjects(projects, filterId) {
  if (!Array.isArray(projects)) return [];
  if (!filterId || filterId === 'all') return projects;
  if (filterId === 'featured') {
    return projects.filter((project) => project.featured);
  }
  return projects.filter((project) => project.category === filterId);
}

export function getProjectById(projects, id) {
  if (!Array.isArray(projects) || !id) return null;
  return projects.find((project) => project.id === id) || null;
}

export function getCategoryCounts(projects) {
  const counts = { all: 0, featured: 0, ecommerce: 0, web: 0, ai: 0 };
  if (!Array.isArray(projects)) return counts;
  counts.all = projects.length;
  for (const project of projects) {
    if (project.featured) counts.featured += 1;
    if (project.category in counts) counts[project.category] += 1;
  }
  return counts;
}

export const RESUME_TEMPLATES = ['editorial', 'classic'];

export function resolveResumeTemplate(template) {
  return RESUME_TEMPLATES.includes(template) ? template : 'editorial';
}
