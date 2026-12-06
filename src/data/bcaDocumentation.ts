export interface PublicDatasetReference {
  name: string;
  source: 'Kaggle' | 'Hugging Face';
  format: string;
  columns: string;
  license: string;
  usage: string;
}

export interface VivaQuestion {
  question: string;
  answer: string;
  topic: string;
}

export interface SlideOutline {
  slideNumber: number;
  title: string;
  keyPoints: string[];
}

export const PUBLIC_DATASETS: PublicDatasetReference[] = [
  {
    name: 'UpdatedResumeDataSet (Gaurav Dutta)',
    source: 'Kaggle',
    format: 'CSV (~962 rows)',
    columns: 'Category, Resume',
    license: 'CC0 / Public Domain (Verify on Kaggle dataset page before redistribution)',
    usage: 'Train and benchmark multi-class job category classifiers (TF-IDF + Naive Bayes / Logistic Regression).',
  },
  {
    name: 'Resume Dataset (Snehaan Bhawal)',
    source: 'Kaggle',
    format: 'CSV + PDFs (~2,484 resumes across 24 categories)',
    columns: 'ID, Resume_str, Resume_html, Category',
    license: 'CC0: Public Domain',
    usage: 'Evaluate end-to-end PDF extraction and multi-role classification on real unseen resumes.',
  },
  {
    name: 'Resume-Job Description Fit (cnamuangtoun)',
    source: 'Hugging Face',
    format: 'Parquet / CSV (~6,241 pairs)',
    columns: 'resume_text, job_description_text, label (Good Fit / Potential Fit / No Fit)',
    license: 'Apache-2.0 / Check dataset card',
    usage: 'Validate TF-IDF Cosine Similarity thresholds and skill-gap match scores against labeled pairs.',
  },
  {
    name: 'Job Descriptions & Skills Dataset (O*NET / Kaggle)',
    source: 'Kaggle',
    format: 'CSV',
    columns: 'Job Title, Role, Skills, Responsibilities, Qualifications',
    license: 'CC BY 4.0 (O*NET derived)',
    usage: 'Expand core vs. bonus skill dictionaries and role benchmarks across IT, Analytics, Marketing, and HR.',
  },
];

export const WINDOWS_SETUP_STEPS = [
  {
    step: '01',
    title: 'Install Python 3.11+ on Windows',
    detail:
      'Download Python from python.org. On the first installer screen, check the box "Add python.exe to PATH" before clicking Install Now.',
    command: 'python --version',
  },
  {
    step: '02',
    title: 'Install VS Code & Python Extension',
    detail:
      'Install Visual Studio Code from code.visualstudio.com, open your project folder, and install Microsoft\'s official Python extension.',
    command: 'mkdir ai-resume-analyzer && cd ai-resume-analyzer',
  },
  {
    step: '03',
    title: 'Create & Activate a Virtual Environment',
    detail:
      'Keep project libraries isolated from your main Windows installation using venv inside the VS Code Terminal (PowerShell).',
    command: 'python -m venv venv\n.\\venv\\Scripts\\Activate.ps1',
  },
  {
    step: '04',
    title: 'Install Free ML, NLP & Streamlit Packages',
    detail:
      'Install Streamlit, Scikit-learn, Pandas, NumPy, PyMuPDF (fitz), python-docx, NLTK, and Plotly using pip.',
    command:
      'pip install streamlit scikit-learn pandas numpy pymupdf python-docx nltk plotly',
  },
  {
    step: '05',
    title: 'Launch the Local Streamlit App',
    detail:
      'Run the main Streamlit entry script to launch the dashboard at http://localhost:8501 in your browser.',
    command: 'streamlit run app.py',
  },
];

