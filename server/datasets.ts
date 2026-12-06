import type {
  SampleJobDescriptionItem,
  SampleResumeItem,
  SkillCategory,
} from '../shared/types.ts';

export interface SkillDefinition {
  name: string;
  category: SkillCategory;
  type: 'technical' | 'soft';
  aliases: string[];
  learningTip: string;
}

export interface JobRoleProfile {
  id: string;
  title: string;
  department: string;
  salaryBandIndia: string;
  description: string;
  coreSkills: string[];
  bonusSkills: string[];
  recommendedProjects: string[];
  trainingDocuments: string[];
}

export const SKILL_TAXONOMY: SkillDefinition[] = [
  // 1. Programming Languages
  {
    name: 'Python',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['python', 'python3', 'py'],
    learningTip: 'Master Python data structures, file I/O, OOP, and scripting via Python.org docs or Automate the Boring Stuff.',
  },
  {
    name: 'SQL',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['sql', 'structured query language', 'mysql', 't-sql', 'pl/sql'],
    learningTip: 'Practice SELECT, JOINs, CTEs, GROUP BY, and Window Functions on SQLBolt or LeetCode SQL 50.',
  },
  {
    name: 'Java',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['java', 'core java', 'java se'],
    learningTip: 'Build object-oriented services and practice collections, exception handling, and JDBC.',
  },
  {
    name: 'JavaScript',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['javascript', 'js', 'es6', 'ecmascript'],
    learningTip: 'Learn modern ES6+, async/await, DOM manipulation, and Fetch API fundamentals.',
  },
  {
    name: 'TypeScript',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['typescript', 'ts'],
    learningTip: 'Add strict static typing, interfaces, and generics to web and Node.js applications.',
  },
  {
    name: 'R',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['r programming', 'rstudio', 'ggplot2', 'dplyr'],
    learningTip: 'Explore tidyverse, dplyr, and ggplot2 for statistical data analysis.',
  },
  {
    name: 'C++',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['c++', 'cpp'],
    learningTip: 'Strengthen STL containers, pointers, and algorithmic problem solving.',
  },
  {
    name: 'C',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['c programming', 'ansi c'],
    learningTip: 'Review memory management, arrays, and foundational systems concepts.',
  },
  {
    name: 'HTML/CSS',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['html', 'html5', 'css', 'css3', 'html/css'],
    learningTip: 'Practice semantic HTML5, responsive Flexbox/Grid layouts, and accessibility basics.',
  },
  {
    name: 'PHP',
    category: 'Programming Languages',
    type: 'technical',
    aliases: ['php', 'laravel'],
    learningTip: 'Learn server-side scripting, PDO prepared statements, and MVC routing.',
  },

  // 2. Data Science & ML
  {
    name: 'Pandas',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['pandas', 'dataframe', 'dataframes'],
    learningTip: 'Practice data cleaning, merging, groupby aggregations, and missing-value handling in Jupyter notebooks.',
  },
  {
    name: 'NumPy',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['numpy', 'numerical python'],
    learningTip: 'Learn vectorized array operations, broadcasting, and matrix math.',
  },
  {
    name: 'Scikit-learn',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['scikit-learn', 'sklearn', 'scikit learn'],
    learningTip: 'Build end-to-end pipelines using TfidfVectorizer, train_test_split, LogisticRegression, and RandomForest.',
  },
  {
    name: 'Machine Learning',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['machine learning', 'ml', 'supervised learning', 'unsupervised learning', 'predictive modeling'],
    learningTip: 'Study regression, classification, evaluation metrics (Precision, Recall, F1), and overfitting prevention.',
  },
  {
    name: 'NLP',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['nlp', 'natural language processing', 'spacy', 'nltk', 'text mining', 'tf-idf', 'tfidf'],
    learningTip: 'Practice tokenization, lemmatization, TF-IDF vectorization, cosine similarity, and Named Entity Recognition.',
  },
  {
    name: 'Deep Learning',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['deep learning', 'neural networks', 'cnn', 'rnn', 'transformers'],
    learningTip: 'Learn neural network layers, backpropagation, and transfer learning using Keras or PyTorch.',
  },
  {
    name: 'TensorFlow',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['tensorflow', 'keras'],
    learningTip: 'Build and evaluate sequential models with TensorFlow/Keras on public benchmark datasets.',
  },
  {
    name: 'PyTorch',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['pytorch', 'torch'],
    learningTip: 'Learn tensors, autograd, Dataset/DataLoader, and training loops in PyTorch.',
  },
  {
    name: 'Statistics',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['statistics', 'statistical analysis', 'hypothesis testing', 'probability', 'a/b testing', 'regression analysis'],
    learningTip: 'Master descriptive statistics, p-values, confidence intervals, correlation, and A/B test design.',
  },
  {
    name: 'Data Cleaning',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['data cleaning', 'data wrangling', 'data preprocessing', 'eda', 'exploratory data analysis'],
    learningTip: 'Document an EDA project handling nulls, outliers, duplicates, and feature scaling.',
  },
  {
    name: 'Feature Engineering',
    category: 'Data Science & ML',
    type: 'technical',
    aliases: ['feature engineering', 'feature selection', 'model evaluation', 'cross validation'],
    learningTip: 'Practice encoding categoricals, scaling features, and validating models with k-fold cross-validation.',
  },

  // 3. Analytics & BI Tools
  {
    name: 'Excel',
    category: 'Analytics & BI Tools',
    type: 'technical',
    aliases: ['excel', 'ms excel', 'microsoft excel', 'pivot tables', 'vlookup', 'xlookup', 'spreadsheets'],
    learningTip: 'Master Pivot Tables, XLOOKUP, Power Query, conditional formatting, and KPI dashboards.',
  },
  {
    name: 'Power BI',
    category: 'Analytics & BI Tools',
    type: 'technical',
    aliases: ['power bi', 'powerbi', 'dax', 'power query'],
    learningTip: 'Build an interactive multi-page Power BI dashboard using star schema modeling and DAX measures.',
  },
  {
    name: 'Tableau',
    category: 'Analytics & BI Tools',
    type: 'technical',
    aliases: ['tableau', 'tableau desktop', 'tableau public'],
    learningTip: 'Publish 2–3 storytelling dashboards on Tableau Public using calculated fields and parameters.',
  },
  {
    name: 'Data Visualization',
    category: 'Analytics & BI Tools',
    type: 'technical',
    aliases: ['data visualization', 'matplotlib', 'seaborn', 'plotly', 'charting', 'dashboarding'],
    learningTip: 'Create clear business visuals in Plotly, Matplotlib, or Seaborn focused on executive insights.',
  },
  {
    name: 'Google Analytics',
    category: 'Analytics & BI Tools',
    type: 'technical',
    aliases: ['google analytics', 'ga4', 'web analytics', 'google tag manager'],
    learningTip: 'Complete the free Google Analytics 4 certification and practice funnel & conversion tracking.',
  },
  {
    name: 'ETL',
    category: 'Analytics & BI Tools',
    type: 'technical',
    aliases: ['etl', 'data pipeline', 'data warehousing', 'data modeling'],
    learningTip: 'Learn extract-transform-load workflows using Python scripts and relational staging tables.',
  },
  {
    name: 'KPI Reporting',
    category: 'Analytics & BI Tools',
    type: 'technical',
    aliases: ['kpi', 'kpi reporting', 'business reporting', 'metrics reporting', 'mis reporting'],
    learningTip: 'Practice translating raw datasets into executive KPI scorecards with clear trend commentary.',
  },

  // 4. Web & Software Engineering
  {
    name: 'Django',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['django', 'django rest framework', 'drf'],
    learningTip: 'Build a CRUD web app with Django models, ORM queries, authentication, and REST endpoints.',
  },
  {
    name: 'Flask',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['flask'],
    learningTip: 'Create lightweight Python microservices and REST APIs with Flask blueprints.',
  },
  {
    name: 'FastAPI',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['fastapi'],
    learningTip: 'Build typed async Python APIs with Pydantic validation and automatic OpenAPI docs.',
  },
  {
    name: 'Streamlit',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['streamlit'],
    learningTip: 'Deploy interactive Python ML dashboards rapidly with Streamlit session state and caching.',
  },
  {
    name: 'REST APIs',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['rest api', 'rest apis', 'restful', 'api development', 'json api', 'apis'],
    learningTip: 'Practice designing clean HTTP endpoints, status codes, authentication headers, and JSON schemas.',
  },
  {
    name: 'Git',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['git', 'github', 'gitlab', 'version control'],
    learningTip: 'Learn branching, pull requests, commit hygiene, and maintain clean READMEs on GitHub.',
  },
  {
    name: 'SQLite',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['sqlite', 'sqlite3'],
    learningTip: 'Use SQLite with parameterized queries to persist application history and structured records.',
  },
  {
    name: 'PostgreSQL',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['postgresql', 'postgres'],
    learningTip: 'Practice relational schema design, indexing, and query optimization in PostgreSQL.',
  },
  {
    name: 'MongoDB',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['mongodb', 'nosql'],
    learningTip: 'Understand document modeling, aggregation pipelines, and indexing in MongoDB.',
  },
  {
    name: 'React',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['react', 'reactjs', 'react.js'],
    learningTip: 'Build modular component interfaces using hooks, state management, and clean API integration.',
  },
  {
    name: 'Docker',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['docker', 'containerization'],
    learningTip: 'Learn to write a clean Dockerfile to package Python or web apps reproducibly.',
  },
  {
    name: 'Linux',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['linux', 'bash', 'shell scripting', 'ubuntu'],
    learningTip: 'Practice CLI navigation, process management, permissions, and shell scripts.',
  },
  {
    name: 'OOP',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['oop', 'object oriented programming', 'object-oriented', 'design patterns'],
    learningTip: 'Apply encapsulation, inheritance, polymorphism, and modular class design in Python or Java.',
  },
  {
    name: 'Cloud Basics',
    category: 'Web & Software Engineering',
    type: 'technical',
    aliases: ['aws', 'azure', 'gcp', 'google cloud', 'cloud computing'],
    learningTip: 'Learn core cloud storage, compute, and deployment workflows using free-tier cloud sandboxes.',
  },

  // 5. Testing & QA
  {
    name: 'Manual Testing',
    category: 'Testing & QA',
    type: 'technical',
    aliases: ['manual testing', 'functional testing', 'regression testing', 'smoke testing', 'sanity testing', 'uat'],
    learningTip: 'Practice writing structured test scenarios, edge cases, and regression checklists for web apps.',
  },
  {
    name: 'Test Cases',
    category: 'Testing & QA',
    type: 'technical',
    aliases: ['test cases', 'test case design', 'test plan', 'test planning', 'test execution'],
    learningTip: 'Create clear test plans covering preconditions, steps, expected vs. actual results, and severity.',
  },
  {
    name: 'Selenium',
    category: 'Testing & QA',
    type: 'technical',
    aliases: ['selenium', 'selenium webdriver', 'playwright', 'cypress'],
    learningTip: 'Automate login, form submission, and validation checks using Selenium with Python or Java.',
  },
  {
    name: 'Bug Tracking',
    category: 'Testing & QA',
    type: 'technical',
    aliases: ['bug tracking', 'defect tracking', 'bug reporting', 'defect lifecycle'],
    learningTip: 'Write reproducible defect reports with clear steps, screenshots, logs, and priority levels.',
  },
  {
    name: 'Jira',
    category: 'Testing & QA',
    type: 'technical',
    aliases: ['jira', 'bugzilla', 'azure devops'],
    learningTip: 'Practice creating epics, sprints, defect tickets, and test-tracking workflows in Jira.',
  },
  {
    name: 'API Testing',
    category: 'Testing & QA',
    type: 'technical',
    aliases: ['postman', 'api testing', 'swagger'],
    learningTip: 'Build automated API test collections and response assertions in Postman.',
  },
  {
    name: 'Pytest',
    category: 'Testing & QA',
    type: 'technical',
    aliases: ['pytest', 'unittest', 'unit testing', 'junit', 'automation testing'],
    learningTip: 'Write automated unit and integration test suites using Pytest fixtures and assertions.',
  },
  {
    name: 'SDLC / STLC',
    category: 'Testing & QA',
    type: 'technical',
    aliases: ['sdlc', 'stlc', 'software testing life cycle', 'qa methodologies', 'quality assurance'],
    learningTip: 'Understand every phase of SDLC and STLC, traceability matrices, and release sign-off criteria.',
  },

  // 6. Digital Marketing & Growth
  {
    name: 'SEO',
    category: 'Digital Marketing & Growth',
    type: 'technical',
    aliases: ['seo', 'search engine optimization', 'on-page seo', 'off-page seo', 'keyword research', 'google search console'],
    learningTip: 'Practice keyword research, technical site audits, meta optimization, and Search Console reporting.',
  },
  {
    name: 'SEM & Paid Ads',
    category: 'Digital Marketing & Growth',
    type: 'technical',
    aliases: ['sem', 'google ads', 'ppc', 'meta ads', 'facebook ads', 'paid search', 'performance marketing'],
    learningTip: 'Learn campaign structuring, CPC/ROAS metrics, audience targeting, and ad-copy A/B testing.',
  },
  {
    name: 'Social Media Marketing',
    category: 'Digital Marketing & Growth',
    type: 'technical',
    aliases: ['social media marketing', 'smm', 'instagram marketing', 'linkedin marketing', 'social media management'],
    learningTip: 'Build a monthly content calendar with engagement-rate and reach tracking across platforms.',
  },
  {
    name: 'Content Strategy',
    category: 'Digital Marketing & Growth',
    type: 'technical',
    aliases: ['content marketing', 'content strategy', 'copywriting', 'blogging', 'content creation'],
    learningTip: 'Practice writing conversion-focused landing pages, blogs, and audience-segmented campaigns.',
  },
  {
    name: 'Email Marketing',
    category: 'Digital Marketing & Growth',
    type: 'technical',
    aliases: ['email marketing', 'mailchimp', 'hubspot', 'crm', 'lead generation', 'drip campaigns'],
    learningTip: 'Learn audience segmentation, open/CTR optimization, and automated nurture flows.',
  },
  {
    name: 'Canva & Design Tools',
    category: 'Digital Marketing & Growth',
    type: 'technical',
    aliases: ['canva', 'figma', 'photoshop', 'creative design'],
    learningTip: 'Design cohesive campaign creatives and presentation assets with clean visual hierarchy.',
  },

  // 7. Business, HR & Management
  {
    name: 'Requirements Gathering',
    category: 'Business, HR & Management',
    type: 'technical',
    aliases: ['requirements gathering', 'brd', 'frd', 'srs', 'business requirements', 'user stories', 'use cases'],
    learningTip: 'Practice writing structured BRDs, user stories with acceptance criteria, and process flows.',
  },
  {
    name: 'Agile & Scrum',
    category: 'Business, HR & Management',
    type: 'technical',
    aliases: ['agile', 'scrum', 'kanban', 'sprint planning', 'sprint'],
    learningTip: 'Understand sprint ceremonies, backlog refinement, velocity tracking, and Agile roles.',
  },
  {
    name: 'Project Coordination',
    category: 'Business, HR & Management',
    type: 'technical',
    aliases: ['project management', 'project coordination', 'project scheduling', 'ms project', 'trello', 'asana', 'notion', 'risk management'],
    learningTip: 'Master milestone tracking, WBS, dependency logs, RAID registers, and status reporting.',
  },
  {
    name: 'Process Modeling',
    category: 'Business, HR & Management',
    type: 'technical',
    aliases: ['process modeling', 'bpmn', 'flowchart', 'visio', 'lucidchart', 'gap analysis', 'swot'],
    learningTip: 'Map As-Is vs. To-Be workflows using clean process diagrams and bottleneck analysis.',
  },
  {
    name: 'HR Analytics & HRIS',
    category: 'Business, HR & Management',
    type: 'technical',
    aliases: ['hr analytics', 'people analytics', 'hris', 'workday', 'sap successfactors', 'ats', 'workforce planning'],
    learningTip: 'Analyze attrition rate, time-to-hire, offer acceptance, and employee engagement metrics.',
  },
  {
    name: 'Recruitment & Talent Ops',
    category: 'Business, HR & Management',
    type: 'technical',
    aliases: ['recruitment', 'talent acquisition', 'onboarding', 'payroll', 'employee relations', 'hr operations', 'performance management'],
    learningTip: 'Learn end-to-end hiring funnel tracking, structured interviewing, and HR compliance metrics.',
  },
  {
    name: 'Stakeholder Management',
    category: 'Business, HR & Management',
    type: 'technical',
    aliases: ['stakeholder management', 'client communication', 'vendor management', 'cross-functional'],
    learningTip: 'Practice aligning technical teams and business sponsors through concise status updates.',
  },
  {
    name: 'Documentation',
    category: 'Business, HR & Management',
    type: 'technical',
    aliases: ['documentation', 'technical writing', 'minutes of meeting', 'sop', 'reporting'],
    learningTip: 'Maintain crisp SOPs, meeting action logs, and executive summary decks.',
  },

  // 8. Soft & Professional Skills
  {
    name: 'Communication',
    category: 'Soft & Professional Skills',
    type: 'soft',
    aliases: ['communication', 'verbal communication', 'written communication', 'interpersonal'],
    learningTip: 'Highlight presentations, reports, or stakeholder reviews you delivered with clear outcomes.',
  },
  {
    name: 'Problem Solving',
    category: 'Soft & Professional Skills',
    type: 'soft',
    aliases: ['problem solving', 'problem-solving', 'troubleshooting', 'root cause analysis'],
    learningTip: 'Describe specific bottlenecks you solved using STAR format (Situation, Task, Action, Result).',
  },
  {
    name: 'Analytical Thinking',
    category: 'Soft & Professional Skills',
    type: 'soft',
    aliases: ['analytical thinking', 'analytical skills', 'critical thinking', 'data-driven'],
    learningTip: 'Back analytical claims with concrete numbers (e.g., reduced error rate by 18%).',
  },
  {
    name: 'Teamwork',
    category: 'Soft & Professional Skills',
    type: 'soft',
    aliases: ['teamwork', 'team collaboration', 'collaboration', 'team player'],
    learningTip: 'Mention cross-functional projects, Git collaboration, or group academic capstone roles.',
  },
  {
    name: 'Leadership',
    category: 'Soft & Professional Skills',
    type: 'soft',
    aliases: ['leadership', 'team lead', 'mentoring', 'initiative'],
    learningTip: 'Showcase college club leadership, project ownership, or mentoring juniors.',
  },
  {
    name: 'Time Management',
    category: 'Soft & Professional Skills',
    type: 'soft',
    aliases: ['time management', 'multitasking', 'deadline', 'organization', 'organizational skills'],
    learningTip: 'Demonstrate on-time milestone delivery across parallel tasks or academic projects.',
  },
  {
    name: 'Presentation Skills',
    category: 'Soft & Professional Skills',
    type: 'soft',
    aliases: ['presentation', 'presentations', 'powerpoint', 'storytelling', 'public speaking'],
    learningTip: 'Connect data findings to executive slide narratives and visual storytelling.',
  },
  {
    name: 'Attention to Detail',
    category: 'Soft & Professional Skills',
    type: 'soft',
    aliases: ['attention to detail', 'detail-oriented', 'accuracy', 'thoroughness'],
    learningTip: 'Demonstrate quality checks, validation steps, and zero-defect deliverables.',
  },
  {
    name: 'Adaptability',
    category: 'Soft & Professional Skills',
    type: 'soft',
    aliases: ['adaptability', 'quick learner', 'fast learner', 'flexibility'],
    learningTip: 'Point to new tools or domains you picked up rapidly during projects or internships.',
  },
];

