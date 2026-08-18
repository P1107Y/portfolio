export const profile = {
  name: 'Sai Pranay Yada',
  role: 'Data Scientist / AI-ML Engineer',
  location: 'Chicago, IL',
  email: 'yadasaipranay11@gmail.com',
  summary:
    "Results-driven Data Scientist and AI/ML Engineer with 3+ years of experience delivering end-to-end machine learning, deep learning, and Generative AI solutions in healthcare and technology domains. Expertise in Python, SQL, statistical modeling, predictive analytics, feature engineering, and MLOps. Hands-on experience with CNN, RNN, LSTM, Transformers, LLMs, RAG, prompt engineering, fine-tuning, Hugging Face, LangChain, and cloud platforms (AWS, GCP, Azure).",
}

export const skillGroups = [
  {
    title: 'Programming & Databases',
    skills: ['Python', 'SQL', 'R', 'Java', 'Scala', 'Pandas', 'NumPy', 'MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Cassandra', 'Redis'],
  },
  {
    title: 'Machine Learning & AI',
    skills: ['Supervised Learning', 'Unsupervised Learning', 'Regression', 'Classification', 'Clustering', 'Feature Engineering', 'Hyperparameter Tuning', 'Model Evaluation', 'Predictive Modeling', 'XGBoost', 'LightGBM', 'Scikit-learn', 'A/B Testing', 'Hypothesis Testing'],
  },
  {
    title: 'Deep Learning & NLP',
    skills: ['Neural Networks', 'CNN', 'RNN', 'LSTM', 'Transformers', 'Attention Mechanisms', 'NLP', 'NER', 'Sentiment Analysis', 'Tokenization', 'Hugging Face'],
  },
  {
    title: 'Generative AI',
    skills: ['LLMs', 'Prompt Engineering', 'Fine-Tuning', 'RAG', 'Embeddings', 'Vector Databases', 'LangChain', 'OpenAI API'],
  },
  {
    title: 'Big Data & Frameworks',
    skills: ['Apache Spark', 'Kafka', 'Hadoop', 'TensorFlow', 'PyTorch', 'Keras'],
  },
  {
    title: 'Cloud & MLOps',
    skills: ['AWS (S3, EC2, SageMaker)', 'GCP (Vertex AI, BigQuery)', 'Azure Machine Learning', 'Docker', 'Kubernetes', 'MLflow', 'Kubeflow', 'CI/CD', 'Model Deployment', 'Model Monitoring'],
  },
  {
    title: 'Visualization & Tools',
    skills: ['Tableau', 'Power BI', 'Matplotlib', 'Seaborn', 'Plotly', 'Git', 'Linux', 'REST APIs', 'Streamlit', 'Jupyter Notebook'],
  },
  {
    title: 'Soft Skills',
    skills: ['Problem Solving', 'Data Storytelling', 'Stakeholder Communication', 'Cross-Functional Collaboration', 'Ethical AI'],
  },
]

// Only skills explicitly tied to a specific role or project bullet in the resume
// are mapped here. Everything else in skillGroups is real experience with no
// single citable source, so it intentionally has no entries below.
export const skillUsage = {
  'Python': ['cvs', 'iview', 'healthcare'],
  'SQL': ['cvs', 'iview', 'healthcare'],
  'Pandas': ['cvs'],
  'MySQL': ['iview'],
  'PostgreSQL': ['iview'],
  'MongoDB': ['iview'],
  'Regression': ['cvs'],
  'Classification': ['cvs'],
  'Clustering': ['linkage'],
  'Feature Engineering': ['iview'],
  'Hyperparameter Tuning': ['iview'],
  'XGBoost': ['iview', 'pub2'],
  'Scikit-learn': ['iview'],
  'A/B Testing': ['cvs'],
  'Hypothesis Testing': ['cvs', 'iview'],
  'CNN': ['earthquake'],
  'RNN': ['earthquake'],
  'LLMs': ['chatbot'],
  'Prompt Engineering': ['chatbot'],
  'LangChain': ['cafe'],
  'OpenAI API': ['chatbot', 'cafe'],
  'AWS (S3, EC2, SageMaker)': ['cvs'],
  'Tableau': ['cvs', 'iview'],
  'Power BI': ['cvs', 'iview'],
  'Matplotlib': ['iview'],
  'Seaborn': ['iview'],
  'Streamlit': ['chatbot', 'cafe'],
  'Git': ['iview'],
  'Data Storytelling': ['cvs'],
}

