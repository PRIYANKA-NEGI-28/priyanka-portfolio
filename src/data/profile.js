/**
 * Editable personal profile, About section, Education, and Contact configuration.
 * Update any field here to reflect across the entire website without touching components.
 */
export const profileData = {
  name: 'Priyanka Negi',
  heroDisplayName: 'Priyanka Negi',
  heroGreeting: "Hi, I'm",
  heroBio:
    'Computer Science (AI & ML) student exploring intelligent systems, thoughtful product design, and full-stack web engineering.',

  navigation: [
    { id: 'about', label: 'ABOUT' },
    { id: 'skills', label: 'TECH STACK' },
    { id: 'work', label: 'PROJECTS' },
    { id: 'resume', label: 'RESUME' },
    { id: 'contact', label: 'CONTACT' },
  ],

  about: {
    eyebrow: '01 / About',
    heading: 'A little about me.',
    introParagraphs: [
      'A Computer Science student specializing in Artificial Intelligence and Machine Learning.',
      "I'm interested in exploring how technology, creativity and intelligent systems can come together to solve meaningful problems.",
      "I'm currently learning, experimenting and building projects that help me grow as a technology professional.",
    ],
    interestsHeading: "What I'm Interested In",
    interests: [
      'Artificial Intelligence and Generative AI',
      'AI Product Development',
      'UI/UX and Product Design',
      'Data Analysis',
      'Emerging Technologies',
      'Creative Problem Solving',
    ],
    educationHeading: 'Education',
    education: {
      degree: 'B.Tech – Computer Science and Engineering',
      specialization: 'Artificial Intelligence & Machine Learning',
      institutions: [
        'MIRAI School of Technology',
        'Hi-Tech Institute of Engineering',
      ],
      university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
      expectedGraduation: 'May 2029',
    },
  },

  contact: {
    eyebrow: '05 / Contact',
    heading: "Have something interesting in mind? Let's connect.",
    description:
      "I'm open to remote internship opportunities, collaborative projects and conversations around AI, design and emerging technology.",
    email: 'priyankaviveknegi@gmail.com',
    github: 'https://github.com/PRIYANKA-NEGI-28',
    linkedin: 'https://www.linkedin.com/in/priyanka-negi-bb4a48380/',

    // Editable placeholders for contact details not yet provided (leave empty "" to show subtle placeholder or hide):
    locationPlaceholder: 'India · Open to Remote Opportunities',
    phonePlaceholder: '', // e.g., '+91 XXXXX XXXXX'
    twitterPlaceholder: '', // e.g., 'https://x.com/yourhandle'

    // Optional form endpoint (e.g., Formspree URL like 'https://formspree.io/f/your_id').
    // When empty, submitting the form opens a pre-addressed email draft to `email` and lets the sender copy the message.
    formEndpoint: '',
  },
};
