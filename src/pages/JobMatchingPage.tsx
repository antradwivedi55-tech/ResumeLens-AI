import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileUp,
  GitCompare,
  XCircle,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import type {
  JobMatchResult,
  NavPage,
  ResumeAnalysisResult,
  SampleJobDescriptionItem,
} from '../../shared/types.ts';
import { extractJobDescriptionFile } from '../lib/api.ts';

interface JobMatchingPageProps {
  activeAnalysis: ResumeAnalysisResult | null;
  lastMatch: JobMatchResult | null;
  sampleJobDescriptions: SampleJobDescriptionItem[];
  onRunMatch: (payload: {
    jdText: string;
    jobTitle: string;
    companyName: string;
  }) => Promise<void>;
  onNavigate: (page: NavPage) => void;
  isLoading: boolean;
  error: string | null;
}

export function JobMatchingPage({
  activeAnalysis,
  lastMatch,
  sampleJobDescriptions,
  onRunMatch,
  onNavigate,
  isLoading,
  error,
}: JobMatchingPageProps) {
  const [jobTitle, setJobTitle] = useState(lastMatch?.jobTitle ?? '');
  const [companyName, setCompanyName] = useState(lastMatch?.companyName ?? '');
  const [jdText, setJdText] = useState('');
  const [fileUploadErr, setFileUploadErr] = useState<string | null>(null);
  const [uploadingJd, setUploadingJd] = useState(false);
  const jdFileRef = useRef<HTMLInputElement | null>(null);

  const handleLoadSampleJd = (sample: SampleJobDescriptionItem) => {
    setJobTitle(sample.title);
    setCompanyName(sample.company);
    setJdText(sample.text);
    setFileUploadErr(null);
  };

  const handleJdFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileUploadErr(null);
    setUploadingJd(true);
    try {
      const parsed = await extractJobDescriptionFile(file);
      setJdText(parsed.text);
      if (!jobTitle) setJobTitle(parsed.fileName.replace(/\.(pdf|docx)$/i, ''));
    } catch (err) {
      setFileUploadErr(err instanceof Error ? err.message : 'Failed to extract JD file.');
    } finally {
      setUploadingJd(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jdText.trim()) return;
    await onRunMatch({ jdText, jobTitle, companyName });
  };

  if (!activeAnalysis) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
        <GitCompare className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="font-display text-xl font-semibold text-[#0B192C]">
          Upload a Resume First
        </h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Job Description matching compares an analyzed candidate resume against a target JD using
          TF-IDF vectorization and cosine similarity.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('upload')}
          className="px-5 py-2.5 bg-[#0B192C] hover:bg-[#173054] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
        >
          Upload or Load Sample Resume
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0B192C] tracking-tight">
            Job Description Matching
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Comparing <span className="font-medium text-[#0B192C]">{activeAnalysis.entities.candidateName}</span>{' '}
            ({activeAnalysis.technicalSkillCount} technical skills) against a target job description.
          </p>
        </div>

        <button
          type="button"
          onClick={() => jdFileRef.current?.click()}
          disabled={uploadingJd}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white hover:bg-slate-50 border border-slate-300 text-xs font-medium text-[#0B192C] rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
        >
          <FileUp className="w-3.5 h-3.5" />
          <span>{uploadingJd ? 'Reading JD File...' : 'Upload JD (PDF / DOCX)'}</span>
        </button>
        <input
          ref={jdFileRef}
          type="file"
          accept=".pdf,.docx"
          className="hidden"
          onChange={handleJdFileUpload}
        />
      </div>

      {(error || fileUploadErr) && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p>{error || fileUploadErr}</p>
        </div>
      )}

      {/* JD Input Form + Sample JD Selector */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="jd-title" className="block text-xs font-medium text-slate-700 mb-1.5">
                Job Title
              </label>
              <input
                id="jd-title"
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="e.g., Junior Data Analyst"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
              />
            </div>
            <div>
              <label
                htmlFor="jd-company"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Company (Optional)
              </label>
              <input
                id="jd-company"
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="e.g., Northstar Analytics"
                className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="jd-text" className="block text-xs font-medium text-slate-700 mb-1.5">
              Job Description Text
            </label>
            <textarea
              id="jd-text"
              rows={9}
              value={jdText}
              onChange={(e) => setJdText(e.target.value)}
              placeholder="Paste the job responsibilities, required technical skills, tools, and educational qualifications here..."
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-between gap-4 pt-1">
            <span className="text-xs text-slate-500">
              Uses sublinear TF-IDF Cosine Similarity + weighted skill coverage
            </span>
            <button
              type="submit"
              disabled={isLoading || jdText.trim().length < 30}
              className="px-5 py-2.5 bg-[#0B192C] hover:bg-[#173054] disabled:opacity-50 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              {isLoading ? 'Computing Similarity...' : 'Calculate Match Score'}
            </button>
          </div>
        </form>

        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0B192C]">
              Sample Job Descriptions
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Click any sample JD to populate the matcher immediately.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {sampleJobDescriptions.map((jd) => (
              <div key={jd.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#0B192C] truncate">{jd.title}</p>
                  <p className="text-xs text-slate-500 truncate">{jd.company}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleLoadSampleJd(jd)}
                  className="px-3 py-1.5 text-xs font-medium text-[#1E3A8A] hover:bg-[#1E3A8A]/10 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Load JD
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Match Results Output */}
      {lastMatch && (
        <div className="space-y-6">
          {/* Top Score Strip */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <p className="text-xs text-slate-500">
                  {lastMatch.companyName} · Match Verdict:{' '}
                  <span
                    className={`font-semibold ${
                      lastMatch.overallMatchScore >= 75
                        ? 'text-emerald-700'
                        : lastMatch.overallMatchScore >= 55
                          ? 'text-amber-700'
                          : 'text-red-700'
                    }`}
                  >
                    {lastMatch.verdict}
                  </span>
                </p>
                <h3 className="font-display text-2xl font-bold text-[#0B192C] mt-1">
                  {lastMatch.jobTitle}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('skill-gap')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B192C] hover:bg-[#173054] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap self-start md:self-auto cursor-pointer"
              >
                <span>Open Visual Skill Gap</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              <div>
                <p className="text-xs text-slate-500">Overall Match Score</p>
                <p className="font-mono text-3xl font-bold text-[#0B192C] mt-1 tabular-nums">
                  {lastMatch.overallMatchScore}%
                </p>
                <div className="mt-2 h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      lastMatch.overallMatchScore >= 75
                        ? 'bg-emerald-600'
                        : lastMatch.overallMatchScore >= 55
                          ? 'bg-amber-600'
                          : 'bg-red-600'
                    }`}
                    style={{ width: `${lastMatch.overallMatchScore}%` }}
                  />
                </div>
              </div>

              <div>
                <p className="text-xs text-slate-500">Weighted Skill Coverage (55%)</p>
                <p className="font-mono text-2xl font-semibold text-[#1E3A8A] mt-1 tabular-nums">
                  {lastMatch.skillMatchScore}%
                </p>
                <p className="text-xs text-slate-500 mt-1 font-mono tabular-nums">
                  {lastMatch.matchedSkills.length} of{' '}
                  {lastMatch.matchedSkills.length + lastMatch.missingSkills.length} JD skills
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Raw TF-IDF Cosine (30%)</p>
                <p className="font-mono text-2xl font-semibold text-[#0B192C] mt-1 tabular-nums">
                  {lastMatch.tfidfCosineScore}%
                </p>
                <p className="text-xs text-slate-500 mt-1">Text vector alignment</p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Qualifications &amp; Projects (15%)</p>
                <p className="font-mono text-2xl font-semibold text-[#0B192C] mt-1 tabular-nums">
                  {lastMatch.qualificationScore}%
                </p>
                <p className="text-xs text-slate-500 mt-1">Education &amp; project signal</p>
              </div>
            </div>

            {/* Plain-English Explanation */}
            <div className="pt-4 border-t border-slate-100 space-y-2">
              <h4 className="font-display text-sm font-semibold text-[#0B192C]">
                Why This Resume Matches / Falls Short
              </h4>
              <ul className="space-y-1.5 text-sm text-slate-700 leading-relaxed">
                {lastMatch.explanation.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* Matched vs Missing Skills Side by Side */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <h4 className="font-display text-sm font-semibold text-[#0B192C]">
                    Matching Skills
                  </h4>
                </div>
                <span className="text-xs font-mono text-emerald-700 font-semibold tabular-nums">
                  {lastMatch.matchedSkills.length} matched
                </span>
              </div>

              {lastMatch.matchedSkills.length === 0 ? (
                <p className="p-6 text-xs text-slate-500">
                  No direct required skills matched this job description.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {lastMatch.matchedSkills.map((s) => (
                    <div key={s.name} className="px-6 py-2.5 flex items-center justify-between text-sm">
                      <span className="font-medium text-[#0B192C]">{s.name}</span>
                      <span className="text-xs text-slate-500">{s.category}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <XCircle className="w-4 h-4 text-red-700" />
                  <h4 className="font-display text-sm font-semibold text-[#0B192C]">
                    Missing Skills (Gaps)
                  </h4>
                </div>
                <span className="text-xs font-mono text-red-700 font-semibold tabular-nums">
                  {lastMatch.missingSkills.length} missing
                </span>
              </div>

              {lastMatch.missingSkills.length === 0 ? (
                <p className="p-6 text-xs text-emerald-700 font-medium">
                  Zero missing skills—your resume covers every extracted requirement in this JD.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {lastMatch.missingSkills.map((s) => (
                    <div key={s.name} className="px-6 py-2.5 flex items-center justify-between text-sm">
                      <span className="font-medium text-red-800">{s.name}</span>
                      <span className="text-xs text-slate-500">{s.category}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Transparent TF-IDF Shared Terms Vector Table */}
          {lastMatch.topSharedTerms.length > 0 && (
            <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200">
                <h4 className="font-display text-sm font-semibold text-[#0B192C]">
                  Top Contributing TF-IDF Terms (Cosine Similarity Breakdown)
                </h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  Normalized vector weights proving how the cosine similarity score was computed.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-500">
                      <th className="py-2.5 px-6">Term</th>
                      <th className="py-2.5 px-4 text-right">Resume TF-IDF</th>
                      <th className="py-2.5 px-4 text-right">JD TF-IDF</th>
                      <th className="py-2.5 px-6 text-right">Cosine Contribution</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm font-mono tabular-nums">
                    {lastMatch.topSharedTerms.map((t) => (
                      <tr key={t.term}>
                        <td className="py-2.5 px-6 font-sans font-medium text-[#0B192C]">
                          {t.term}
                        </td>
                        <td className="py-2.5 px-4 text-right text-slate-600">
                          {t.resumeWeight.toFixed(4)}
                        </td>
                        <td className="py-2.5 px-4 text-right text-slate-600">
                          {t.jdWeight.toFixed(4)}
                        </td>
                        <td className="py-2.5 px-6 text-right font-semibold text-[#1E3A8A]">
                          +{t.contribution.toFixed(4)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