export const experience = [
  {
    id: 'cvs',
    company: 'CVS Health',
    role: 'Data Scientist, AI/ML Engineer',
    location: 'USA',
    start: '2024-06-01',
    end: null,
    period: 'Jun 2024 – Present',
    points: [
      { text: 'Developed and optimized large-scale data pipelines using Python, SQL, and Pandas through automated validation and cleansing processes.', metric: '25%', metricLabel: 'reporting efficiency' },
      { text: 'Built predictive regression and classification models to drive operational decision-making.', metric: '20%', metricLabel: 'forecast accuracy' },
      { text: 'Conducted EDA, hypothesis testing, and A/B testing to identify business opportunities.', metric: '18%', metricLabel: 'variance reduction' },
      { text: 'Designed and deployed interactive Power BI and Tableau dashboards for KPI tracking and performance monitoring.', metric: '30%', metricLabel: 'less manual reporting' },
      { text: 'Leveraged AWS (S3, EC2, SageMaker) for scalable processing of structured and semi-structured data.', metric: '22%', metricLabel: 'pipeline reliability' },
      { text: 'Collaborated with product, engineering, and business stakeholders to translate analytical insights into strategy.', metric: '15%', metricLabel: 'faster decisions' },
      { text: 'Applied time series analysis and data storytelling to communicate insights to non-technical audiences.', metric: null, metricLabel: null },
    ],
  },
  {
    id: 'iview',
    company: 'iView Labs',
    role: 'Senior Data Scientist, GenAI Engineer',
    location: 'India',
    start: '2021-05-01',
    end: '2023-05-31',
    period: 'May 2021 – May 2023',
    points: [
      { text: 'Designed and implemented end-to-end ETL pipelines using Python and SQL.', metric: '35%', metricLabel: 'data processing efficiency' },
      { text: 'Developed classification and clustering models with Scikit-learn and XGBoost.', metric: '28%', metricLabel: 'segmentation accuracy' },
      { text: 'Performed feature engineering, model evaluation, and hyperparameter tuning.', metric: '22%', metricLabel: 'F1 / ROC-AUC improvement' },
      { text: 'Conducted statistical analysis, hypothesis testing, and time series forecasting for demand planning.', metric: null, metricLabel: null },
      { text: 'Built interactive dashboards with Tableau, Power BI, Matplotlib, and Seaborn.', metric: '40%', metricLabel: 'faster reporting' },
      { text: 'Optimized structured (MySQL, PostgreSQL) and NoSQL (MongoDB) queries.', metric: '30%', metricLabel: 'lower retrieval latency' },
      { text: 'Used Git for version control across cross-functional Generative AI and ML delivery.', metric: null, metricLabel: null },
    ],
  },
]

export const education = [
  {
    id: 'mscs',
    degree: 'M.S. Computer Science',
    school: 'Illinois Institute of Technology, Chicago, IL',
    start: '2023-08-01',
    end: '2024-12-31',
    period: 'Aug 2023 – Dec 2024',
  },
  {
    id: 'btech',
    degree: 'B.Tech',
    school: 'Indian Institute of Information Technology Kancheepuram, Chennai',
    start: '2019-07-01',
    end: '2023-05-31',
    period: 'Jul 2019 – May 2023',
  },
]

// Chronological trajectory combining education and employment, used to draw
// the timeline chart. Dates are the same ones printed on the resume.
export const timeline = [
  { id: 'btech', kind: 'education', title: 'B.Tech, Computer Science', org: 'IIIT Kancheepuram, Chennai', start: '2019-07-01', end: '2023-05-31' },
  { id: 'iview', kind: 'work', title: 'Senior Data Scientist, GenAI Engineer', org: 'iView Labs, India', start: '2021-05-01', end: '2023-05-31' },
  { id: 'mscs', kind: 'education', title: 'M.S. Computer Science', org: 'Illinois Institute of Technology', start: '2023-08-01', end: '2024-12-31' },
  { id: 'cvs', kind: 'work', title: 'Data Scientist, AI/ML Engineer', org: 'CVS Health, USA', start: '2024-06-01', end: null },
]

