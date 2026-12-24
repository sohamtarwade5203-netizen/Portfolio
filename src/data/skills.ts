export interface SkillCategory {
  title: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    items: ['Java', 'Python', 'C', 'JavaScript', 'SQL'],
  },
  {
    title: 'Frontend Development',
    items: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'REST APIs', 'Flask'],
  },
  {
    title: 'AI & Machine Learning',
    items: [
      'OpenAI API',
      'Gemini AI',
      'LLM Integration',
      'Scikit-learn',
      'AI-powered applications',
    ],
  },
  {
    title: 'Databases',
    items: ['MongoDB', 'MySQL', 'SQL'],
  },
  {
    title: 'Developer Tools',
    items: ['Git', 'GitHub', 'Postman', 'VS Code', 'Linux'],
  },
  {
    title: 'Core Computer Science',
    items: [
      'Data Structures & Algorithms',
      'Object-Oriented Programming',
      'DBMS',
      'Operating Systems',
      'Computer Networks',
    ],
  },
  {
    title: 'Other Technical Skills',
    items: [
      'Problem Solving',
      'API Integration',
      'Authentication',
      'Full-Stack Development',
    ],
  },
];
