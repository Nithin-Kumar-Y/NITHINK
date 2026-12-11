export interface NavLinkItem {
  label: string;
  href: string;
}

export interface QuickStat {
  value: string;
  label: string;
  detail: string;
}

export interface NithinkBranch {
  id: 'devclub' | 'software';
  name: string;
  subtitle: string;
  description: string;
  offerings: string[];
  ctaLabel: string;
  inquiryTopic: 'NITHINK devClub' | 'NITHINK SOFTWARE';
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ProjectCaseStudy {
  id: string;
  title: string;
  category: string;
  year: string;
  problem: string;
  role: string;
  approach: string;
  techStack: string[];
  result: string;
  links: {
    github?: string;
    live?: string;
    caseStudy?: string;
  };
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface CodingProfile {
  id: string;
  platform: string;
  handle: string;
  highlight: string;
  summary: string;
  url: string;
}

export interface EducationItem {
  institution: string;
  credential: string;
  period: string;
  score: string;
  details: string;
}

export type ContactTopic = 'NITHINK devClub' | 'NITHINK SOFTWARE' | 'Other';

/**
 * Centralized portfolio configuration.
 * Edit text, links, images, skills, education, or add new projects here
 * without touching any UI components.
 */
export const portfolioConfig = {
  // Swap profile photo or NITHINK logo paths here in one place
  assets: {
    profilePhoto: '/assets/aistudio/nith_246e4ecd.jpeg',
    profilePhotoAlt: 'Portrait of Nithin Kumar Y, Founder of NITHINK',
    logo: '/assets/aistudio/NITHINK_LOGO_prototype_de587028.png',
    logoAlt: 'NITHINK brand logo',
  },

  seo: {
    title: 'Nithin Kumar Y — Founder of NITHINK',
    description:
      'Computer Science student building AI-powered full-stack applications, and running NITHINK, a one-person software and growth company.',
    siteName: 'NITHINK',
  },

  person: {
    name: 'Nithin Kumar Y',
    brandName: 'NITHINK',
    location: 'Mysuru, India',
    headline: 'Nithin Kumar Y: Founder of NITHINK',
    subline:
      'Computer Science student building AI-powered full-stack applications, and running NITHINK, a one-person software and growth company.',
    motto: 'Rejections meant for bigger goal set.',
    email: 'nithinkumar.y.2050@gmail.com',
    socials: {
      github: 'https://github.com/Nithin-Kumar-Y',
      linkedin: 'https://www.linkedin.com/in/nithin-kumar-y-0b54b1375',
    },
  },

  navLinks: [
    { label: 'About', href: '#about' },
    { label: 'NITHINK', href: '#nithink' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Profiles', href: '#profiles' },
    { label: 'Contact', href: '#contact' },
  ] as NavLinkItem[],

  about: {
    heading: 'Building with fundamentals, shipping with intent.',
    paragraphs: [
      'I am a Computer Science and Engineering undergraduate at JSS Science and Technology University, Mysuru (expected graduation 2029), maintaining a 9.21 CGPA while spending my time outside lectures solving algorithmic problems and building software.',
      'I started NITHINK to hold myself to real engineering standards early—combining disciplined client-style software execution with a student community where peers learn, ship, and grow together.',
    ],
    interests: [
      'Data Structures & Algorithms',
      'AI Applications',
      'Backend Systems',
      'Automation Tools',
    ],
    quickStats: [
      {
        value: '9.21',
        label: 'CGPA',
        detail: 'JSS STU, Mysuru (IIIrd Sem)',
      },
      {
        value: '450+',
        label: 'LeetCode Problems',
        detail: 'Consistent daily DSA practice',
      },
      {
        value: '2',
        label: 'Hackathon Projects',
        detail: 'Built under tight deadlines',
      },
      {
        value: '2029',
        label: 'B.E. CSE',
        detail: 'Expected graduation year',
      },
    ] as QuickStat[],
  },

  nithink: {
    name: 'NITHINK',
    tagline: 'NITHINK is a software service and personal growth foundation.',
    motto: 'Rejections meant for bigger goal set.',
    branches: [
      {
        id: 'devclub',
        name: 'NITHINK devClub',
        subtitle: 'Student Campus Community',
        description:
          'A peer-driven campus club built for student developers who want to move beyond classroom theory by building, reviewing, and competing together.',
        offerings: [
          'Collaborative peer learning sessions',
          'Hands-on technical workshops',
          'Group peer projects from idea to repo',
          'Structured hackathon preparation',
          'Supportive community for student developers',
        ],
        ctaLabel: 'Join the Club',
        inquiryTopic: 'NITHINK devClub',
      },
      {
        id: 'software',
        name: 'NITHINK SOFTWARE',
        subtitle: 'Software Services',
        description:
          'Focused, pragmatic software delivery for founders, teams, and organizations looking for reliable engineering without agency bloat.',
        offerings: [
          'Custom web applications',
          'AI-powered applications and workflows',
          'Backend and API development',
          'Process automation tools',
          'Ongoing project maintenance and support',
        ],
        ctaLabel: 'Work With Me',
        inquiryTopic: 'NITHINK SOFTWARE',
      },
    ] as NithinkBranch[],
    howWeWork: {
      heading: 'How we work',
      lead: 'Every project—whether a client engagement or a club build—is treated like a real client project.',
      steps: [
        {
          step: '01',
          title: 'Clear Brief',
          description: 'Define the problem, goals, constraints, and success criteria up front.',
        },
        {
          step: '02',
          title: 'Scoped Delivery',
          description: 'Break work into focused milestones with honest timelines and working increments.',
        },
        {
          step: '03',
          title: 'Documentation',
          description: 'Write clean setup notes, API contracts, and handover docs that last.',
        },
        {
          step: '04',
          title: 'Retrospective',
          description: 'Review what worked, what slowed us down, and what to sharpen next time.',
        },
      ] as ProcessStep[],
    },
  },

  /**
   * Projects Case-Study List.
   * To add a new project later, simply append a single object matching ProjectCaseStudy:
   *
   * {
   *   id: 'my-project-slug',
   *   title: 'Project Name',
   *   category: 'AI Application',
   *   year: '2026',
   *   problem: 'Concise statement of the problem solved.',
   *   role: 'Solo Developer / Backend Lead',
   *   approach: 'Architecture and technical decisions taken.',
   *   techStack: ['Python', 'FastAPI', 'TypeScript'],
   *   result: 'Concrete measurable outcome or takeaway.',
   *   links: {
   *     github: 'https://github.com/Nithin-Kumar-Y/...',
   *     live: 'https://...',
   *   },
   * }
   */
  projects: [] as ProjectCaseStudy[],

  skills: [
    {
      category: 'Languages',
      items: ['Python', 'C++', 'C', 'HTML', 'CSS'],
    },
    {
      category: 'Web & Backend',
      items: ['FastAPI'],
    },
    {
      category: 'CS Fundamentals',
      items: ['Data Structures & Algorithms', 'OOPS'],
    },
    {
      category: 'Tools',
      items: ['Git', 'GitHub', 'VS Code'],
    },
  ] as SkillGroup[],

  codingProfiles: {
    profiles: [
      {
        id: 'leetcode',
        platform: 'LeetCode',
        handle: '@pheonix_nithin',
        highlight: '450+ problems solved',
        summary:
          'Daily problem solving focused on clean time-and-space complexity trade-offs and pattern recognition.',
        url: 'https://leetcode.com/u/pheonix_nithin/',
      },
      {
        id: 'hackerrank',
        platform: 'HackerRank',
        handle: '@nithinkumar_y_21',
        highlight: 'Verified problem solving',
        summary:
          'Language fluency and structured algorithmic challenges across Python, C++, and core computer science.',
        url: 'https://www.hackerrank.com/profile/nithinkumar_y_21',
      },
    ] as CodingProfile[],
    strongTopics: ['Arrays', 'Strings', 'Hashmaps', 'Linked Lists'],
    learningTopics: ['Dynamic Programming', 'Binary Trees'],
  },

  education: [
    {
      institution: 'JSS Science and Technology University, Mysuru',
      credential: 'B.E. in Computer Science Engineering',
      period: 'Expected 2029 · IIIrd Semester',
      score: 'CGPA 9.21',
      details:
        'Core focus on Data Structures & Algorithms, Object-Oriented Programming, backend systems, and applied AI.',
    },
    {
      institution: 'Pre-University Education (2nd PU)',
      credential: 'PCMB (Physics, Chemistry, Mathematics, Biology)',
      period: 'Pre-University',
      score: '93%',
      details: 'Strong analytical foundation in mathematics and core sciences.',
    },
    {
      institution: 'Secondary School (Class X)',
      credential: 'High School Certificate',
      period: 'Secondary',
      score: '96%',
      details: 'Graduated with distinction across mathematics, science, and foundational academics.',
    },
  ] as EducationItem[],

  contact: {
    heading: 'Start a conversation',
    subtext:
      'Whether you want to join NITHINK devClub, discuss a project with NITHINK SOFTWARE, or simply connect around engineering and DSA, send a message below.',
    topics: ['NITHINK devClub', 'NITHINK SOFTWARE', 'Other'] as ContactTopic[],
  },

  footer: {
    copyright: '© 2026 NITHINK. All rights reserved.',
  },
} as const;
