// Tech Logos
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cppLogo from './assets/tech_logo/cpp.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import figmaLogo from './assets/tech_logo/figma.png';
import authjsLogo from './assets/tech_logo/authjs.jpg';

// Project Logos
import confesselyLogo from './assets/work_logo/confessely.png';
import inkverseLogo from './assets/work_logo/inkverse.png';

// Education Logos
import mitLogo from './assets/education_logo/mit.jpg';

// Skills Section
export const SkillsInfo = [
  {
    title: 'Languages',
    skills: [
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'TypeScript', logo: typescriptLogo },
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'Next.js', logo: nextjsLogo },
      { name: 'React.js', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'Figma', logo: figmaLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Express.js', logo: expressjsLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Auth.js', logo: authjsLogo },
      { name: 'Firebase', logo: firebaseLogo },
    ],
  },
  {
    title: 'Tools & Frameworks',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      
    ],
  },
];

// Projects Section
export const projects = [
  {
    id: 0,
    title: 'Confessely',
    description:
      'An anonymous user interaction website built with Next.js (App Router), Server-side Rendering (SSR), Tailwind CSS and Framer Motion for animations. Secure login using Auth.js with JWT and scalable NoSQL database with MongoDB.',
    image: confesselyLogo,
    tags: ['Next.js', 'TailwindCSS', 'MongoDB', 'Auth.js', 'Framer Motion'],
    webapp: 'https://confessly-orcin.vercel.app/',
  },
  {
    id: 1,
    title: 'InkVerse – An Art School',
    description:
      'Writing-centric UI project with Next.js (App Router), reusable components, scroll-triggered animations, and best SEO practices. Built with TailwindCSS and React.js for modular and accessible UI.',
    image: inkverseLogo,
    tags: ['Next.js', 'React.js', 'TailwindCSS', 'Framer Motion', 'UI/UX'],
    webapp: 'https://ink-verse-an-art-school.vercel.app/',
  },
];

// Education Section
export const education = [
  {
    id: 0,
    img: mitLogo,
    school: 'Madhav Institute of Technology & Science, Gwalior',
    degree: 'Bachelor of Technology in Electronics & Telecommunication',
    date: '2023 - 2027',
    grade: 'GPA: 7.8',
    desc: 'Focused on technical skills including web development, data structures, and programming. Participated in coding projects and team collaborations.',
  },
];

// Experiences Section
export const experiences = [
  {
    id: 0,
    role: 'FullStack Developer',
    company: 'Self Projects / Portfolio Work',
    date: '2023 - Present',
    desc: 'Building modern, responsive web applications using Next.js, React.js, TailwindCSS. Focused on UI/UX and secure authentication using Auth.js and Firebase. Managed projects like Confessely and InkVerse.',
    skills: ['Next.js', 'React.js', 'TailwindCSS', 'MongoDB', 'Auth.js', 'Firebase'],
  },
];