export const JOB_ROLE_CORPUS: JobRoleProfile[] = [
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    department: 'Data & Analytics',
    salaryBandIndia: '₹4.0L – ₹8.5L / yr (Entry–Mid)',
    description:
      'Transforms raw business datasets into clean reports, interactive BI dashboards, and actionable insights using SQL, Python, Excel, and Power BI/Tableau.',
    coreSkills: ['SQL', 'Excel', 'Python', 'Pandas', 'Data Visualization', 'Power BI', 'Data Cleaning', 'Statistics'],
    bonusSkills: ['Tableau', 'KPI Reporting', 'ETL', 'NumPy', 'Analytical Thinking', 'Presentation Skills'],
    recommendedProjects: [
      'Sales & Customer Churn Interactive Dashboard in Power BI + SQL',
      'End-to-End E-Commerce Exploratory Data Analysis with Python Pandas',
      'Automated Weekly KPI Reporting Pipeline using SQLite and Plotly',
    ],
    trainingDocuments: [
      'data analyst sql excel power bi dashboards kpi reporting data cleaning exploratory data analysis pandas python visualization business insights queries pivot tables',
      'junior data analyst tableau sql database queries mysql data wrangling statistics correlation trends monthly revenue dashboards stakeholder presentations',
      'analytics intern python pandas numpy matplotlib seaborn cleaned sales datasets built power bi star schema dax measures reporting accuracy',
      'business intelligence data analyst etl pipelines sql joins window functions excel vlookup automated mis reporting analytical thinking problem solving',
      'bca data analytics graduate sql python data visualization power bi customer segmentation cohort analysis spreadsheets storytelling',
    ],
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    department: 'Strategy & Product',
    salaryBandIndia: '₹4.5L – ₹9.5L / yr (Entry–Mid)',
    description:
      'Bridges business stakeholders and technical engineering teams by gathering requirements, modeling processes, analyzing KPIs, and validating solutions.',
    coreSkills: [
      'Requirements Gathering',
      'SQL',
      'Excel',
      'Process Modeling',
      'Stakeholder Management',
      'Agile & Scrum',
      'KPI Reporting',
      'Documentation',
    ],
    bonusSkills: ['Power BI', 'Tableau', 'Jira', 'Communication', 'Analytical Thinking', 'Presentation Skills'],
    recommendedProjects: [
      'BRD & User Story Specification + Wireframe Flow for an E-Commerce Checkout Redesign',
      'Retail Store Operational Bottleneck & Gap Analysis Dashboard in Excel/Power BI',
      'Agile Sprint Backlog & Acceptance Criteria Case Study in Jira',
    ],
    trainingDocuments: [
      'business analyst requirements gathering brd frd srs user stories stakeholder management process modeling bpmn gap analysis agile scrum',
      'junior business analyst sql excel pivot tables kpi reporting uat testing jira backlog refinement client communication functional specifications',
      'operations business analyst swot analysis workflow optimization lucidchart visio power bi executive dashboards presentation skills',
      'product business analyst translating business needs into technical specifications acceptance criteria sprint reviews cross functional collaboration',
      'it business analyst documentation process improvement requirements elicitation cost benefit analysis data driven decision making',
    ],
  },
  {
    id: 'python-developer',
    title: 'Python Developer',
    department: 'Software Engineering',
    salaryBandIndia: '₹4.5L – ₹10.0L / yr (Entry–Mid)',
    description:
      'Designs, develops, and maintains scalable backend applications, automation scripts, and REST APIs using Python, Django/Flask/FastAPI, SQL, and Git.',
    coreSkills: ['Python', 'REST APIs', 'SQL', 'Git', 'OOP', 'Django', 'Flask', 'SQLite'],
    bonusSkills: ['FastAPI', 'PostgreSQL', 'Streamlit', 'Docker', 'Linux', 'Pytest', 'HTML/CSS', 'Problem Solving'],
    recommendedProjects: [
      'Full-Stack REST API Service with FastAPI/Django, SQLite/PostgreSQL, and Pytest Suite',
      'Automated Resume/Document Processing Web App in Python & Streamlit',
      'Task & Expense Tracker Backend with Authentication and Role Permissions',
    ],
    trainingDocuments: [
      'python developer backend django flask fastapi rest apis json endpoints sqlite postgresql orm git github version control object oriented programming',
      'software engineer python automation scripts data structures algorithms unit testing pytest linux bash docker deployment clean code',
      'junior python programmer built web applications streamlit django rest framework sql database schema integration debugging problem solving',
      'backend developer python api development authentication crud operations database optimization git workflows modular software architecture',
      'bca python developer internship developed flask microservices sql queries automated file parsing pdf extraction github repositories',
    ],
  },
  {
    id: 'digital-marketing-executive',
    title: 'Digital Marketing Executive',
    department: 'Marketing & Growth',
    salaryBandIndia: '₹3.2L – ₹6.5L / yr (Entry–Mid)',
    description:
      'Plans and executes multi-channel acquisition campaigns spanning SEO, Google/Meta Ads, social media, content strategy, and Google Analytics conversion tracking.',
    coreSkills: [
      'SEO',
      'SEM & Paid Ads',
      'Social Media Marketing',
      'Google Analytics',
      'Content Strategy',
      'Email Marketing',
      'Canva & Design Tools',
      'Communication',
    ],
    bonusSkills: ['Excel', 'KPI Reporting', 'Analytical Thinking', 'Presentation Skills', 'Adaptability'],
    recommendedProjects: [
      'Complete On-Page & Technical SEO Audit with Keyword Roadmap for a Local Business',
      'Simulated Google Ads & Meta Ads Funnel Campaign with CTR/CPC/ROAS Breakdown',
      '30-Day Multi-Platform Content & Email Marketing Calendar with GA4 Tracking Plan',
    ],
    trainingDocuments: [
      'digital marketing executive seo search engine optimization keyword research google analytics ga4 google ads ppc sem social media marketing',
      'growth marketing specialist meta ads facebook instagram campaigns content strategy copywriting mailchimp email marketing lead generation',
      'digital marketing intern on page off page seo google search console canva creatives engagement rate ctr conversion optimization reporting',
      'performance marketing coordinator paid search campaign optimization hubspot crm drip campaigns monthly traffic dashboard communication',
      'social media and seo executive blog content calendar brand awareness audience segmentation digital campaigns analytics tracking',
    ],
  },
  {
    id: 'project-coordinator',
    title: 'Project Coordinator',
    department: 'Operations & Delivery',
    salaryBandIndia: '₹3.8L – ₹7.5L / yr (Entry–Mid)',
    description:
      'Coordinates timelines, project deliverables, sprint schedules, risk logs, and cross-functional stakeholder communication to ensure on-time execution.',
    coreSkills: [
      'Project Coordination',
      'Agile & Scrum',
      'Stakeholder Management',
      'Documentation',
      'Excel',
      'Communication',
      'Time Management',
      'Teamwork',
    ],
    bonusSkills: ['Jira', 'KPI Reporting', 'Leadership', 'Presentation Skills', 'Requirements Gathering', 'Attention to Detail'],
    recommendedProjects: [
      'End-to-End Software Launch Schedule, WBS & Risk Register in Excel/Trello',
      'Cross-Functional Sprint Delivery Tracker & Weekly Status Report Template',
      'College Major Project Delivery Playbook with Milestone Dependencies & MOM Logs',
    ],
    trainingDocuments: [
      'project coordinator project scheduling milestones deliverables trello asana ms project jira sprint tracking stakeholder communication status reports',
      'junior project coordinator agile scrum standups minutes of meeting documentation risk register dependency tracking deadline management',
      'operations coordinator cross functional teams vendor coordination resource allocation excel tracker kpi progress presentations leadership',
      'it delivery coordinator software rollout timelines change requests client follow ups organizational skills multitasking teamwork',
      'program coordinator project lifecycle planning budget tracking quality checklists clear reporting executive updates',
    ],
  },
  {
    id: 'hr-analyst',
    title: 'HR Analyst',
    department: 'Human Resources & People Ops',
    salaryBandIndia: '₹4.0L – ₹8.0L / yr (Entry–Mid)',
    description:
      'Applies data analytics to workforce metrics—attrition, hiring funnels, employee engagement, compensation, and HRIS reporting—to support people decisions.',
    coreSkills: [
      'HR Analytics & HRIS',
      'Excel',
      'Recruitment & Talent Ops',
      'Data Visualization',
      'KPI Reporting',
      'Power BI',
      'Communication',
      'Analytical Thinking',
    ],
    bonusSkills: ['SQL', 'Statistics', 'Python', 'Documentation', 'Attention to Detail', 'Presentation Skills'],
    recommendedProjects: [
      'Employee Attrition & Retention Root-Cause Dashboard in Power BI & Excel',
      'Recruitment Funnel Efficiency Analysis (Time-to-Hire & Offer Acceptance Rate)',
      'HRIS Workforce Diversity & Training ROI Reporting Workbook',
    ],
    trainingDocuments: [
      'hr analyst people analytics hris workforce planning attrition analysis retention metrics excel pivot tables power bi dashboards',
      'human resources operations analyst recruitment funnel time to hire ats tracking onboarding payroll audit employee engagement surveys',
      'talent analytics specialist hr kpi reporting headcount forecasting compensation benchmarking sql queries confidential data accuracy',
      'people operations executive employee relations performance management appraisal analytics presentation decks stakeholder advisory',
      'hr data analyst workforce diversity reporting turnover trends survey statistics excel reporting documentation communication',
    ],
  },
  {
    id: 'ml-engineer',
    title: 'Machine Learning Engineer',
    department: 'AI & Machine Learning',
    salaryBandIndia: '₹6.0L – ₹14.0L / yr (Entry–Mid)',
    description:
      'Builds, evaluates, and deploys production machine learning and NLP models using Python, Scikit-learn, Pandas, NumPy, TensorFlow/PyTorch, and API services.',
    coreSkills: [
      'Python',
      'Machine Learning',
      'Scikit-learn',
      'NLP',
      'Pandas',
      'NumPy',
      'Feature Engineering',
      'Statistics',
    ],
    bonusSkills: ['Deep Learning', 'TensorFlow', 'PyTorch', 'FastAPI', 'Streamlit', 'Git', 'Docker', 'SQL', 'Data Cleaning'],
    recommendedProjects: [
      'AI Resume Analyzer & Role Classifier using TF-IDF, Cosine Similarity, and Naive Bayes',
      'Customer Sentiment Analysis API deployed with Scikit-learn & FastAPI',
      'Predictive Housing / Churn Model with Cross-Validation & Confusion Matrix Dashboard',
    ],
    trainingDocuments: [
      'machine learning engineer python scikit learn pandas numpy tf idf cosine similarity nlp natural language processing classification regression model evaluation',
      'ai ml engineer deep learning tensorflow pytorch neural networks feature engineering cross validation hyperparameter tuning precision recall f1',
      'nlp engineer spacy nltk text preprocessing tokenization vectorization sentiment analysis document classification fastapi streamlit deployment',
      'junior ml developer predictive modeling supervised unsupervised learning data cleaning exploratory data analysis jupyter git docker',
      'applied machine learning graduate built resume screening classifier scikit learn python pipelines statistical modeling api serving',
    ],
  },
  {
    id: 'software-tester',
    title: 'Software Tester',
    department: 'Quality Assurance',
    salaryBandIndia: '₹3.5L – ₹7.5L / yr (Entry–Mid)',
    description:
      'Ensures software reliability and zero-defect releases through structured test planning, manual/regression execution, API testing, bug tracking, and test automation.',
    coreSkills: [
      'Manual Testing',
      'Test Cases',
      'Bug Tracking',
      'SDLC / STLC',
      'API Testing',
      'Jira',
      'Selenium',
      'Attention to Detail',
    ],
    bonusSkills: ['Pytest', 'SQL', 'Python', 'Java', 'Agile & Scrum', 'Git', 'Documentation', 'Problem Solving'],
    recommendedProjects: [
      'Comprehensive Test Plan, 50+ Test Cases & Defect Log for an E-Commerce Web App',
      'Automated Login & Checkout Regression Suite using Selenium + Pytest',
      'REST API Contract & Negative Test Collection in Postman with Assertions',
    ],
    trainingDocuments: [
      'software tester qa engineer manual testing functional regression smoke sanity testing test cases test plan defect lifecycle bug tracking jira',
      'quality assurance analyst sdlc stlc traceability matrix uat postman api testing sql database validation bug reports severity priority',
      'automation tester selenium webdriver python pytest java junit automated regression scripts git agile sprint testing attention to detail',
      'junior qa tester executed test scenarios cross browser web testing verified edge cases logged reproducible defects bugzilla jira',
      'software test engineer api validation swagger negative test cases release sign off quality assurance documentation troubleshooting',
    ],
  },
];

