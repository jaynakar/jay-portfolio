export const contact = {
  email: "jaynakar2784@gmail.com",
  alternateEmail: "hello@jaynakar.dev",
  github: "https://github.com/jaynakar",
  linkedin: "https://www.linkedin.com/in/jay-nakar-42338826a/",
};

export const navigation = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Work", href: "/#projects", id: "projects" },
  { label: "Journey", href: "/#achievements", id: "achievements" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const skills = [
  {
    id: "full-stack",
    number: "01",
    name: "Full-stack engineering",
    short: "From interface to infrastructure.",
    description:
      "I connect considered interfaces with dependable systems. From responsive React experiences to APIs and data models, I think about how every layer works together.",
    tools: ["React", "Next.js", "Node.js", "Express", "MongoDB", "REST APIs"],
    layers: [
      "Interface / React + Next.js",
      "Application / Node.js + Express",
      "Data / MongoDB + PostgreSQL",
    ],
    output: "A connected product, not a collection of screens.",
  },
  {
    id: "machine-learning",
    number: "02",
    name: "AI & machine learning",
    short: "Making complex data useful.",
    description:
      "I build intelligent systems that learn from real-world data, with an emphasis on useful signals, thoughtful evaluation, and decisions people can understand.",
    tools: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "XGBoost",
      "SHAP",
      "Pandas",
    ],
    layers: [
      "Signal / Python + Pandas",
      "Learning / Autoencoder + XGBoost",
      "Trust / SHAP + threshold analysis",
    ],
    output: "Intelligence that can explain itself.",
  },
  {
    id: "data-cloud",
    number: "03",
    name: "Data & cloud",
    short: "A reliable foundation for what’s next.",
    description:
      "I design practical data layers and cloud-aware systems, bringing structure, reproducibility, and a deployment mindset to the products I build.",
    tools: [
      "MongoDB",
      "PostgreSQL",
      "Docker",
      "AWS",
      "Firebase",
      "Cloud Firestore",
    ],
    layers: [
      "Store / MongoDB + PostgreSQL",
      "Package / Docker",
      "Deploy / AWS + Firebase",
    ],
    output: "Built to work beyond the happy path.",
  },
];

export type ProjectId = "fraud" | "casa" | "skill" | "watson";

export type Project = {
  id: ProjectId;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  tags: string[];
  href: string;
  color: string;
};

export const projects: Project[] = [
  {
    id: "fraud",
    slug: "hybrid-fraud-detection",
    number: "01",
    title: "Hybrid Fraud Detection Framework",
    shortTitle: "Hybrid Fraud Detection",
    category: "APPLIED AI / FINTECH",
    description:
      "Finding the signal in highly imbalanced financial data. An explainable hybrid framework that combines autoencoder anomaly scores with XGBoost classification.",
    tags: ["Python", "Autoencoder", "XGBoost", "SHAP"],
    href: "/projects/hybrid-fraud-detection",
    color: "#ff713e",
  },
  {
    id: "casa",
    slug: "casa-di-arte",
    number: "02",
    title: "Casa di Arté",
    shortTitle: "Casa di Arté",
    category: "FULL-STACK / COMMERCE",
    description:
      "A connected artisan marketplace. From storefront creation and discovery to seller operations, cart, checkout, and admin management.",
    tags: ["React", "Node.js", "MongoDB", "Express"],
    href: "/projects/casa-di-arte",
    color: "#dca77a",
  },
  {
    id: "skill",
    slug: "mern-skill-sharing",
    number: "03",
    title: "MERN Skill Sharing Platform",
    shortTitle: "Skill Sharing Platform",
    category: "FULL-STACK / LEARNING",
    description:
      "A collaborative space where people exchange knowledge through discovery, real-time messaging, rich profiles, and peer-led learning.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    href: "/projects/mern-skill-sharing",
    color: "#8fbcaa",
  },
  {
    id: "watson",
    slug: "ibm-watson-sentiment-analysis",
    number: "04",
    title: "IBM Watson Sentiment Analysis",
    shortTitle: "Watson Sentiment Analysis",
    category: "AI / NATURAL LANGUAGE PROCESSING",
    description:
      "Turning unstructured customer feedback into clear sentiment insights with IBM Watson Natural Language Understanding and cloud APIs.",
    tags: ["IBM Watson", "NLP", "Python", "REST API"],
    href: "/projects/ibm-watson-sentiment-analysis",
    color: "#a69bff",
  },
];

