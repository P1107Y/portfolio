export const profile = {
  name: 'Sai Pranay Yada',
  roles: ['Data Scientist', 'AI/ML Engineer', 'GenAI Engineer'],
  location: 'Chicago, IL',
  email: 'yadasaipranay11@gmail.com',
  summary:
    "Results-driven Data Scientist and AI/ML Engineer with 3+ years of experience delivering end-to-end machine learning, deep learning, and Generative AI solutions across healthcare and technology. I build and deploy scalable ML models and LLM-powered applications, with hands-on expertise in CNNs, RNNs, Transformers, RAG, and prompt engineering, work that's improved model and business performance by up to 28%.",
}

export const skillGroups = [
  {
    title: 'Programming & Databases',
    skills: ['Python', 'SQL', 'R', 'Java', 'Scala', 'Pandas', 'NumPy', 'MySQL', 'PostgreSQL', 'SQL Server', 'MongoDB', 'Cassandra', 'Redis'],
  },
  {
    title: 'Machine Learning & AI',
    skills: ['Supervised & Unsupervised Learning', 'Regression', 'Classification', 'Clustering', 'Feature Engineering', 'Hyperparameter Tuning', 'XGBoost', 'LightGBM', 'Scikit-learn', 'A/B Testing', 'Hypothesis Testing'],
  },
  {
    title: 'Deep Learning & NLP',
    skills: ['Neural Networks', 'CNN', 'RNN', 'LSTM', 'Transformers', 'Attention Mechanisms', 'NLP', 'NER', 'Sentiment Analysis', 'Hugging Face'],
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
    skills: ['AWS (S3, EC2, SageMaker)', 'GCP (Vertex AI, BigQuery)', 'Azure ML', 'Docker', 'Kubernetes', 'MLflow', 'Kubeflow', 'CI/CD'],
  },
  {
    title: 'Visualization & Tools',
    skills: ['Tableau', 'Power BI', 'Matplotlib', 'Seaborn', 'Plotly', 'Streamlit', 'Git', 'Linux', 'REST APIs'],
  },
]

export const experience = [
  {
    company: 'CVS Health',
    role: 'Data Scientist – AI/ML Engineer',
    location: 'USA',
    period: 'Jun 2025 – Present',
    points: [
      'Developed and optimized large-scale data pipelines using Python, SQL, and Pandas, improving data accuracy and reporting efficiency by 25%.',
      'Built predictive regression and classification models to drive operational decision-making, improving forecast accuracy by 20%.',
      'Conducted EDA, hypothesis testing, and A/B testing to identify business opportunities, reducing operational variance by 18%.',
      'Designed and deployed interactive Power BI and Tableau dashboards for KPI tracking, cutting manual reporting effort by 30%.',
      'Leveraged AWS (S3, EC2, SageMaker) for scalable processing of structured and semi-structured data, increasing pipeline reliability by 22%.',
    ],
  },
  {
    company: 'iView Labs',
    role: 'Senior Data Scientist – GenAI Engineer',
    location: 'India',
    period: 'May 2021 – May 2023',
    points: [
      'Designed and implemented end-to-end ETL pipelines using Python and SQL, improving data processing efficiency by 35%.',
      'Developed classification and clustering models with Scikit-learn and XGBoost, increasing customer segmentation accuracy by 28%.',
      'Performed feature engineering and hyperparameter tuning, achieving a 22% improvement in model performance (F1, ROC-AUC).',
      'Built interactive dashboards with Tableau, Power BI, Matplotlib, and Seaborn, reducing reporting turnaround time by 40%.',
      'Optimized structured (MySQL, PostgreSQL) and NoSQL (MongoDB) queries, reducing data retrieval latency by 30%.',
    ],
  },
]

export const education = [
  {
    school: 'Illinois Institute of Technology, Chicago, IL',
    degree: 'Master of Science in Computer Science',
    period: 'Aug 2023 – Dec 2024',
  },
  {
    school: 'Indian Institute of Information Technology Kancheepuram, Chennai',
    degree: 'Bachelor of Technology',
    period: 'Jul 2019 – May 2023',
  },
]

export const projects = [
  {
    title: 'Multi-Language AI Chatbot',
    description:
      'Full-stack conversational AI chatbot supporting 5 languages, with user authentication and persistent chat history. Implemented LLM integration and prompt engineering techniques.',
    tech: ['Streamlit', 'SQLite', 'OpenAI API', 'Google Translate API'],
  },
  {
    title: 'AI Cafe Name & Menu Generator',
    description:
      'Interactive web application that dynamically generates cafe names and cuisine-specific menus using Generative AI.',
    tech: ['LangChain', 'Streamlit', 'OpenAI GPT'],
  },
  {
    title: 'Linkage Attack & Privacy Preservation',
    description:
      'Linkage attack analysis on a 67,210-record loan dataset. Implemented K-Anonymity, L-Diversity, and Differential Privacy while preserving data utility.',
    tech: ['Naive Bayes', 'K-Means', 'Python'],
  },
  {
    title: 'Earthquake Detection using Deep Learning',
    description:
      'CNN (AlexNet, VGG, custom) and RNN models on STEAD and Distributed Acoustic Sensing datasets for earthquake classification, achieving 97.58% accuracy.',
    tech: ['CNN', 'RNN', 'TensorFlow', 'Keras'],
  },
  {
    title: 'Healthcare Management System',
    description:
      'Relational database with 10+ tables and a Python CLI tool supporting full CRUD operations and advanced OLAP queries with robust exception handling.',
    tech: ['Python', 'SQL', 'OLAP'],
  },
]