export const SAMPLE_RESUMES: SampleResumeItem[] = [
  {
    id: 'sample-bca-data',
    label: 'Aarav Sharma — BCA Data & Python Fresher',
    targetProfile: 'Data Analyst / ML Intern',
    summary: 'BCA final-year student with Python, SQL, Pandas, Scikit-learn, Excel, Power BI, and an NLP academic project.',
    text: `Aarav Sharma
Bengaluru, Karnataka | aarav.sharma.bca@example.com | +91 98450 22190 | github.com/aaravsharma-data

CAREER OBJECTIVE
Detail-oriented BCA final-year student seeking a Data Analyst or Junior Machine Learning role to apply Python, SQL, NLP, and interactive BI dashboarding to real business decisions.

EDUCATION
Bachelor of Computer Applications (BCA), Christ University, Bengaluru (2023 - 2026) — CGPA: 8.7 / 10
Higher Secondary (Class XII, Commerce with Informatics Practices), CBSE (2023) — 91%

TECHNICAL SKILLS
Programming: Python, SQL, HTML/CSS
Data Science & ML: Pandas, NumPy, Scikit-learn, NLP, Data Cleaning, Exploratory Data Analysis, Statistics, TF-IDF
BI & Analytics: Excel (Pivot Tables, VLOOKUP), Power BI, Data Visualization (Matplotlib, Plotly), KPI Reporting
Tools & Databases: SQLite, MySQL, Streamlit, Git, GitHub

SOFT SKILLS
Analytical Thinking, Problem Solving, Communication, Teamwork, Attention to Detail, Presentation Skills

PROJECTS
1. AI Resume Analyzer & Job Recommendation System (Major BCA Project)
- Built a web platform using Python, Scikit-learn, TF-IDF vectorization, Cosine Similarity, and SQLite to parse PDF/DOCX resumes and recommend suitable roles.
- Designed interactive Plotly charts comparing candidate skills against target job requirements.

2. Retail Sales & Customer Churn Dashboard
- Cleaned 25,000+ transaction rows using Pandas and SQL queries; built a 3-page Power BI executive dashboard tracking monthly revenue, churn rate, and regional KPIs.

INTERNSHIP EXPERIENCE
Data Analytics Intern — FinMetric Insights Pvt. Ltd. (May 2025 - July 2025)
- Automated weekly Excel MIS reporting using Python Pandas scripts, cutting manual preparation time by 45%.
- Assisted senior analysts with SQL joins, data validation, and stakeholder presentation decks.

CERTIFICATIONS
- Google Data Analytics Professional Certificate (Coursera, 2025)
- Python for Data Science and Machine Learning (NPTEL, 2024)`,
  },
  {
    id: 'sample-python-dev',
    label: 'Priya Nair — Python Backend Developer',
    targetProfile: 'Python Developer',
    summary: 'Computer science graduate experienced in Python, Django, Flask, FastAPI, REST APIs, PostgreSQL, Git, and Pytest.',
    text: `Priya Nair
Pune, Maharashtra | priya.nair.dev@example.com | +91 97654 11820 | github.com/priyanair-py

SUMMARY
Backend-focused Python Developer with 1.5 years of hands-on experience designing REST APIs, relational schemas, and automated Python workflows.

EDUCATION
Bachelor of Computer Applications (BCA), Savitribai Phule Pune University (2021 - 2024) — 84%

TECHNICAL SKILLS
Languages: Python, SQL, JavaScript, HTML/CSS
Frameworks & Backend: Django, Flask, FastAPI, REST APIs, Streamlit, OOP
Databases & DevOps: PostgreSQL, SQLite, Git, GitHub, Docker, Linux
Testing: Pytest, Postman, API Testing

SOFT SKILLS
Problem Solving, Teamwork, Time Management, Communication, Adaptability

WORK EXPERIENCE
Junior Python Developer — CloudBridge Tech Solutions (July 2024 - Present)
- Developed 18+ RESTful API endpoints using Django REST Framework and PostgreSQL serving 12,000 monthly active users.
- Wrote automated Pytest unit and integration tests improving release coverage from 52% to 86%.
- Containerized background Python document-parsing workers with Docker on Ubuntu Linux.

Software Development Intern — CodeCraft Labs (Jan 2024 - June 2024)
- Built an internal Flask & SQLite inventory tracking dashboard with role-based permissions and CSV exports.

PROJECTS
- Smart Invoice Parser API: FastAPI microservice extracting structured line items from PDF invoices and persisting results into SQLite.
- Campus Placement Portal: Full-stack Django web app with student profiles, recruiter filters, and Git CI checks.

CERTIFICATIONS
- Meta Back-End Developer Certificate (2024)
- Postman API Fundamentals Student Expert (2023)`,
  },
  {
    id: 'sample-digital-marketing',
    label: 'Rohan Verma — Digital Marketing Executive',
    targetProfile: 'Digital Marketing Executive',
    summary: 'Marketing specialist with SEO, Google Ads, Meta Ads, Google Analytics 4, Content Strategy, and Email Marketing.',
    text: `Rohan Verma
New Delhi | rohan.verma.mktg@example.com | +91 98112 66403

PROFILE
Results-driven Digital Marketing Executive with 2 years of experience executing SEO audits, paid acquisition campaigns, social media growth, and GA4 performance reporting.

EDUCATION
BBA in Digital Marketing, Guru Gobind Singh Indraprastha University (2021 - 2024)

SKILLS
Digital Marketing: SEO, Keyword Research, Google Search Console, SEM, Google Ads, Meta Ads, Social Media Marketing, Content Strategy, Copywriting, Email Marketing, Mailchimp, HubSpot CRM
Analytics & Design: Google Analytics (GA4), Excel, KPI Reporting, Canva, Presentation Skills
Soft Skills: Communication, Analytical Thinking, Time Management, Leadership, Adaptability

EXPERIENCE
Digital Marketing Executive — BrightLeaf E-Commerce (June 2024 - Present)
- Increased organic blog traffic by 68% in 8 months through on-page SEO optimization and technical keyword mapping.
- Managed ₹2.5L/month Google Ads and Meta Ads budgets achieving a 3.4x ROAS and reducing CPC by 19%.
- Built weekly GA4 conversion funnel dashboards in Excel for leadership reviews.

Social Media & Content Intern — UrbanPulse Agency (Nov 2023 - May 2024)
- Designed 90+ Instagram and LinkedIn campaign creatives in Canva and ran Mailchimp email drip campaigns with a 28% average open rate.

PROJECTS
- D2C Skincare SEO & Paid Search Launch Plan: End-to-end keyword audit, landing page copywriting, and conversion tracking setup.

CERTIFICATIONS
- Google Digital Garage: Fundamentals of Digital Marketing
- Google Analytics 4 (GA4) Certification
- HubSpot Inbound Marketing Certified`,
  },
  {
    id: 'sample-qa-tester',
    label: 'Sneha Kulkarni — Software QA & Test Engineer',
    targetProfile: 'Software Tester',
    summary: 'QA engineer skilled in Manual Testing, Test Case Design, Selenium, Jira, Postman API Testing, SQL, and SDLC/STLC.',
    text: `Sneha Kulkarni
Hyderabad, Telangana | sneha.kulkarni.qa@example.com | +91 90004 78312

OBJECTIVE
Detail-oriented Software Tester with strong knowledge of SDLC, STLC, manual regression testing, Postman API validation, and Selenium automation with Python.

EDUCATION
B.Sc. in Computer Science, Osmania University (2021 - 2024) — 8.4 CGPA

TECHNICAL SKILLS
QA & Testing: Manual Testing, Functional Testing, Regression Testing, Smoke Testing, Test Cases, Test Planning, Bug Tracking, Defect Lifecycle, SDLC, STLC, UAT
Tools & Automation: Selenium WebDriver, Jira, Postman, API Testing, Pytest
Programming & DB: Python, SQL, Git, HTML/CSS

SOFT SKILLS
Attention to Detail, Problem Solving, Communication, Documentation, Teamwork, Time Management

EXPERIENCE
QA Engineer Trainee — VeritySoft Systems (Aug 2024 - Present)
- Authored 220+ structured test cases and executed functional, smoke, and regression suites across web releases.
- Logged and tracked 85+ reproducible defects in Jira with detailed steps, screenshots, and severity classification.
- Validated 30+ REST API endpoints using Postman collections and verified backend tables using SQL queries.

PROJECTS
- E-Commerce Checkout Automation Suite: Automated login, cart, coupon validation, and checkout test flows using Selenium WebDriver and Python Pytest.
- Banking Portal Manual Test Plan: Created SRS traceability matrix, boundary value test cases, and UAT sign-off report.

CERTIFICATIONS
- ISTQB Foundation Level (CTFL) Preparation & Certification (2024)
- Agile Testing & Jira Fundamentals (Udemy, 2024)`,
  },
];

