export const linkedinUrl = "https://www.linkedin.com/in/mallareddypranavi";
export const githubUrl = "https://github.com/pranavi-0906";
export const resumeUrl = "/downloads/Pranavi_Mallareddy_Resume.pdf";

export const email = "pranavimallareddy4@gmail.com";

export const projects = [
  {
    id: "contract",
    title: "Company Contract Extraction",
    category: "Generative AI",
    date: "July 2026",
    link: "https://contractclause.vercel.app/",
    description:
      "Upload a contract PDF to get a summary, find key dates and clauses, and ask questions about the agreement.",
    tags: ["RAG", "LangChain", "OCR", "Nomic Embeddings", "ChromaDB"],
    detail:
      "I built ContractClause AI to help readers find specific terms in long agreements. OCR reads scanned PDFs, and the system splits the text at paragraph boundaries to keep related terms together.",
    outcomes: [
      "Nomic Embeddings and ChromaDB help retrieve paragraphs relevant to each question.",
      "LangChain coordinates retrieval-augmented generation (RAG) for answers grounded in the contract.",
      "Custom guardrails protect privacy and limit questions to the scope of the document.",
    ],
  },
  {
    id: "divya",
    link: "https://divyavaahan.me",
    category: "AI Developer",
    title: "Divya Vaahan",
    description:
      "Explore motorcycle modifications that match a rider’s preferences and budget, then preview how they look.",
    tags: ["Gemini AI", "Genkit AI", "Python", "SQL", "Supabase", "TypeScript", "Lovable AI"],
    metric: "AI",
    metricLabel: "Recommendations",
    detail:
      "Developed an AI-driven motorcycle modification recommendation system using budget-aware optimization, weighted scoring, and personalized recommendations.",
    outcomes: [
      "Ranked modifications using weighted scores.",
      "Built AI previews of suggested changes.",
      "Kept recommendations within the rider’s budget.",
    ],
  },
  {
    id: "brain",
    link: "https://tinyurl.com/braintumor2",
    category: "Deep Learning",
    title: "Brain Tumor Detection",
    description:
      "A ResUNET model identifies and outlines potential tumor regions in brain MRI scans.",
    tags: ["ResUNET", "TensorFlow", "Computer Vision"],
    metric: "97%+",
    metricLabel: "Model accuracy",
    detail:
      "A medical AI project using ResUNET and transfer learning to identify and segment tumor regions in MRI images. The workflow brings together image preprocessing, deep learning model development, and evaluation.",
    outcomes: [
      "97%+ reported model accuracy",
      "MRI image segmentation with ResUNET",
      "Transfer learning for medical image analysis",
    ],
  },
  {
    id: "crime",
    link: "https://tinyurl.com/crimecast",
    category: "Machine Learning",
    title: "Forecasting Crime Categories",
    description:
      "I compared Random Forest and KNN on more than 20,000 records to predict crime categories.",
    tags: ["Random Forest", "KNN", "Scikit-learn"],
    metric: "97%",
    metricLabel: "Prediction accuracy",
    detail:
      "A classification project exploring more than 20,000 crime records with Random Forest and KNN. Data preparation and model evaluation support a clearer understanding of category-level patterns.",
    outcomes: [
      "20,000+ records analyzed",
      "97% reported classification accuracy",
      "Random Forest and KNN comparison",
    ],
  },
  {
    id: "business",
    link: "https://github.com/pranavi-0906/Business-Data-Analysis",
    category: "Data Science",
    title: "Business Data Management",
    description:
      "I analyzed sales patterns to help a business decide how much inventory to keep on hand.",
    tags: ["Python", "Pandas", "Excel"],
    metric: "Data → Insight",
    metricLabel: "Business analytics",
    detail:
      "A business analytics project focused on sales analysis and inventory optimization. Python, Pandas, and Excel transform business data into visual insights for more informed decisions.",
    outcomes: [
      "Sales performance analysis",
      "Inventory optimization insights",
      "Data visualization with Python and Excel",
    ],
  },
] as const;

export const education = [
  {
    level: "Intermediate",
    school: "Sri Chaitanya Junior Kalasala",
    board: "Board of Intermediate Education",
    place: "Hyderabad, Telangana",
    score: "9.54",
    years: "2022-2026",
  },
  {
    level: "School",
    school: "Brilliant Grammar High School",
    board: "Board of Secondary Education",
    place: "Wanaparthy, Telangana",
    score: "10.0",
    years: "2020",
  },
] as const;

export const skillGroups = [
  {
    title: "Generative AI",
    icon: "sparkles",
    items: [
      "LangChain",
      "RAG",
      "Nomic Embeddings",
      "ChromaDB",
      "Gemini AI",
      "Prompt Engineering",
      "OCR",
    ],
  },
  {
    title: "Languages & databases",
    icon: "code",
    items: ["C", "Java", "Python", "HTML", "CSS", "JavaScript", "Node.js", "MongoDB", "MySQL"],
  },
  {
    title: "Machine learning & data",
    icon: "brain",
    items: [
      "Machine Learning",
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "NumPy",
      "CNN",
      "Data Analysis",
      "Data Visualization",
      "Pandas",
      "Excel",
    ],
  },
  {
    title: "Computer science & tools",
    icon: "layers",
    items: [
      "Data Structures",
      "Algorithms",
      "Data Science",
      "OOPS",
      "Operating Systems",
      "Computer Networks",
      "Computer Organization",
      "Database Management Systems",
      "Git",
      "GitHub",
      "Streamlit",
      "Hugging Face",
    ],
  },
] as const;

export const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Computer Vision",
  "Medical AI",
  "Generative AI",
  "Large Language Models",
  "RAG",
  "AI Agents",
  "Prompt Engineering",
];

export const experience = [
  {
    title: "Web development intern",
    organization: "BuildMyTrip",
    date: "May–Present",
    detail:
      "I built responsive travel pages with HTML and CSS and used traveler reviews to shape tour promotions and campaign visuals.",
  },
  {
    title: "AI-ML virtual internship",
    organization: "Artificial intelligence & machine learning",
    date: "July–September 2024",
    detail:
      "I prepared datasets, trained models in Python and evaluated their predictions using statistical analysis and deep learning frameworks.",
  },
];

export const achievements = [
  ["Gold Medalist", "Academic excellence"],
  ["ReThink Ideathon", "Winner"],
  ["CSI Fusion", "Paper presentation winner"],
  ["Data Expo Hackathon", "Winner"],
  ["GreenBiz Hackathon", "Top 5%"],
  ["Poster Design", "1st prize · Cloud Computing & Human-Following Robot"],
  ["Elocution Competition", "3rd place · State Literacy Competition"],
  [
    "Essay Writing Competition",
    "1st prize · Billion Trees for Billion People, Greenway International Foundation",
  ],
] as const;