export const projects = [
  {
    id: 'chatbot',
    index: '01',
    title: 'Multi-Language AI Chatbot',
    context: 'A conversational assistant needed to serve users across languages with persistent, authenticated sessions rather than a single-language stateless demo.',
    approach: 'Engineered a full-stack chatbot with LLM integration and prompt engineering, backed by user authentication, registration/login, and persistent chat history.',
    stack: ['Streamlit', 'SQLite', 'OpenAI API', 'Google Translate API'],
    metric: { label: 'Languages supported', value: '5' },
  },
  {
    id: 'cafe',
    index: '02',
    title: 'AI Cafe Name & Menu Generator',
    context: 'Generative AI applied to a concrete creative-generation task: producing brand names and menus rather than open-ended chat.',
    approach: 'Built an interactive web application using LangChain and OpenAI GPT models to dynamically generate cafe names and cuisine-specific menus.',
    stack: ['LangChain', 'Streamlit', 'OpenAI GPT'],
    metric: null,
  },
  {
    id: 'linkage',
    index: '03',
    title: 'Linkage Attack & Privacy Preservation',
    context: 'A loan dataset needed to be evaluated for re-identification risk while remaining usable for downstream modeling.',
    approach: 'Performed linkage attack analysis and implemented K-Anonymity, L-Diversity, and Differential Privacy using Naive Bayes and K-Means clustering while maintaining data utility.',
    stack: ['Naive Bayes', 'K-Means', 'K-Anonymity', 'L-Diversity', 'Differential Privacy'],
    metric: { label: 'Dataset size', value: '67,210 records' },
  },
  {
    id: 'earthquake',
    index: '04',
    title: 'Earthquake Detection using Deep Learning',
    context: 'Distinguishing seismic events from noise across two different sensing modalities: seismometer waveforms and distributed acoustic sensing.',
    approach: 'Built CNN (AlexNet, VGG, custom) and RNN models on the STEAD and Distributed Acoustic Sensing (DAS) datasets for earthquake vs. non-earthquake classification.',
    stack: ['CNN', 'RNN', 'AlexNet', 'VGG', 'STEAD', 'DAS'],
    metric: { label: 'Accuracy (CNN)', value: '97.58%' },
  },
  {
    id: 'healthcare',
    index: '05',
    title: 'Healthcare Management System',
    context: 'Clinical operations needed structured, auditable record-keeping with analytical query support, not just basic storage.',
    approach: 'Designed a relational database with 10+ tables and a Python CLI tool supporting full CRUD operations and advanced OLAP queries with robust exception handling.',
    stack: ['Python', 'SQL', 'CRUD', 'OLAP'],
    metric: { label: 'Schema size', value: '10+ tables' },
  },
]

export const publications = [
  {
    id: 'pub1',
    title: 'Classification Studies on Vibrational Pattern of Distributed Fiber Sensors using Machine Learning',
    venue: 'IEEE Bombay Section Signature Conference',
    year: '2022',
    detail: 'Applied SVM, Random Forest, and KNN on 21,000 spectrograms, achieving 86.1% accuracy with SVM after hyperparameter tuning and 5-fold cross-validation.',
    metric: { label: 'Accuracy (SVM)', value: '86.1%' },
    link: 'https://ieeexplore.ieee.org/document/10037519',
  },
  {
    id: 'pub2',
    title: 'ML Techniques for Impact Monitoring and Localization on Metallic Plates using Fiber Bragg Grating Sensors',
    venue: 'International Conference on Photonics',
    year: '2023',
    detail: 'Developed XGBoost, Decision Tree, SVM, and Ensemble models achieving 87.78% accuracy for impact localization using 5-fold cross-validation.',
    metric: { label: 'Accuracy', value: '87.78%' },
  },
]

// Human-readable labels for the ids referenced in skillUsage, so the
// Technology Matrix can render citations without duplicating titles.
export const sourceLabels = {
  cvs: 'CVS Health',
  iview: 'iView Labs',
  chatbot: 'Multi-Language AI Chatbot',
  cafe: 'AI Cafe Name & Menu Generator',
  linkage: 'Linkage Attack & Privacy Preservation',
  earthquake: 'Earthquake Detection using Deep Learning',
  healthcare: 'Healthcare Management System',
  pub2: 'ML Techniques for Impact Monitoring (Photonics 2023)',
}

export const certifications = [
  'Agile with Atlassian Jira',
  'Azure Fundamentals (AZ-900)',
  'Certified Data Engineer (micro1)',
  'The Joy of Computing using Python',
  'Getting Started with Amazon Redshift',
  'Power BI for Beginners',
]
