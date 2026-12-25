export const about =
  'I am a full stack developer who builds fast, clean and responsive web apps.'

export const skills = {
  Frontend: ['React', 'JavaScript', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express', 'REST APIs'],
  'Database and tools': ['MongoDB', 'Git', 'GitHub'],
}

export const projects = [1, 2, 3].map((n) => ({
  title: `Project ${n}`,
  description: 'Short description of the problem and your solution.',
  tech: ['React', 'Node.js'],
  live: '#',
  code: '#',
}))

export const services = [
  { title: 'Websites', text: 'Responsive business and landing pages.' },
  { title: 'Web apps', text: 'Frontend, backend and database.' },
  { title: 'APIs', text: 'Secure and well structured REST APIs.' },
]

export const contact = {
  email: 'you@example.com',
  github: '#',
  linkedin: '#',
}