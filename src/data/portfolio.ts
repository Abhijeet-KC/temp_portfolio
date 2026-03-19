export type PortfolioProject = {
  slug: string;
  title: string;
  summary: string;
  category: string;
  stack: string[];
  year: string;
  projectUrl?: string;
  repoUrl?: string;
  featured?: boolean;
  highlights: string[];
};

export const profile = {
  name: "Abhijeet KC",
  role: "Machine Learning and Backend Developer",
  location: "Kathmandu, Nepal",
  tagline:
    "I build practical products that blend machine learning, clean backend architecture, and thoughtful user experience.",
  intro:
    "From computer vision prototypes to async crawlers and NLP tooling, I focus on shipping useful systems with strong fundamentals and measurable outcomes.",
  availability: "Open to freelance and long-term remote collaborations",
  social: {
    linkedin: "https://linkedin.com/in/abhijeet-kc",
    github: "https://github.com/abhijeet-kc",
    upwork: "https://www.upwork.com/freelancers/~0148647d40ff930c62",
  },
};

export const skills = [
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "NLP",
  "Python",
  "TypeScript",
  "Node.js",
  "System Design",
  "PostgreSQL",
  "MongoDB",
  "REST API",
];

export const serviceCards = [
  {
    title: "ML Product Prototyping",
    description:
      "Rapidly transform ideas into working ML prototypes with clear experiment tracking and roadmap-ready architecture.",
  },
  {
    title: "Backend Engineering",
    description:
      "Design and implement reliable backend services with structured data models, scalable APIs, and production-ready deployment flows.",
  },
  {
    title: "Portfolio and Personal Branding Websites",
    description:
      "Craft high-converting websites that showcase expertise, improve discoverability, and route qualified traffic to your service channels.",
  },
];

export const projects: PortfolioProject[] = [
  {
    slug: "async-web-crawler",
    title: "Async Web Crawler",
    summary:
      "A Python crawler that extracts, filters, and converts web pages to structured Markdown and JSON output.",
    category: "Backend / Data Pipeline",
    stack: ["Python", "AsyncIO", "Scraping", "Data Processing"],
    year: "2025",
    projectUrl: "https://github.com/Abhijeet-KC/async-web-crawler",
    repoUrl: "https://github.com/Abhijeet-KC/async-web-crawler",
    featured: true,
    highlights: [
      "Domain-restricted crawl controls and structured output formats.",
      "Built for automation workflows and content ingestion pipelines.",
      "Logging and filtering system for cleaner downstream usage.",
    ],
  },
  {
    slug: "style-transfer-frontend",
    title: "Style Transfer Frontend",
    summary:
      "A user-facing website that applies style transfer models through a simple visual workflow.",
    category: "AI Web App",
    stack: ["Python", "Frontend", "ML Inference", "UX"],
    year: "2025",
    projectUrl: "https://github.com/Abhijeet-KC/StyleTransferFrontEnd",
    repoUrl: "https://github.com/Abhijeet-KC/StyleTransferFrontEnd",
    featured: true,
    highlights: [
      "Simple interface to test neural style transfer outputs.",
      "Bridged model capabilities and non-technical user interaction.",
      "Focused on clear flow and low-friction experimentation.",
    ],
  },
  {
    slug: "multivariate-text-classification",
    title: "Multi-variate Text Classification",
    summary:
      "An NLP project comparing multiple approaches for text classification performance.",
    category: "NLP / Research",
    stack: ["Python", "NLP", "Jupyter", "Model Evaluation"],
    year: "2024",
    projectUrl:
      "https://github.com/Abhijeet-KC/Multi-variate_Text_Classification",
    repoUrl:
      "https://github.com/Abhijeet-KC/Multi-variate_Text_Classification",
    featured: true,
    highlights: [
      "Benchmarked multiple model pipelines on a shared dataset.",
      "Compared metrics and practical tradeoffs across approaches.",
      "Documented reproducible experimentation steps.",
    ],
  },
  {
    slug: "car-selling-price-prediction",
    title: "Car Selling Price Prediction",
    summary:
      "A regression-based ML project to estimate car prices from market features.",
    category: "Machine Learning",
    stack: ["Python", "Regression", "Feature Engineering"],
    year: "2024",
    projectUrl:
      "https://github.com/Abhijeet-KC/Car_Selling_Price_Prediction",
    repoUrl:
      "https://github.com/Abhijeet-KC/Car_Selling_Price_Prediction",
    highlights: [
      "Data preprocessing and model comparison workflow.",
      "Focused on practical feature selection strategies.",
      "Clear notebook-based analysis and results.",
    ],
  },
];

export const testimonials = [
  {
    quote:
      "Abhijeet combines ML depth and delivery speed. Communication was clear and the solution was practical.",
    source: "Client Feedback Pattern",
  },
  {
    quote:
      "Strong ownership across architecture and implementation. Reliable execution with clean handoff.",
    source: "Collaboration Summary",
  },
];
