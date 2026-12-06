import type {
  HistoryRecord,
  JobMatchResult,
  MatchHistoryRecord,
  ResumeAnalysisResult,
  SampleJobDescriptionItem,
  SampleResumeItem,
  TestCaseResult,
} from '../../shared/types.ts';

export interface RoleDatasetSummary {
  id: string;
  title: string;
  department: string;
  salaryBandIndia: string;
  description: string;
  coreSkills: string[];
  bonusSkills: string[];
  recommendedProjects: string[];
  trainingDocCount: number;
}

export interface DatasetsResponse {
  totalSkillsInTaxonomy: number;
  totalRoles: number;
  totalTrainingDocs: number;
  roles: RoleDatasetSummary[];
  sampleResumes: SampleResumeItem[];
  sampleJobDescriptions: SampleJobDescriptionItem[];
}

export interface HistoryResponse {
  stats: {
    totalAnalyses: number;
    totalMatches: number;
    avgCompleteness: number;
    avgMatchScore: number;
  };
  analyses: HistoryRecord[];
  matches: MatchHistoryRecord[];
}

export interface TestSuiteResponse {
  executedAt: string;
  total: number;
  passed: number;
  failed: number;
  results: TestCaseResult[];
}

async function handleJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      typeof (data as { error?: unknown }).error === 'string'
        ? (data as { error: string }).error
        : `Request failed with status ${res.status}`;
    throw new Error(message);
  }
  return data as T;
}

export async function uploadResumeFile(file: File): Promise<ResumeAnalysisResult> {
  const formData = new FormData();
  formData.append('resume', file);
  const res = await fetch('/api/resumes/upload', {
    method: 'POST',
    body: formData,
  });
  return handleJson<ResumeAnalysisResult>(res);
}

export async function analyzeResumeTextApi(
  text: string,
  sourceFileName: string
): Promise<ResumeAnalysisResult> {
  const res = await fetch('/api/resumes/analyze-text', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, sourceFileName }),
  });
  return handleJson<ResumeAnalysisResult>(res);
}

export async function extractJobDescriptionFile(
  file: File
): Promise<{ text: string; fileName: string }> {
  const formData = new FormData();
  formData.append('jdFile', file);
  const res = await fetch('/api/jd/extract', {
    method: 'POST',
    body: formData,
  });
  return handleJson<{ text: string; fileName: string }>(res);
}

export async function matchResumeApi(payload: {
  resumeText: string;
  jdText: string;
  jobTitle?: string;
  companyName?: string;
  analysisId?: number | null;
}): Promise<JobMatchResult> {
  const res = await fetch('/api/match', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return handleJson<JobMatchResult>(res);
}

export async function fetchHistoryApi(): Promise<HistoryResponse> {
  const res = await fetch('/api/history');
  return handleJson<HistoryResponse>(res);
}

export async function fetchAnalysisByIdApi(id: number): Promise<ResumeAnalysisResult> {
  const res = await fetch(`/api/history/${id}`);
  return handleJson<ResumeAnalysisResult>(res);
}

export async function deleteAnalysisByIdApi(id: number): Promise<{ deleted: boolean }> {
  const res = await fetch(`/api/history/${id}`, { method: 'DELETE' });
  return handleJson<{ deleted: boolean }>(res);
}

export async function fetchDatasetsApi(): Promise<DatasetsResponse> {
  const res = await fetch('/api/datasets');
  return handleJson<DatasetsResponse>(res);
}

export async function runLiveTestsApi(): Promise<TestSuiteResponse> {
  const res = await fetch('/api/tests/run');
  return handleJson<TestSuiteResponse>(res);
}
