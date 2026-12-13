export interface Skill {
  name: string;
  category: string;
  mark: string;
}

export interface Project {
  name: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
}

export const CONTACT_EMAIL = 'kikimusau556@gmail.com';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/your-profile/';

export const SKILLS: Skill[] = [
  { name: 'HTML', category: 'Markup', mark: 'H5' },
  { name: 'CSS', category: 'Styling', mark: 'C3' },
  { name: 'JavaScript', category: 'Programming', mark: 'JS' },
  { name: 'TypeScript', category: 'Programming', mark: 'TS' },
  { name: 'Angular', category: 'Framework', mark: 'A' },
  { name: 'Python', category: 'Programming', mark: 'Py' },
  { name: 'C++', category: 'Programming', mark: 'C++' },
  { name: 'Git & GitHub', category: 'Version control', mark: 'Git' },
  { name: 'Docker', category: 'Tools', mark: 'D' },
  { name: 'MySQL', category: 'Database', mark: 'SQL' },
  { name: 'Node.js', category: 'Runtime', mark: 'Node' },
];

export const PROJECTS: Project[] = [
  {
    name: 'JHUB Innovation Support',
    eyebrow: 'INTERNSHIP · IN PROGRESS',
    description:
      'Contributing to a real-world innovation support project as a Software Developer Intern at JHUB Africa. Project details will grow as the work progresses.',
    image: '/projects/jhub-project.svg',
    imageAlt: 'Abstract navy illustration representing the JHUB Innovation Support project',
    technologies: ['Project details coming soon'],
  },
  {
    name: 'Personal Portfolio',
    eyebrow: 'PERSONAL PROJECT',
    description:
      'A considered home for my work, learning journey and ideas, designed to evolve alongside my skills.',
    image: '/projects/portfolio-project.svg',
    imageAlt: 'Abstract editorial portfolio page preview',
    technologies: ['Angular', 'TypeScript', 'CSS'],
  },
  {
    name: 'Next up',
    eyebrow: 'PROJECT PLACEHOLDER',
    description:
      'A space for the next idea I bring to life. New projects can be added here by updating the project data file.',
    image: '/projects/next-project.svg',
    imageAlt: 'Abstract placeholder project artwork',
    technologies: ['Your technologies here'],
  },
];