export const milestones = [
  {
    year: "2025",
    title: "Ericsson Edge Academia",
    subtitle: "Top 500 selection",
    detail:
      "Selected among the top 500 pre-final year students across India, Southeast Asia, and Oceania for Ericsson’s Edge Academia program, focused on 5G, Cloud, and AI technologies.",
  },
  {
    year: "2025",
    title: "Advanced AI/ML engineering",
    subtitle: "Hybrid systems & explainability",
    detail:
      "Designed hybrid machine learning systems combining deep anomaly detection with supervised classification, including the explainable fraud detection framework.",
  },
  {
    year: "2024",
    title: "IBM Watson AI Practitioner",
    subtitle: "Natural language understanding",
    detail:
      "Built and deployed NLP workflows using Watson Natural Language Understanding and cloud APIs.",
  },
  {
    year: "2024",
    title: "Full-stack product builder",
    subtitle: "From idea to working product",
    detail:
      "Shipped complete MERN applications with authentication, real-time features, and scalable data models.",
  },
  {
    year: "2023",
    title: "The journey begins",
    subtitle: "Curiosity becomes a practice",
    detail:
      "Started turning curiosity for software and intelligent systems into focused, practical engineering.",
  },
];

export const fraudMetrics = [
  {
    value: "0.97",
    label: "ROC-AUC",
    detail: "Reported ROC-AUC on the Kaggle Credit Card Fraud dataset.",
  },
  {
    value: "0.86",
    label: "Fraud recall",
    detail: "Fraud recall at the optimized 0.15 operating threshold.",
  },
  {
    value: "0.81",
    label: "Precision",
    detail: "Precision maintained above the paper’s 0.80 business constraint.",
  },
  {
    value: "284,807",
    label: "Transactions",
    detail: "Records in the dataset, including 492 labeled fraud cases.",
  },
  {
    value: "0.17%",
    label: "Fraud ratio",
    detail:
      "The severe class imbalance that motivates recall-aware evaluation.",
  },
  {
    value: "0.15",
    label: "Threshold",
    detail: "Selected after evaluating precision and recall from 0.01 to 0.99.",
  },
];

export const thresholds = [
  { threshold: "0.30", precision: 0.93, recall: 0.82 },
  { threshold: "0.20", precision: 0.88, recall: 0.84 },
  { threshold: "0.15", precision: 0.81, recall: 0.86 },
  { threshold: "0.10", precision: 0.74, recall: 0.9 },
];

export const fraudPipeline = [
  {
    title: "Transaction data",
    detail:
      "284,807 Kaggle transactions; 30 original features including Time, Amount, and PCA-anonymized values.",
  },
  {
    title: "Preprocess & scale",
    detail:
      "Check data quality and fit StandardScaler on training data only to avoid leakage.",
  },
  {
    title: "Autoencoder",
    detail:
      "Train exclusively on legitimate transactions to learn normal behavior.",
  },
  {
    title: "Reconstruction error",
    detail: "Use mean squared reconstruction error as an anomaly-aware signal.",
  },
  {
    title: "Hybrid features",
    detail:
      "Add reconstruction error to the original features to create a 31-feature input.",
  },
  {
    title: "XGBoost",
    detail:
      "Compare supervised baselines and classify with the hybrid feature space.",
  },
  {
    title: "Threshold tuning",
    detail:
      "Select 0.15 from 0.01–0.99 to balance recall and a precision constraint above 0.80.",
  },
  {
    title: "SHAP & prediction",
    detail:
      "Explain global feature influence and individual predictions, then produce a fraud decision.",
  },
];

