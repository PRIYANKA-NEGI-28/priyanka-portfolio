/**
 * Editable Resume configuration.
 *
 * HOW TO UPDATE YOUR RESUME PDF WITHOUT REDESIGNING THE SITE:
 * 1. Place your updated PDF inside `public/resume/` (for example `public/resume/Priyanka_Negi_Resume.pdf`).
 * 2. Keep `pdfPath` below pointing to that file (or change `pdfPath` to your new filename).
 * Both "View Resume" and "Download PDF" buttons automatically use `pdfPath`.
 */
export const resumeConfig = {
  eyebrow: '04 / Curriculum Vitae',
  heading: 'Resume',
  lead: 'A concise one-page overview of my academic background, technical stack, and featured AI & civic-tech project.',

  // Editable file path relative to `public/` (or an external URL if hosted elsewhere):
  pdfPath: '/resume/Priyanka_Negi_Resume.pdf',
  downloadFileName: 'Priyanka_Negi_Resume.pdf',

  // Structured content rendered in the one-page interactive resume sheet preview:
  sheet: {
    fullName: 'Priyanka Negi',
    headline: 'Computer Science & Engineering Undergraduate (AI & ML)',
    email: 'priyankaviveknegi@gmail.com',
    githubLabel: 'github.com/PRIYANKA-NEGI-28',
    githubUrl: 'https://github.com/PRIYANKA-NEGI-28',
    linkedinLabel: 'linkedin.com/in/priyanka-negi-bb4a48380',
    linkedinUrl: 'https://www.linkedin.com/in/priyanka-negi-bb4a48380/',

    summary:
      'Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning. Interested in combining intelligent systems, full-stack web development, and thoughtful UI/UX design to build practical, human-centered solutions.',

    education: {
      degree: 'B.Tech in Computer Science and Engineering (AI & ML)',
      institutions: 'MIRAI School of Technology · Hi-Tech Institute of Engineering',
      university: 'Dr. A.P.J. Abdul Kalam Technical University (AKTU)',
      graduation: 'Expected May 2029',
    },

    project: {
      title: 'JanSetu Multiverse',
      meta: 'Snapdragon Multiverse Hackathon · Qualcomm, Noida (24-Hour Hackathon)',
      category: 'Civic Technology | AI | IoT',
      githubUrl: 'https://github.com/PRIYANKA-NEGI-28/JANSETU-MULTIVERSE',
      points: [
        'Developed a civic issue reporting and public grievance management concept combining AI workflows, IoT sensing, and geospatial mapping.',
        'Integrated Leaflet Maps to visualize geo-tagged civic issues alongside multilingual accessibility via Sarvam AI and edge capabilities with Qualcomm AI Hub.',
        'Connected Arduino UNO and sensor inputs with a clean web interface for structured public grievance tracking.',
      ],
    },

    skillSummary: [
      { label: 'Frontend', value: 'HTML5, CSS3, JavaScript, React.js, React Router' },
      { label: 'Backend & Database', value: 'Node.js, Express.js, MongoDB, Mongoose' },
      { label: 'Programming & Tools', value: 'Python, Git, GitHub, Postman, VS Code' },
      {
        label: 'AI & Design',
        value: 'Generative AI, RAG, Prompt Engineering, AI Tools, UI/UX & Visual Design',
      },
    ],
  },
};
