import {
  ArrowRight,
  Building2,
  FileText,
  Trash2,
  Upload,
} from 'lucide-react';
import { useState } from 'react';
import type {
  HistoryRecord,
  MatchHistoryRecord,
  NavPage,
  ResumeAnalysisResult,
  SampleResumeItem,
} from '../../shared/types.ts';

interface HomePageProps {
  stats: {
    totalAnalyses: number;
    totalMatches: number;
    avgCompleteness: number;
    avgMatchScore: number;
  };
  totalSkillsInTaxonomy: number;
  totalRoles: number;
  history: HistoryRecord[];
  matchHistory: MatchHistoryRecord[];
  sampleResumes: SampleResumeItem[];
  activeAnalysis: ResumeAnalysisResult | null;
  onNavigate: (page: NavPage) => void;
  onRunSampleResume: (sample: SampleResumeItem) => Promise<void>;
  onLoadHistory: (id: number) => Promise<void>;
  onDeleteHistory: (id: number) => Promise<void>;
  isLoadingAction: boolean;
}

const HERO_IMAGE_SRC = '/src/assets/images/hero_recruitment_analytics_1796571571621.jpg';

export function HomePage({
  stats,
  totalSkillsInTaxonomy,
  totalRoles,
  history,
  matchHistory,
  sampleResumes,
  activeAnalysis,
  onNavigate,
  onRunSampleResume,
  onLoadHistory,
  onDeleteHistory,
  isLoadingAction,
}: HomePageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="space-y-10">
      {/* Executive Split Hero (2-column balanced stretch) */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
          <div className="space-y-4">
            <p className="text-xs font-medium text-[#1E3A8A] tracking-wide">
              NLP &amp; Machine Learning Career Intelligence
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-[#0B192C] leading-[1.15] tracking-tight max-w-xl"
              style={{ textWrap: 'balance' }}
            >
              Explainable resume analysis and career role matching
            </h2>
            <p className="text-[15px] leading-relaxed text-slate-600 max-w-xl">
              Upload any PDF or DOCX resume to extract structured skills and qualifications,
              compare compatibility against job descriptions using TF-IDF vectorization and cosine
              similarity, uncover exact skill gaps, and rank best-fit roles with Naive Bayes
              classification.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('upload')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#0B192C] hover:bg-[#173054] text-white text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              <span>Upload Resume</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate(activeAnalysis ? 'analysis' : 'about')}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-[#0B192C] border border-slate-300 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{activeAnalysis ? 'View Active Report' : 'BCA Project Guide'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-[#0B192C]">
          {!imgFailed ? (
            <img
              src={HERO_IMAGE_SRC}
              alt="Modern executive recruitment and talent analytics workspace in dark navy and white"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
          ) : (
            <div className="w-full h-full min-h-[240px] bg-gradient-to-br from-[#0B192C] via-[#13294B] to-[#1E3A8A] flex flex-col items-center justify-center p-8 text-white">
              <Building2 className="w-10 h-10 text-slate-300 mb-3" />
              <p className="font-display font-semibold text-base">ResumeLens Talent Workspace</p>
              <p className="text-xs text-slate-300 mt-1">TF-IDF · Cosine Similarity · Naive Bayes</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/75 via-[#0B192C]/15 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-5 right-5 text-white">
            <p className="text-xs text-slate-200 font-medium">
              Privacy-first in-memory parsing · SQLite local history · Zero paid APIs
            </p>
          </div>
        </div>
      </section>

      {/* 4-Column Full-Width KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4" aria-label="Platform summary metrics">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Resumes Analyzed</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-[#0B192C] tabular-nums">
            {stats.totalAnalyses}
          </p>
          <p className="mt-1 text-xs text-slate-500">Saved in SQLite history</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Job Matches Computed</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-[#0B192C] tabular-nums">
            {stats.totalMatches}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {stats.totalMatches > 0 ? `Avg match ${stats.avgMatchScore}%` : 'TF-IDF + Cosine engine'}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">NLP Skill Taxonomy</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-[#0B192C] tabular-nums">
            {totalSkillsInTaxonomy}
          </p>
          <p className="mt-1 text-xs text-slate-500">Across 8 skill domains</p>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Target Job Roles</p>
          <p className="mt-2 font-mono text-2xl font-semibold text-[#0B192C] tabular-nums">
            {totalRoles}
          </p>
          <p className="mt-1 text-xs text-slate-500">Naive Bayes + Centroid ML</p>
        </div>
      </section>

      {/* Instant Demo: Test with Sample Resumes */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <h3 className="font-display text-lg font-semibold text-[#0B192C]">
              Quick Start with Sample Resumes
            </h3>
            <p className="text-sm text-slate-600 mt-1">
              Test the complete NLP extraction, skill gap, and ML role recommendation pipeline in one click.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('upload')}
            className="text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap shrink-0 self-start sm:self-auto cursor-pointer"
          >
            Or upload your own PDF / DOCX
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {sampleResumes.map((sample) => (
            <div
              key={sample.id}
              className="border border-slate-200 rounded-lg p-4 flex flex-col justify-between gap-4 hover:border-slate-300 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <h4 className="font-display text-sm font-semibold text-[#0B192C]">
                    {sample.label}
                  </h4>
                  <span className="text-xs text-slate-500 whitespace-nowrap shrink-0">
                    {sample.targetProfile}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{sample.summary}</p>
              </div>

              <div className="flex items-center justify-end">
                <button
                  type="button"
                  disabled={isLoadingAction}
                  onClick={() => onRunSampleResume(sample)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0B192C] hover:bg-[#173054] disabled:opacity-50 text-white text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{isLoadingAction ? 'Analyzing...' : 'Run Analysis'}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SQLite Analysis History & Recent Matches */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6">
        <div className="xl:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                Recent Resume Analyses (SQLite)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Stored with masked contact info; raw files are never written to disk.
              </p>
            </div>
            <span className="text-xs font-mono text-slate-500 tabular-nums whitespace-nowrap">
              {history.length} records
            </span>
          </div>

          {history.length === 0 ? (
            <div className="p-10 text-center space-y-3">
              <p className="text-sm font-medium text-slate-700">No resume analyses saved yet</p>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Upload a PDF or DOCX resume—or run one of the sample profiles above—to populate your
                SQLite analysis history.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('upload')}
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 bg-[#0B192C] text-white text-xs font-medium rounded-lg hover:bg-[#173054] cursor-pointer"
              >
                Analyze First Resume
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                    <th className="py-3 px-5">Candidate / Source</th>
                    <th className="py-3 px-4">Top Recommended Role</th>
                    <th className="py-3 px-4 text-right">Skills</th>
                    <th className="py-3 px-4 text-right">Score</th>
                    <th className="py-3 px-5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {history.slice(0, 8).map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3 px-5">
                        <p className="font-medium text-[#0B192C]">{row.candidateLabel}</p>
                        <p className="text-xs text-slate-500">
                          {row.sourceFileName} · {row.fileType.toUpperCase()}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <p className="text-slate-800">{row.topRole}</p>
                        <p className="text-xs font-mono text-slate-500 tabular-nums">
                          {row.topRoleScore}% role fit
                        </p>
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-slate-700 tabular-nums">
                        {row.technicalSkillCount}T / {row.softSkillCount}S
                      </td>
                      <td className="py-3 px-4 text-right font-mono text-sm font-semibold text-[#0B192C] tabular-nums">
                        {row.completenessScore}%
                      </td>
                      <td className="py-3 px-5 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onLoadHistory(row.id)}
                            className="px-2.5 py-1 text-xs font-medium text-[#1E3A8A] hover:bg-[#1E3A8A]/10 rounded transition-colors cursor-pointer"
                          >
                            Open
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteHistory(row.id)}
                            aria-label={`Delete analysis for ${row.candidateLabel}`}
                            className="p-1.5 text-slate-400 hover:text-red-600 rounded transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Recent JD Matches Panel */}
        <div className="xl:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
            <h3 className="font-display text-base font-semibold text-[#0B192C]">
              Recent JD Matches
            </h3>
            <button
              type="button"
              onClick={() => onNavigate('matching')}
              className="text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer"
            >
              New match
            </button>
          </div>

          {matchHistory.length === 0 ? (
            <div className="p-8 text-center flex-1 flex flex-col items-center justify-center space-y-2">
              <p className="text-sm font-medium text-slate-700">No job matches yet</p>
              <p className="text-xs text-slate-500">
                Compare an analyzed resume against any job description to record match scores here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {matchHistory.slice(0, 6).map((m) => (
                <div key={m.id} className="px-6 py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#0B192C] truncate">{m.jobTitle}</p>
                    <p className="text-xs text-slate-500 truncate">
                      {m.companyName} · {m.matchedCount} matched / {m.missingCount} missing
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-mono text-sm font-semibold text-[#0B192C] tabular-nums">
                      {m.overallMatchScore}%
                    </p>
                    <p
                      className={`text-[11px] font-medium ${
                        m.overallMatchScore >= 75
                          ? 'text-emerald-700'
                          : m.overallMatchScore >= 55
                            ? 'text-amber-700'
                            : 'text-red-700'
                      }`}
                    >
                      {m.verdict}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