export const PYTHON_PROJECT_STRUCTURE = [
  { file: 'app.py', purpose: 'Main Streamlit multipage entry point, navigation sidebar, and navy/white custom styling.' },
  { file: 'modules/parser.py', purpose: 'Extracts raw text from uploaded PDF (PyMuPDF/fitz) and DOCX (python-docx) files in memory.' },
  { file: 'modules/nlp_extractor.py', purpose: 'Regex & NLP extraction of contact info, education, experience, projects, certifications, and categorized skills.' },
  { file: 'modules/ml_matcher.py', purpose: 'Scikit-learn TfidfVectorizer + cosine_similarity for resume-to-JD matching and explainable term weights.' },
  { file: 'modules/recommender.py', purpose: 'MultinomialNB + TF-IDF role centroid model ranking the 8 target roles with matched and missing core skills.' },
  { file: 'modules/database.py', purpose: 'SQLite3 helper with parameterized queries storing privacy-masked analysis history, matches, and recommendations.' },
  { file: 'modules/charts.py', purpose: 'Interactive Plotly bar, radar, and gauge visualizations for skill distribution and gap comparisons.' },
  { file: 'data/roles_corpus.csv', purpose: 'Curated job role profiles and Kaggle/HuggingFace training dataset integration.' },
  { file: 'requirements.txt', purpose: 'Pinned free Python package dependencies for reproducible Windows installation.' },
];

export const PPT_SLIDES: SlideOutline[] = [
  {
    slideNumber: 1,
    title: 'Title Slide',
    keyPoints: [
      'AI Resume Analyzer & Job Recommendation System',
      'BCA Major Project — Student Name, Roll No., Guide Name, College Name & Academic Year',
    ],
  },
  {
    slideNumber: 2,
    title: 'Introduction & Motivation',
    keyPoints: [
      'Recruiters receive hundreds of resumes per opening; manual screening is slow and inconsistent.',
      'Fresh graduates struggle to understand why their resumes are rejected or which skills to learn next.',
    ],
  },
  {
    slideNumber: 3,
    title: 'Problem Statement & Objectives',
    keyPoints: [
      'Automate PDF/DOCX resume parsing and structured skill extraction using NLP.',
      'Compute transparent resume-to-JD match scores and identify concrete skill gaps.',
      'Recommend suitable job roles using genuine ML algorithms without paid APIs.',
    ],
  },
  {
    slideNumber: 4,
    title: 'Existing System vs. Proposed System',
    keyPoints: [
      'Existing: Black-box ATS keyword counting, no learning feedback, expensive enterprise licenses.',
      'Proposed: Explainable TF-IDF + Cosine Similarity + Naive Bayes with interactive skill-gap visuals and SQLite history.',
    ],
  },
  {
    slideNumber: 5,
    title: 'System Architecture',
    keyPoints: [
      '4-layer pipeline: Presentation Dashboard → Document Parser (In-Memory) → NLP & ML Engine → SQLite Persistence.',
      'Privacy by design: raw uploaded files are processed in RAM and never stored permanently.',
    ],
  },
  {
    slideNumber: 6,
    title: 'NLP & Feature Extraction Pipeline',
    keyPoints: [
      'Text normalization, section header detection, regex entity parsing (email, phone, education, projects).',
      'Boundary-safe multi-word skill extraction mapped across 8 technical and soft skill categories.',
    ],
  },
  {
    slideNumber: 7,
    title: 'Machine Learning Algorithms Explained',
    keyPoints: [
      'TF-IDF Vectorization converts unstructured text into weighted numerical vectors prioritizing rare domain terms.',
      'Cosine Similarity measures the angle between Resume and Job Description vectors (0 to 1).',
      'Multinomial Naive Bayes computes Laplace-smoothed class probabilities across 8 target career roles.',
    ],
  },
  {
    slideNumber: 8,
    title: 'Dataset & Training Corpus',
    keyPoints: [
      'Built-in structured benchmark corpus of 8 roles (40 training profiles) + 70+ taxonomy skills.',
      'Compatible with public Kaggle Resume Datasets and Hugging Face Resume-JD Fit datasets.',
    ],
  },
  {
    slideNumber: 9,
    title: 'Database Design (SQLite ER Schema)',
    keyPoints: [
      'Three normalized tables: analyses, job_matches, and recommendations linked by foreign keys.',
      'Parameterized queries prevent SQL injection; candidate email and phone are masked before storage.',
    ],
  },
  {
    slideNumber: 10,
    title: 'Live Demo & Dashboard Screenshots',
    keyPoints: [
      'Walkthrough of Upload Resume, Resume Analysis, Job Matching, Skill Gap Radar Chart, and Job Recommendations.',
    ],
  },
  {
    slideNumber: 11,
    title: 'Testing & Verification Results',
    keyPoints: [
      'Unit & integration tests covering invalid file rejection, empty files, sparse resumes, high vs. low JD matching, and 4/4 persona role classification.',
    ],
  },
  {
    slideNumber: 12,
    title: 'Limitations, Future Scope & Conclusion',
    keyPoints: [
      'Limitations: Scanned image-only PDFs require OCR; keyword taxonomy needs periodic domain updates.',
      'Future Scope: OCR support (Tesseract), semantic sentence embeddings, and live job portal integration.',
    ],
  },
];

