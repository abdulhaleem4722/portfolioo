export const about = [
  "I'm a full stack developer with 2.5 years of coding experience. I build complete web applications, including custom content management systems (CMS), from interface to database.",
  "I've completed a number of real-world projects, and I'm keen to explore AI and bring it into the products I build. Coding is both my work and my hobby.",
]
export const highlights = [
  { value: '2.5 years', label: 'Coding experience' },
  { value: 'BS SE, 3rd year', label: 'Federal University, HITMS' },
  { value: 'Full stack', label: 'Web apps and CMS' },
]

export const skills = {
  Frontend: ['React', 'JavaScript', 'Tailwind CSS', 'HTML / CSS', 'WebRTC'],
  Backend: ['Node.js', 'Express', 'REST APIs', 'Socket.io', 'CMS'],
  'Database and tools': ['MongoDB', 'Git / GitHub', 'Cloudinary', 'Vercel'],
}

export const projects = [
  {
    title: 'PingTalk',
    description: [
      'PingTalk is a full stack real-time chat application inspired by WhatsApp, built with the MERN stack, Socket.io and WebRTC.',
      'Users sign up with a 6-digit email code, then chat in real time, share images and voice notes, post statuses that expire and make one-to-one voice calls.',
    ],
    features: [
      'Email OTP signup with JWT login',
      'Text, image and voice messages',
      'Typing indicator, online status and read receipts',
      'Photo, video and text statuses with viewers list',
      'Voice calls over WebRTC with call history',
    ],
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.io', 'WebRTC', 'Tailwind CSS', 'Cloudinary'],
    images: [
      { label: 'Chat', src: '/projects/pingtalk.png' },
      { label: 'Sign up', src: '/projects/pingtalk-signup.png' },
    ],
    live: 'https://ping-talk-rho.vercel.app',
    code: 'https://github.com/abdulhaleem4722/PingTalk',
  },

    {
    title: 'Envol Solutions',
       description: [
      'A paid project: a multi-page website for a digital agency, built from design to development. I continue to work with the team remotely on a project basis as a full stack developer.',
    ],
    features: [
      'Home, services, portfolio, pricing, about and contact pages',
      'Separate detail page for each service',
      'Contact form powered by Web3Forms',
      'Tawk.to live chat integration',
      'FAQ, privacy policy and terms pages',
    ],
    tech: ['React', 'React Router', 'Tailwind CSS', 'Vite'],
    images: [
      { label: 'Home', src: '/projects/envol-home.png' },
      { label: 'Services', src: '/projects/envol-services.png' },
    ],
    live: 'https://envolsolutions.com/',
    code: 'https://github.com/abdulhaleem4722/envol-solutions',
  },

    {
    title: 'Kashif SEO Expert',
    description: [
      'A paid client project: a website for a freelance SEO specialist, built with React with a CMS for managing its content.',
    ],
    features: [
      'Services, skills and tools sections',
      'Case studies and client testimonials',
      'FAQ section',
      'Contact form and WhatsApp link',
      'CMS for content updates',
            'SEO blog with categories',
    ],
    tech: ['React', 'CMS'],
       images: [
      { label: 'Home', src: '/projects/kashif-home.png' },
      { label: 'Blog', src: '/projects/kashif-blog.png' },
    ],
    live: 'https://kashifseoexpert.com/',
    code: '',
  },
    {
    title: 'PortfolioForge',
    description: [
      'A portfolio builder for developers: fill in your details, watch a live preview and download the finished site as a single HTML file.',
    ],
    features: [
      'Live preview while typing',
      'Three templates: Modern, Developer and Executive',
      'Photo and project image upload',
      'Progress saved automatically in the browser',
      'One-click HTML download',
    ],
    tech: ['React', 'React Router', 'Tailwind CSS', 'Vite', 'Local Storage'],
    images: [
      { label: 'Builder', src: '/projects/forge-builder.png' },
      { label: 'Preview', src: '/projects/forge-preview.png' },
    ],
    live: 'https://portfolio-forge-iota.vercel.app/', 
    code: 'https://github.com/abdulhaleem4722/PortfolioForge',
  },
]

export const services = [
  { title: 'Business websites', text: 'Company sites, landing pages and portfolios.' },
  { title: 'E-commerce', text: 'Online stores with cart, checkout and payments.' },
  { title: 'Dashboards and admin panels', text: 'Custom CMS, reports and inventory.' },
  { title: 'Management systems', text: 'Software for schools, clinics, hostels and cafes.' },
  { title: 'Real-time apps', text: 'Chat, notifications and live tracking.' },
  { title: 'Booking systems', text: 'Appointments, hotel and ticket booking.' },
  { title: 'Social apps', text: 'Profiles, posts, comments and follows.' },
  { title: 'Learning platforms', text: 'Courses, quizzes and student progress.' },
  { title: 'SaaS products', text: 'Subscription tools, CRM and invoicing.' },
  { title: 'APIs and integrations', text: 'Mobile backends, payments, email and maps.' },
  { title: 'AI features', text: 'Chatbots, summaries and smart search.' },
]
export const contact = {
  email: 'abdulhaleem47222@gmail.com',
  github: 'https://github.com/abdulhaleem4722',
  linkedin: 'https://www.linkedin.com/in/abdul-haleem-bhayo-895717351',
}