export const fraudFigures = [
  {
    title: "Framework workflow",
    caption:
      "Figure 1 from the paper: preprocessing, anomaly scoring, hybrid features, supervised classification, and SHAP.",
    src: "/projects/fraud/workflow.webp",
    alt: "Hybrid fraud detection framework workflow from the research paper",
    width: 438,
    height: 1340,
    portrait: true,
    fullSize: true,
  },
  {
    title: "Autoencoder",
    caption:
      "Figure 2: legitimate transactions are encoded, reconstructed, and compared to produce reconstruction error.",
    src: "/projects/fraud/autoencoder.webp",
    alt: "Autoencoder architecture from the fraud detection research paper",
    width: 744,
    height: 175,
    fullSize: true,
  },
  {
    title: "Reconstruction error",
    caption:
      "Figure 3: the distribution of reconstruction error for legitimate and fraudulent transactions on a log scale.",
    src: "/projects/fraud/reconstruction-error.webp",
    alt: "Reconstruction error distribution from the fraud detection research paper",
    width: 790,
    height: 490,
    fullSize: true,
  },
  {
    title: "Hybrid features",
    caption:
      "Figure 4: original transaction features are combined with autoencoder reconstruction error.",
    src: "/projects/fraud/hybrid-features.webp",
    alt: "Hybrid feature construction from the fraud detection research paper",
    width: 764,
    height: 154,
    fullSize: true,
  },
  {
    title: "SHAP explainability",
    caption:
      "Figure 5: SHAP summary plot showing feature influence on model output.",
    src: "/projects/fraud/shap.webp",
    alt: "SHAP summary plot from the fraud detection research paper",
    width: 530,
    height: 578,
    fullSize: true,
  },
];

export const casaFeatures = [
  {
    title: "Store creation",
    detail:
      "Sellers can shape a dedicated storefront before listing their work.",
  },
  {
    title: "Marketplace discovery",
    detail:
      "Buyers can browse artisan products through a focused shopping experience.",
  },
  {
    title: "Product uploads",
    detail:
      "A structured listing flow keeps product creation clear and manageable.",
  },
  {
    title: "Seller dashboard",
    detail:
      "A command center for inventory, product activity, and store control.",
  },
  {
    title: "Cart & checkout",
    detail: "Product selection connects to a clear, deliberate purchase flow.",
  },
  {
    title: "Admin management",
    detail:
      "Administrative views support oversight across the marketplace ecosystem.",
  },
];

export const casaGallery = [
  {
    title: "Marketplace operations",
    caption:
      "Seller-facing marketplace controls connect products and store management.",
    src: "/projects/casa-di-arte/marketplace.webp",
    alt: "Casa di Arté marketplace seller operations screen",
  },
  {
    title: "Store creation",
    caption: "Seller onboarding turns a creator into an active storefront.",
    src: "/projects/casa-di-arte/create-store.webp",
    alt: "Casa di Arté store creation screen",
  },
  {
    title: "Seller dashboard",
    caption: "Inventory and product activity are organized for repeat use.",
    src: "/projects/casa-di-arte/seller-dashboard.webp",
    alt: "Casa di Arté seller dashboard",
  },
  {
    title: "Product upload",
    caption: "A structured listing flow for adding artisan products.",
    src: "/projects/casa-di-arte/upload-product.webp",
    alt: "Casa di Arté product upload screen",
  },
  {
    title: "Cart",
    caption: "The buying flow keeps the selected products close to checkout.",
    src: "/projects/casa-di-arte/cart.webp",
    alt: "Casa di Arté shopping cart",
  },
  {
    title: "Checkout",
    caption: "A focused payment surface completes the product journey.",
    src: "/projects/casa-di-arte/checkout.webp",
    alt: "Casa di Arté checkout screen",
  },
  {
    title: "Admin",
    caption: "Administrative controls provide oversight across the platform.",
    src: "/projects/casa-di-arte/admin.webp",
    alt: "Casa di Arté administration screen",
  },
];

export const skillGallery = [
  {
    title: "Home",
    caption: "A welcoming entry point for people who want to teach or learn.",
    src: "/projects/skill-sharing/home.webp",
    alt: "Skill Share home page",
  },
  {
    title: "Courses",
    caption:
      "Discovery, categories, and course details support peer-led learning.",
    src: "/projects/skill-sharing/course.webp",
    alt: "Skill Share course discovery screen",
  },
  {
    title: "Profile",
    caption: "Rich profiles connect learners and instructors.",
    src: "/projects/skill-sharing/profile.webp",
    alt: "Skill Share profile screen",
  },
  {
    title: "Login",
    caption: "Authentication provides an entry into the learning community.",
    src: "/projects/skill-sharing/login.webp",
    alt: "Skill Share login screen",
  },
];

export const watsonSteps = [
  {
    title: "Unstructured feedback",
    detail:
      "Customer text enters the workflow as natural language rather than a rigid data format.",
  },
  {
    title: "Watson NLU",
    detail:
      "IBM Watson Natural Language Understanding processes the input through cloud APIs.",
  },
  {
    title: "Sentiment insight",
    detail:
      "The workflow surfaces positive, neutral, or negative sentiment for interpretation.",
  },
];
