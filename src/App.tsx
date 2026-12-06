import { useCallback, useEffect, useState } from 'react';
import type {
  JobMatchResult,
  NavPage,
  ResumeAnalysisResult,
  SampleResumeItem,
} from '../shared/types.ts';
import { Layout } from './components/Layout.tsx';
import {
  analyzeResumeTextApi,
  deleteAnalysisByIdApi,
  fetchAnalysisByIdApi,
  fetchDatasetsApi,
  fetchHistoryApi,
  matchResumeApi,
  uploadResumeFile,
  type DatasetsResponse,
  type HistoryResponse,
} from './lib/api.ts';
import { AboutProjectPage } from './pages/AboutProjectPage.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { JobMatchingPage } from './pages/JobMatchingPage.tsx';
import { JobRecommendationsPage } from './pages/JobRecommendationsPage.tsx';
import { ResumeAnalysisPage } from './pages/ResumeAnalysisPage.tsx';
import { SkillGapPage } from './pages/SkillGapPage.tsx';
import { UploadResumePage } from './pages/UploadResumePage.tsx';

export default function App() {
  const [currentPage, setCurrentPage] = useState<NavPage>('home');
  const [datasets, setDatasets] = useState<DatasetsResponse | null>(null);
  const [historyData, setHistoryData] = useState<HistoryResponse>({
    stats: {
      totalAnalyses: 0,
      totalMatches: 0,
      avgCompleteness: 0,
      avgMatchScore: 0,
    },
    analyses: [],
    matches: [],
  });

  const [activeAnalysis, setActiveAnalysis] = useState<ResumeAnalysisResult | null>(null);
  const [lastMatch, setLastMatch] = useState<JobMatchResult | null>(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);

  const [isMatching, setIsMatching] = useState(false);
  const [matchError, setMatchError] = useState<string | null>(null);

  const refreshHistory = useCallback(async () => {
    try {
      const h = await fetchHistoryApi();
      setHistoryData(h);
    } catch {
      // Non-fatal on initial boot
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    Promise.all([fetchDatasetsApi(), fetchHistoryApi()])
      .then(([ds, hist]) => {
        if (!mounted) return;
        setDatasets(ds);
        setHistoryData(hist);
      })
      .catch(() => {
        // Handled cleanly via empty states
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleUploadFile = async (file: File) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const result = await uploadResumeFile(file);
      setActiveAnalysis(result);
      setLastMatch(null);
      await refreshHistory();
    } catch (err) {
      setAnalysisError(err instanceof Error ? err.message : 'Failed to parse uploaded resume.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAnalyzeText = async (text: string, label: string) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const result = await analyzeResumeTextApi(text, label);
      setActiveAnalysis(result);
      setLastMatch(null);
      await refreshHistory();
      if (currentPage === 'home') {
        setCurrentPage('analysis');
      }
    } catch (err) {
      setAnalysisError(err instanceof Error ? err.message : 'Failed to analyze resume text.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleRunSampleResume = async (sample: SampleResumeItem) => {
    await handleAnalyzeText(sample.text, `${sample.id}.txt`);
  };

  const handleLoadHistory = async (id: number) => {
    setIsAnalyzing(true);
    setAnalysisError(null);
    try {
      const record = await fetchAnalysisByIdApi(id);
      setActiveAnalysis(record);
      setLastMatch(null);
      setCurrentPage('analysis');
    } catch (err) {
      setAnalysisError(err instanceof Error ? err.message : 'Could not load saved analysis.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDeleteHistory = async (id: number) => {
    try {
      await deleteAnalysisByIdApi(id);
      if (activeAnalysis?.id === id) {
        setActiveAnalysis(null);
        setLastMatch(null);
      }
      await refreshHistory();
    } catch {
      // Ignore transient delete errors
    }
  };

  const handleRunMatch = async (payload: {
    jdText: string;
    jobTitle: string;
    companyName: string;
  }) => {
    if (!activeAnalysis) return;
    setIsMatching(true);
    setMatchError(null);
    try {
      const result = await matchResumeApi({
        resumeText: activeAnalysis.fullText,
        jdText: payload.jdText,
        jobTitle: payload.jobTitle,
        companyName: payload.companyName,
        analysisId: activeAnalysis.id > 0 ? activeAnalysis.id : null,
      });
      setLastMatch(result);
      await refreshHistory();
    } catch (err) {
      setMatchError(err instanceof Error ? err.message : 'Failed to match job description.');
    } finally {
      setIsMatching(false);
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={setCurrentPage}
      activeAnalysis={activeAnalysis}
    >
      {currentPage === 'home' && (
        <HomePage
          stats={historyData.stats}
          totalSkillsInTaxonomy={datasets?.totalSkillsInTaxonomy ?? 73}
          totalRoles={datasets?.totalRoles ?? 8}
          history={historyData.analyses}
          matchHistory={historyData.matches}
          sampleResumes={datasets?.sampleResumes ?? []}
          activeAnalysis={activeAnalysis}
          onNavigate={setCurrentPage}
          onRunSampleResume={handleRunSampleResume}
          onLoadHistory={handleLoadHistory}
          onDeleteHistory={handleDeleteHistory}
          isLoadingAction={isAnalyzing}
        />
      )}

      {currentPage === 'upload' && (
        <UploadResumePage
          sampleResumes={datasets?.sampleResumes ?? []}
          activeAnalysis={activeAnalysis}
          onUploadFile={handleUploadFile}
          onAnalyzeText={handleAnalyzeText}
          onNavigate={setCurrentPage}
          isLoading={isAnalyzing}
          error={analysisError}
          onClearError={() => setAnalysisError(null)}
        />
      )}

      {currentPage === 'analysis' && (
        <ResumeAnalysisPage analysis={activeAnalysis} onNavigate={setCurrentPage} />
      )}

      {currentPage === 'matching' && (
        <JobMatchingPage
          activeAnalysis={activeAnalysis}
          lastMatch={lastMatch}
          sampleJobDescriptions={datasets?.sampleJobDescriptions ?? []}
          onRunMatch={handleRunMatch}
          onNavigate={setCurrentPage}
          isLoading={isMatching}
          error={matchError}
        />
      )}

      {currentPage === 'skill-gap' && (
        <SkillGapPage
          analysis={activeAnalysis}
          lastMatch={lastMatch}
          roles={datasets?.roles ?? []}
          onNavigate={setCurrentPage}
        />
      )}

      {currentPage === 'recommendations' && (
        <JobRecommendationsPage analysis={activeAnalysis} onNavigate={setCurrentPage} />
      )}

      {currentPage === 'about' && (
        <AboutProjectPage
          totalSkillsInTaxonomy={datasets?.totalSkillsInTaxonomy ?? 73}
          totalRoles={datasets?.totalRoles ?? 8}
          totalTrainingDocs={datasets?.totalTrainingDocs ?? 40}
        />
      )}
    </Layout>
  );
}