export const VIVA_QUESTIONS: VivaQuestion[] = [
  {
    topic: 'Machine Learning',
    question: 'Why did you use TF-IDF instead of simple word counts (Bag of Words)?',
    answer:
      'Simple word count gives high importance to common words like "experience", "team", or "work" that appear in almost every resume. TF-IDF (Term Frequency–Inverse Document Frequency) down-weights words that appear in many documents and boosts rare, meaningful technical skills like "scikit-learn", "selenium", or "power bi".',
  },
  {
    topic: 'Machine Learning',
    question: 'What is Cosine Similarity and why is it better than Euclidean distance for text?',
    answer:
      'Cosine Similarity measures the cosine of the angle between two TF-IDF vectors, producing a value from 0 (no overlap) to 1 (identical direction). Unlike Euclidean distance, it is independent of document length—so a concise 1-page resume and a detailed 2-page job description can still achieve a fair, high similarity score.',
  },
  {
    topic: 'Machine Learning',
    question: 'Does your project use Deep Learning or ChatGPT? Be honest.',
    answer:
      'No—and that is intentional. It uses genuine classical Machine Learning and NLP techniques: TF-IDF vectorization, Cosine Similarity, Laplace-smoothed Multinomial Naive Bayes classification, and rule/taxonomy-based NLP extraction. It runs 100% locally with zero paid API keys, fast execution, and full explainability.',
  },
  {
    topic: 'NLP & Parsing',
    question: 'How do you handle invalid files, empty files, or scanned image PDFs?',
    answer:
      'Before running NLP, the parser verifies the file extension (.pdf or .docx), enforces a 5 MB limit, and inspects binary magic bytes (%PDF- for PDFs, PK zip headers for DOCX). If extracted text has fewer than 30 characters—such as a blank file or scanned photo PDF—it returns a clear, beginner-friendly error message instead of crashing.',
  },
  {
    topic: 'Database & Privacy',
    question: 'Why did you choose SQLite, and how do you protect candidate privacy?',
    answer:
      'SQLite is lightweight, serverless, zero-configuration, and ideal for academic and desktop-scale web applications. To protect personal data, uploaded resumes are parsed strictly in memory (RAM) and never written to disk, candidate emails and phone numbers are masked before database storage, and all SQL queries use parameterized statements.',
  },
  {
    topic: 'Classification',
    question: 'What is Laplace smoothing in your Multinomial Naive Bayes role recommender?',
    answer:
      'If a candidate resume contains a technical term that never appeared in a particular job role\'s training documents, multiplying by a 0 probability would wipe out the entire score. Adding +1 to every token count (Laplace / add-one smoothing) prevents zero-probability collapse and keeps probabilities smooth across unseen resumes.',
  },
  {
    topic: 'System Design',
    question: 'How does the system work on newly uploaded resumes that were never in the training dataset?',
    answer:
      'The NLP parser extracts skills and sections directly from any unseen resume text, while the TF-IDF vectorizer computes weights dynamically over the combined vocabulary and the Laplace-smoothed Naive Bayes classifier evaluates token likelihoods cleanly even when new words appear.',
  },
];

