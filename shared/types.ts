export type NavPage =
  | 'home'
  | 'upload'
  | 'analysis'
  | 'matching'
  | 'skill-gap'
  | 'recommendations'
  | 'about';

export type SkillCategory =
  | 'Programming Languages'
  | 'Data Science & ML'
  | 'Analytics & BI Tools'
  | 'Web & Software Engineering'
  | 'Testing & QA'
  | 'Digital Marketing & Growth'
  | 'Business, HR & Management'
  | 'Soft & Professional Skills';

export interface ExtractedSkill {
  name: string;
  category: SkillCategory;
  type: 'technical' | 'soft';
  occurrences: number;
}

export interface CategorizedSkills {
  category: SkillCategory;
  type: 'technical' | 'soft';
  skills: ExtractedSkill[];
}

export interface ResumeEntities {
  candidateName: string;
  email: string | null;
  phone: string | null;
  education: string[];
  experience: string[];
  projects: string[];
  certifications: string[];
  estimatedExperienceYears: number;
  wordCount: number;
  detectedSections: string[];
}

export interface RoleRecommendation {
  roleId: string;
  roleTitle: string;
  department: string;
  fitScore: number; // 0-100 combined score
  cosineSimilarity: number; // 0-100 TF-IDF cosine %
  naiveBayesProbability: number; // 0-100 posterior %
  skillCoverage: number; // 0-100 required skill coverage %
  matchedCoreSkills: string[];
  missingCoreSkills: string[];
  matchedBonusSkills: string[];
  salaryBandIndia: string;
  explanation: string;
  recommendedProjects: string[];
}

export interface ImprovementTip {
  area: string;
  priority: 'High' | 'Medium' | 'Low';
  finding: string;
  action: string;
}

export interface ResumeAnalysisResult {
  id: number;
  createdAt: string;
  sourceFileName: string;
  fileType: 'pdf' | 'docx' | 'text';
  rawTextPreview: string;
  fullText: string;
  entities: ResumeEntities;
  skills: ExtractedSkill[];
  categorizedSkills: CategorizedSkills[];
  technicalSkillCount: number;
  softSkillCount: number;
  completenessScore: number; // 0-100 structural resume quality score
  recommendations: RoleRecommendation[];
  improvementTips: ImprovementTip[];
}

export interface TopTfidfTerm {
  term: string;
  resumeWeight: number;
  jdWeight: number;
  contribution: number;
}

export interface JobMatchResult {
  id: number;
  analysisId: number | null;
  createdAt: string;
  jobTitle: string;
  companyName: string;
  overallMatchScore: number; // 0-100
  tfidfCosineScore: number; // 0-100
  skillMatchScore: number; // 0-100
  qualificationScore: number; // 0-100
  verdict: 'Strong Match' | 'Moderate Match' | 'Developing Match' | 'Low Match';
  matchedSkills: ExtractedSkill[];
  missingSkills: ExtractedSkill[];
  extraCandidateSkills: ExtractedSkill[];
  topSharedTerms: TopTfidfTerm[];
  explanation: string[];
  categoryComparison: {
    category: SkillCategory;
    requiredCount: number;
    matchedCount: number;
    coveragePct: number;
  }[];
  learningRecommendations: {
    skill: string;
    category: SkillCategory;
    priority: 'Core Requirement' | 'Recommended';
    suggestedAction: string;
  }[];
}

export interface HistoryRecord {
  id: number;
  candidateLabel: string;
  maskedEmail: string | null;
  sourceFileName: string;
  fileType: string;
  completenessScore: number;
  technicalSkillCount: number;
  softSkillCount: number;
  topRole: string;
  topRoleScore: number;
  createdAt: string;
}

export interface MatchHistoryRecord {
  id: number;
  analysisId: number | null;
  jobTitle: string;
  companyName: string;
  overallMatchScore: number;
  tfidfCosineScore: number;
  skillMatchScore: number;
  verdict: string;
  matchedCount: number;
  missingCount: number;
  createdAt: string;
}

export interface SampleResumeItem {
  id: string;
  label: string;
  targetProfile: string;
  summary: string;
  text: string;
}

export interface SampleJobDescriptionItem {
  id: string;
  title: string;
  company: string;
  roleCategory: string;
  text: string;
}

export interface TestCaseResult {
  id: string;
  name: string;
  category: string;
  status: 'PASS' | 'FAIL';
  durationMs: number;
  details: string;
}
