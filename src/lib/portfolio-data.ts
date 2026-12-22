export const linkedinUrl = 'https://www.linkedin.com/in/mallareddypranavi';
export const githubUrl = 'https://github.com/pranavi-0906';
export const resumeUrl = '/downloads/Pranavi_Mallareddy_Resume.pdf';

export const projects = [
  { id: 'divya', link: 'https://divyavaahan.me', category: 'AI Developer', title: 'Divya Vaahan', description: 'AI-Powered Motorcycle Recommendation System.', tags: ['Gemini AI', 'Genkit AI', 'Python', 'SQL', 'Supabase', 'TypeScript', 'Lovable AI'], metric: 'AI', metricLabel: 'Recommendations', detail: 'Developed an AI-driven motorcycle modification recommendation system using budget-aware optimization, weighted scoring, and personalized recommendations.', outcomes: ['Developed an AI-driven motorcycle modification recommendation system using budget-aware optimization, weighted scoring, and personalized recommendations.', 'Implemented AI-powered modification visualization and intelligent recommendations based on user preferences and budget.', 'Role: AI Developer'] },
  { id: 'brain', link: 'https://tinyurl.com/braintumor2', category: 'Deep Learning', title: 'Brain Tumor Detection', description: 'Turning medical images into meaningful insights. A deep learning approach to precise brain tumor segmentation.', tags: ['ResUNET', 'TensorFlow', 'Computer Vision'], metric: '97%+', metricLabel: 'Model accuracy', detail: 'A medical AI project using ResUNET and transfer learning to identify and segment tumor regions in MRI images. The workflow brings together image preprocessing, deep learning model development, and evaluation.', outcomes: ['97%+ reported model accuracy', 'MRI image segmentation with ResUNET', 'Transfer learning for medical image analysis'] },
  { id: 'crime', link: 'https://tinyurl.com/crimecast', category: 'Machine Learning', title: 'Forecasting Crime Categories', description: 'Finding patterns in complexity. Predicting crime categories with data-driven machine learning models.', tags: ['Random Forest', 'KNN', 'Scikit-learn'], metric: '97%', metricLabel: 'Prediction accuracy', detail: 'A classification project exploring more than 20,000 crime records with Random Forest and KNN. Data preparation and model evaluation support a clearer understanding of category-level patterns.', outcomes: ['20,000+ records analyzed', '97% reported classification accuracy', 'Random Forest and KNN comparison'] },
  { id: 'business', link: 'https://github.com/pranavi-0906/Business-Data-Analysis', category: 'Data Science', title: 'Business Data Management', description: 'From raw data to better decisions. Exploring sales performance and optimizing inventory through analytics.', tags: ['Python', 'Pandas', 'Excel'], metric: 'Data → Insight', metricLabel: 'Business analytics', detail: 'A business analytics project focused on sales analysis and inventory optimization. Python, Pandas, and Excel transform business data into visual insights for more informed decisions.', outcomes: ['Sales performance analysis', 'Inventory optimization insights', 'Data visualization with Python and Excel'] },
] as const;

export const education = [
  { level: 'Intermediate', school: 'Sri Chaitanya Junior Kalasala', board: 'Board of Intermediate Education', place: 'Hyderabad, Telangana', score: '9.54', years: '2022-2026' },
  { level: 'School', school: 'Brilliant Grammar High School', board: 'Board of Secondary Education', place: 'Wanaparthy, Telangana', score: '10.0', years: '2020' },
] as const;

export const skillGroups = [
  { title: 'Programming Languages', icon: 'code', items: ['C', 'Java', 'Python', 'HTML', 'CSS', 'JS', 'Node', 'MongoDB', 'MySQL'] },
  { title: 'ML / Data Science', icon: 'brain', items: ['Machine Learning', 'Neural Network', 'CNN', 'Data Analysis', 'Data Visualization', 'Pandas', 'Excel'] },
  { title: 'Relevant Coursework & Tools', icon: 'layers', items: ['Data Structures', 'Algorithms', 'Data Science', 'OOPS', 'Operating Systems', 'Computer Networks', 'Computer Organization', 'Database Management Systems', 'Git', 'GitHub'] },
] as const;
