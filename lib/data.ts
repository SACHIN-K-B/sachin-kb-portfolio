export const profile = {
  name: "Sachin K B",
  title: "Computer Science Graduate",
  headline: "Aspiring Software Engineer · Python Developer · ML Enthusiast",
  location: "Mysuru, Karnataka, India",
  about:
    "I am a Computer Science graduate passionate about software engineering, Python development, AI, and Machine Learning. I enjoy solving real-world problems through technology and continuously improving my technical skills. I have hands-on experience developing machine learning and web applications and am looking for opportunities where I can contribute, learn, and grow as a software engineer.",
  email: "https://mail.google.com/mail/?view=cm&fs=1&to=sachi2k3@gmail.com%40gmail.com",
  phone: "+91 84949 85496",
  linkedin: "https://www.linkedin.com/in/sachin-k-b-b54931292/",
  github: "https://github.com/SACHIN-K-B",
  resumeUrl: "/resume.pdf",
};

export const heroCode = `class SoftwareEngineer:
    def __init__(self):
        self.name = "Sachin K B"
        self.role = "Aspiring Software Engineer"
        self.stack = ["Python", "ML", "Flask"]
        self.based_in = "Mysuru, India"

    def status(self):
        return "open_to_work"

engineer = SoftwareEngineer()
print(engineer.status())
>>> open_to_work`;

export type SkillCategory = {
  category: string;
  items: { name: string; level: number }[];
};

export const skills: SkillCategory[] = [
  {
    category: "Programming",
    items: [
      { name: "Python", level: 90 },
      { name: "Java", level: 75 },
      { name: "C", level: 70 },
      { name: "JavaScript", level: 72 },
      { name: "SQL", level: 78 },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "HTML5", level: 90 },
      { name: "CSS3", level: 85 },
      { name: "JavaScript", level: 75 },
      { name: "Responsive Design", level: 80 },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Python", level: 88 },
      { name: "Flask", level: 82 },
    ],
  },
  {
    category: "Database",
    items: [
      { name: "MySQL", level: 75 },
      { name: "SQLite", level: 78 },
    ],
  },
  {
    category: "Machine Learning",
    items: [
      { name: "Scikit-learn", level: 82 },
      { name: "Pandas", level: 85 },
      { name: "NumPy", level: 80 },
    ],
  },
  {
    category: "Computer Science",
    items: [
      { name: "Data Structures", level: 85 },
      { name: "Algorithms", level: 82 },
      { name: "OOP", level: 85 },
      { name: "Operating Systems", level: 75 },
      { name: "Computer Networks", level: 72 },
      { name: "DBMS", level: 78 },
    ],
  },
];

export const tools = ["Git", "GitHub", "VS Code", "Jupyter Notebook"];

export type Project = {
  id: string;
  title: string;
  description: string;
  tech: string[];
  features: string[];
  github: string;
  demo: string;
};

export const projects: Project[] = [
  {
    id: "phishing-detection",
    title: "URL-Based Phishing Detection using Machine Learning",
    description:
      "A machine learning web application that detects phishing websites using URL-based features, built with Flask and Scikit-learn behind a clean, real-time prediction interface.",
    tech: ["Python", "Flask", "Scikit-learn", "Pandas", "NumPy", "HTML", "CSS"],
    features: [
      "Machine Learning prediction",
      "Real-time URL detection",
      "Simple interface",
      "High prediction accuracy",
    ],
    github: "https://github.com/your-username/phishing-detection",
    demo: "#",
  },
  {
    id: "spam-classifier",
    title: "Spam Email Classifier",
    description:
      "An email spam detection system using Natural Language Processing and Machine Learning that classifies incoming emails as spam or legitimate with a probability score.",
    tech: ["Python", "Scikit-learn", "Flask", "NLTK", "Pandas"],
    features: [
      "Email classification",
      "NLP preprocessing",
      "Probability score",
      "Interactive interface",
    ],
    github: "https://github.com/your-username/spam-classifier",
    demo: "#",
  },
];

export type JourneyItem = {
  year: string;
  title: string;
  place: string;
  description: string;
  type: "education" | "experience";
};

export const journey: JourneyItem[] = [
  {
    year: "Present",
    title: "Open to Software Engineer Roles",
    place: "Mysuru, Karnataka, India",
    description:
      "Actively seeking opportunities as a fresher Software Engineer to apply and grow my skills in software development and machine learning.",
    type: "experience",
  },
  {
    year: "Graduate",
    title: "Bachelor of Engineering — Computer Science",
    place: "Computer Science Engineering",
    description:
      "Built a strong foundation in data structures, algorithms, operating systems, computer networks, and database management systems.",
    type: "education",
  },
];

export const certifications = [
  { title: "Certification Title", issuer: "Issuing Organization", year: "2024" },
  { title: "Certification Title", issuer: "Issuing Organization", year: "2024" },
  { title: "Certification Title", issuer: "Issuing Organization", year: "2023" },
];

export const stats = [
  { label: "Projects Built", value: 2, suffix: "+" },
  { label: "ML Models Trained", value: 5, suffix: "+" },
  { label: "Core CS Subjects", value: 6, suffix: "" },
  { label: "Lines of Python", value: 10000, suffix: "+" },
];

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#journey" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];