export function buildDownloadableDocumentationMarkdown(): string {
  return `# AI Resume Analyzer & Job Recommendation System — BCA Major Project Documentation

## 1. Project Synopsis & Abstract
Recruiters face high application volumes while students and early-career candidates rarely receive actionable feedback on why their resumes fail to match job openings. **ResumeLens AI** is an automated, explainable web platform that parses PDF and DOCX resumes, extracts structured entities and categorized skills using Natural Language Processing (NLP), computes resume-to-job compatibility via TF-IDF Vectorization and Cosine Similarity, identifies concrete skill gaps, and recommends suitable career roles using a hybrid Multinomial Naive Bayes and skill-coverage engine. All analysis history is persisted in a privacy-conscious SQLite database without storing raw resume files on disk.

## 2. Problem Statement
Manual resume screening is time-consuming and subjective, while commercial Applicant Tracking Systems (ATS) operate as opaque black boxes that neither explain rejection reasons nor guide candidates on missing competencies. There is a need for a free, beginner-friendly, transparent ML/NLP platform that solves both recruiter screening and student career readiness.

## 3. Project Objectives
1. Support reliable in-memory text extraction from PDF and DOCX resumes with strict validation for invalid or empty files.
2. Automatically extract candidate contact info, education, work experience, projects, certifications, and categorized technical/soft skills.
3. Match resumes against pasted or uploaded Job Descriptions using genuine TF-IDF + Cosine Similarity and weighted skill coverage.
4. Highlight missing skills visually and provide actionable learning & resume improvement guidance.
5. Recommend top-fitting job roles across 8 real-world tracks (Data Analyst, Business Analyst, Python Developer, Digital Marketing Executive, Project Coordinator, HR Analyst, Machine Learning Engineer, Software Tester).
6. Maintain a structured SQLite history log with PII masking and zero raw-file retention.

## 4. Proposed System Architecture & Data Flow
- **Layer 1 — Presentation Dashboard**: 7-page executive UI (Home, Upload Resume, Resume Analysis, Job Matching, Skill Gap Analysis, Job Recommendations, About Project).
- **Layer 2 — Document Extraction Layer**: In-memory PDF and DOCX parsing with magic-byte validation and text normalization.
- **Layer 3 — NLP & Machine Learning Engine**:
  - Regex + heading heuristic entity parser.
  - Boundary-safe multi-word skill taxonomy extractor (70+ normalized skills across 8 domains).
  - Sublinear TF-IDF Vectorizer + L2-normalized Cosine Similarity matcher.
  - Laplace-smoothed Multinomial Naive Bayes + Role Centroid recommender.
- **Layer 4 — SQLite Persistence Layer**: Three normalized tables (\`analyses\`, \`recommendations\`, \`job_matches\`) using parameterized queries.

## 5. Mathematical Formulations (For Technical Research Paper)
- **Sublinear Term Frequency**: $TF(t, d) = 1 + \\ln(f_{t,d})$ if $f_{t,d} > 0$, else $0$
- **Smoothed Inverse Document Frequency**: $IDF(t) = \\ln\\left(\\frac{N + 1}{df_t + 1}\\right) + 1$
- **TF-IDF Weight**: $w_{t,d} = TF(t, d) \\times IDF(t)$
- **Cosine Similarity**: $\\cos(\\theta) = \\frac{\\vec{R} \\cdot \\vec{J}}{\\|\\vec{R}\\| \\cdot \\|\\vec{J}\\|}$
- **Multinomial Naive Bayes (Laplace $\\alpha = 1$)**: $P(t \\mid c) = \\frac{\\text{count}(t, c) + 1}{\\sum_{t' \\in V} \\text{count}(t', c) + |V|}$

## 6. Datasets Referenced
${PUBLIC_DATASETS.map(
  (d) => `- **${d.name}** (${d.source}) — Format: ${d.format} | Columns: \`${d.columns}\` | License: ${d.license}`
).join('\n')}

## 7. 12-Slide Presentation Structure
${PPT_SLIDES.map(
  (s) => `### Slide ${s.slideNumber}: ${s.title}\n${s.keyPoints.map((p) => `- ${p}`).join('\n')}`
).join('\n\n')}

## 8. Viva Preparation Q&A
${VIVA_QUESTIONS.map(
  (q, idx) => `**Q${idx + 1}. (${q.topic}) ${q.question}**\nA: ${q.answer}`
).join('\n\n')}

## 9. Limitations & Future Scope
- **Limitations**: Scanned image-only PDFs cannot be read without OCR; rule-based entity heuristics may vary on highly unconventional multi-column resume layouts.
- **Future Scope**: Integrate Tesseract OCR for scanned PDFs, expand training corpora with multi-language support, add sentence-transformer semantic embeddings, and integrate live job-board feeds.
`;
}
