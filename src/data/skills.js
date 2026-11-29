/**
 * Editable Skills & Technology categories.
 * Each `icon` key maps to a clean vector mark in `src/components/SkillIcon.jsx`.
 */
export const skillsData = {
  eyebrow: '02 / Tech Stack',
  heading: 'Skills & Technology',
  lead: 'Tools, languages, and intelligent technologies I work with across full-stack development, AI exploration, and product design.',

  categories: [
    {
      id: 'frontend',
      title: 'Frontend',
      items: [
        { name: 'HTML5', icon: 'html5' },
        { name: 'CSS3', icon: 'css3' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'React.js', icon: 'react' },
        { name: 'React Router', icon: 'reactrouter' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend',
      items: [
        { name: 'Node.js', icon: 'nodejs' },
        { name: 'Express.js', icon: 'express' },
      ],
    },
    {
      id: 'database',
      title: 'Database',
      items: [
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'Mongoose', icon: 'mongoose' },
      ],
    },
    {
      id: 'programming',
      title: 'Programming',
      items: [{ name: 'Python', icon: 'python' }],
    },
    {
      id: 'tools',
      title: 'Tools',
      items: [
        { name: 'Git', icon: 'git' },
        { name: 'GitHub', icon: 'github' },
        { name: 'Postman', icon: 'postman' },
        { name: 'VS Code', icon: 'vscode' },
      ],
    },
    {
      id: 'ai',
      title: 'AI & Emerging Technology',
      items: [
        { name: 'Generative AI', icon: 'genai' },
        { name: 'Retrieval-Augmented Generation (RAG)', icon: 'rag' },
        { name: 'Prompt Engineering', icon: 'prompt' },
        { name: 'AI Tools', icon: 'aitools' },
      ],
    },
    {
      id: 'design',
      title: 'Design',
      items: [
        { name: 'UI/UX Design', icon: 'uiux' },
        { name: 'Visual Design', icon: 'visual' },
        { name: 'User Experience', icon: 'ux' },
      ],
    },
  ],
};
