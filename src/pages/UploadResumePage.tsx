import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  FileText,
  ShieldCheck,
  UploadCloud,
} from 'lucide-react';
import React, { useRef, useState } from 'react';
import type { NavPage, ResumeAnalysisResult, SampleResumeItem } from '../../shared/types.ts';

interface UploadResumePageProps {
  sampleResumes: SampleResumeItem[];
  activeAnalysis: ResumeAnalysisResult | null;
  onUploadFile: (file: File) => Promise<void>;
  onAnalyzeText: (text: string, label: string) => Promise<void>;
  onNavigate: (page: NavPage) => void;
  isLoading: boolean;
  error: string | null;
  onClearError: () => void;
}

export function UploadResumePage({
  sampleResumes,
  activeAnalysis,
  onUploadFile,
  onAnalyzeText,
  onNavigate,
  isLoading,
  error,
  onClearError,
}: UploadResumePageProps) {
  const [mode, setMode] = useState<'file' | 'paste'>('file');
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [pastedText, setPastedText] = useState('');
  const [pastedLabel, setPastedLabel] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFilePicked = (file: File | undefined) => {
    if (!file) return;
    onClearError();
    setSelectedFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFilePicked(file);
  };

  const handleUploadSubmit = async () => {
    if (!selectedFile) return;
    await onUploadFile(selectedFile);
  };

  const handlePasteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pastedText.trim()) return;
    await onAnalyzeText(pastedText, pastedLabel.trim() || 'Pasted Resume Text');
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0B192C] tracking-tight">
            Upload &amp; Extract Resume
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Upload a text-based PDF or DOCX resume for real-time NLP parsing, skill categorization,
            and role classification.
          </p>
        </div>

        {/* Interactive segmented input mode selector */}
        <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start sm:self-auto">
          <button
            type="button"
            onClick={() => {
              setMode('file');
              onClearError();
            }}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'file'
                ? 'bg-white text-[#0B192C] shadow-sm'
                : 'text-slate-600 hover:text-[#0B192C]'
            }`}
          >
            Upload PDF / DOCX
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('paste');
              onClearError();
            }}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              mode === 'paste'
                ? 'bg-white text-[#0B192C] shadow-sm'
                : 'text-slate-600 hover:text-[#0B192C]'
            }`}
          >
            Paste Resume Text
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3 text-sm text-red-800"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-semibold text-red-900">Resume Validation Error</p>
            <p>{error}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Primary Upload / Paste Panel */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
          {mode === 'file' ? (
            <>
              <div
                onDragEnter={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                onClick={() => inputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') inputRef.current?.click();
                }}
                className={`border-2 border-dashed rounded-xl p-10 text-center transition-colors cursor-pointer ${
                  dragActive
                    ? 'border-[#1E3A8A] bg-[#1E3A8A]/5'
                    : 'border-slate-300 hover:border-[#0B192C] bg-slate-50/50'
                }`}
              >
                <input
                  ref={inputRef}
                  type="file"
                  accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  className="hidden"
                  onChange={(e) => handleFilePicked(e.target.files?.[0])}
                />
                <UploadCloud className="w-10 h-10 text-[#1E3A8A] mx-auto mb-3" />
                <p className="font-display text-base font-semibold text-[#0B192C]">
                  Drop your PDF or DOCX resume here, or click to browse
                </p>
                <p className="text-xs text-slate-500 mt-1.5">
                  Supported formats: .pdf, .docx · Max size: 5 MB · Magic-byte validated
                </p>
              </div>

              {selectedFile && (
                <div className="border border-slate-200 rounded-lg p-4 flex items-center justify-between gap-4 bg-slate-50">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-5 h-5 text-[#1E3A8A] shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#0B192C] truncate">
                        {selectedFile.name}
                      </p>
                      <p className="text-xs text-slate-500 font-mono tabular-nums">
                        {(selectedFile.size / 1024).toFixed(1)} KB
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleUploadSubmit}
                    className="px-4 py-2 bg-[#0B192C] hover:bg-[#173054] disabled:opacity-50 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {isLoading ? 'Extracting & Analyzing...' : 'Extract & Analyze'}
                  </button>
                </div>
              )}

              <div className="flex items-start gap-3 pt-2 border-t border-slate-100 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  Privacy safeguard: Uploaded resumes are parsed strictly in server RAM and discarded
                  immediately. Only structured analysis metrics and masked contact info are saved in
                  SQLite.
                </p>
              </div>
            </>
          ) : (
            <form onSubmit={handlePasteSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="resume-label"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Document Label (Optional)
                </label>
                <input
                  id="resume-label"
                  type="text"
                  value={pastedLabel}
                  onChange={(e) => setPastedLabel(e.target.value)}
                  placeholder="e.g., BCA Final Year Resume — Data Analyst"
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]"
                />
              </div>

              <div>
                <label
                  htmlFor="resume-text"
                  className="block text-xs font-medium text-slate-700 mb-1.5"
                >
                  Full Resume Content
                </label>
                <textarea
                  id="resume-text"
                  rows={11}
                  value={pastedText}
                  onChange={(e) => setPastedText(e.target.value)}
                  placeholder="Paste your complete resume text including Education, Technical Skills, Projects, Experience, and Certifications..."
                  className="w-full px-3.5 py-2.5 text-sm font-mono border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A] leading-relaxed"
                />
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-mono text-slate-500 tabular-nums">
                  {pastedText.trim().split(/\s+/).filter(Boolean).length} words
                </span>
                <button
                  type="submit"
                  disabled={isLoading || pastedText.trim().length < 30}
                  className="px-5 py-2.5 bg-[#0B192C] hover:bg-[#173054] disabled:opacity-50 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                >
                  {isLoading ? 'Analyzing Resume...' : 'Run NLP & ML Analysis'}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right: Sample Resumes for Instant Testing */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0B192C]">
              Load a Sample Resume
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Ideal for testing or demonstrating the project during your college viva.
            </p>
          </div>

          <div className="divide-y divide-slate-100">
            {sampleResumes.map((sample) => (
              <div key={sample.id} className="py-3.5 first:pt-1 last:pb-0 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-medium text-[#0B192C]">{sample.label}</p>
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">{sample.summary}</p>
                <div className="flex items-center gap-3 pt-0.5">
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => onAnalyzeText(sample.text, `${sample.id}.txt`)}
                    className="text-xs font-medium text-[#1E3A8A] hover:underline disabled:opacity-50 cursor-pointer"
                  >
                    Analyze now
                  </button>
                  <span className="text-slate-300" aria-hidden="true">
                    ·
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('paste');
                      setPastedLabel(sample.label);
                      setPastedText(sample.text);
                    }}
                    className="text-xs text-slate-500 hover:text-[#0B192C] cursor-pointer"
                  >
                    Load into editor
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Extracted Text Verification Panel */}
      {activeAnalysis && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
              <div>
                <h3 className="font-display text-base font-semibold text-[#0B192C]">
                  Extraction Complete: {activeAnalysis.entities.candidateName}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Source: {activeAnalysis.sourceFileName} ·{' '}
                  <span className="font-mono tabular-nums">
                    {activeAnalysis.entities.wordCount} words
                  </span>{' '}
                  ·{' '}
                  <span className="font-mono tabular-nums">
                    {activeAnalysis.skills.length} skills extracted
                  </span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onNavigate('analysis')}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#0B192C] hover:bg-[#173054] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Open Full Analysis</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('matching')}
                className="px-4 py-2 bg-white hover:bg-slate-50 text-[#0B192C] border border-slate-300 text-xs font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                Match to Job
              </button>
            </div>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">
              Extracted Document Text Preview
            </p>
            <pre className="bg-slate-50 border border-slate-200 rounded-lg p-4 text-xs font-mono text-slate-700 whitespace-pre-wrap max-h-64 overflow-y-auto leading-relaxed">
              {activeAnalysis.rawTextPreview}
              {activeAnalysis.fullText.length > activeAnalysis.rawTextPreview.length ? '\n...' : ''}
            </pre>
          </div>
        </section>
      )}
    </div>
  );
}