export const SAMPLE_JOB_DESCRIPTIONS: SampleJobDescriptionItem[] = [
  {
    id: 'jd-data-analyst',
    title: 'Junior Data Analyst',
    company: 'Northstar Retail Analytics',
    roleCategory: 'Data Analyst',
    text: `Job Title: Junior Data Analyst
Company: Northstar Retail Analytics
Location: Bengaluru / Hybrid

About the Role:
We are looking for a Junior Data Analyst to transform sales, inventory, and customer datasets into executive dashboards and clear recommendations.

Key Responsibilities:
- Write clean SQL queries (joins, CTEs, aggregations) to extract and validate datasets from relational databases.
- Perform data cleaning, exploratory data analysis, and statistical trend analysis using Python (Pandas, NumPy).
- Build interactive KPI dashboards in Power BI or Tableau and maintain weekly Excel Pivot Table reports.
- Present clear analytical findings to business stakeholders and collaborate with product teams.

Required Skills & Qualifications:
- Bachelor's degree in BCA, B.Sc, B.Tech, or related quantitative discipline.
- Strong proficiency in SQL, Excel, Python, Pandas, and Data Visualization.
- Hands-on experience with Power BI or Tableau and KPI Reporting.
- Foundational knowledge of Statistics and ETL concepts.
- Strong Analytical Thinking, Communication, and Attention to Detail.
- Bonus: Experience with Git, SQLite/PostgreSQL, or Scikit-learn.`,
  },
  {
    id: 'jd-ml-engineer',
    title: 'Junior Machine Learning / NLP Engineer',
    company: 'Veridian AI Labs',
    roleCategory: 'Machine Learning Engineer',
    text: `Job Title: Junior Machine Learning & NLP Engineer
Company: Veridian AI Labs
Location: Remote / Bengaluru

Role Overview:
Join our applied ML team building document classification, resume parsing, and text search products.

Responsibilities:
- Preprocess unstructured text documents and build NLP pipelines using Python, Scikit-learn, NLTK/spaCy, TF-IDF, and Cosine Similarity.
- Train, validate, and tune supervised machine learning models with proper feature engineering and cross-validation.
- Expose trained models via clean FastAPI or Flask REST APIs and interactive Streamlit prototypes.
- Collaborate via Git and maintain reproducible experiments.

Requirements:
- Degree in BCA, MCA, B.Tech, or Computer Science.
- Strong Python, Pandas, NumPy, Scikit-learn, Machine Learning, and NLP skills.
- Understanding of Statistics, Feature Engineering, and Data Cleaning.
- Familiarity with SQL, Git, REST APIs, and Docker or Deep Learning (PyTorch/TensorFlow) is a plus.
- Strong Problem Solving and Teamwork skills.`,
  },
  {
    id: 'jd-python-dev',
    title: 'Python Backend Developer',
    company: 'ClearLedger Systems',
    roleCategory: 'Python Developer',
    text: `Job Title: Python Backend Developer
Company: ClearLedger Systems
Location: Pune / Hybrid

Responsibilities:
- Design and maintain scalable REST APIs using Python with Django or FastAPI.
- Model relational database schemas in PostgreSQL and SQLite using clean SQL and ORM best practices.
- Write automated Pytest test suites and document endpoints for Postman API testing.
- Deploy containerized services with Docker on Linux and collaborate via Git pull requests.

Required Skills:
- 0–2 years of experience with Python, OOP, REST APIs, SQL, and Git.
- Hands-on project experience with Django, Flask, or FastAPI.
- Familiarity with PostgreSQL/SQLite, Pytest, and Linux basics.
- Strong Problem Solving, Communication, and Time Management.`,
  },
  {
    id: 'jd-business-analyst',
    title: 'Associate Business Analyst',
    company: 'Meridian Consulting Group',
    roleCategory: 'Business Analyst',
    text: `Job Title: Associate Business Analyst
Company: Meridian Consulting Group
Location: Mumbai / Hybrid

Responsibilities:
- Elicit business requirements from clients and author clear BRD, FRD, and Agile user stories.
- Map current and future-state workflows using process modeling diagrams and gap analysis.
- Analyze operational KPIs using Excel, SQL, and Power BI dashboards to identify revenue opportunities.
- Coordinate UAT cycles in Jira and support stakeholder sign-off presentations.

Required Skills:
- Strong Requirements Gathering, Process Modeling, Agile & Scrum, and Documentation skills.
- Proficiency in Excel, SQL, KPI Reporting, and Power BI or Tableau.
- Excellent Stakeholder Management, Communication, Analytical Thinking, and Presentation Skills.`,
  },
];
