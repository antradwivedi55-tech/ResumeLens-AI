import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Download,
  Play,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  PPT_SLIDES,
  PUBLIC_DATASETS,
  PYTHON_PROJECT_STRUCTURE,
  VIVA_QUESTIONS,
  WINDOWS_SETUP_STEPS,
  buildDownloadableDocumentationMarkdown,
} from '../data/bcaDocumentation.ts';
import { runLiveTestsApi, type TestSuiteResponse } from '../lib/api.ts';

type AboutTab = 'architecture' | 'algorithms' | 'datasets' | 'documentation';

interface AboutProjectPageProps {
  totalSkillsInTaxonomy: number;
  totalRoles: number;
  totalTrainingDocs: number;
}

export function AboutProjectPage({
  totalSkillsInTaxonomy,
  totalRoles,
  totalTrainingDocs,
}: AboutProjectPageProps) {
  const [activeTab, setActiveTab] = useState<AboutTab>('architecture');
  const [testResult, setTestResult] = useState<TestSuiteResponse | null>(null);
  const [runningTests, setRunningTests] = useState(false);
  const [testError, setTestError] = useState<string | null>(null);
  const [openVivaIdx, setOpenVivaIdx] = useState<number | null>(0);

  const handleRunTests = async () => {
    setRunningTests(true);
    setTestError(null);
    try {
      const res = await runLiveTestsApi();
      setTestResult(res);
    } catch (err) {
      setTestError(err instanceof Error ? err.message : 'Test suite execution failed.');
    } finally {
      setRunningTests(false);
    }
  };

  const handleDownloadDocs = () => {
    const content = buildDownloadableDocumentationMarkdown();
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BCA_Major_Project_ResumeLens_Documentation.md';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0B192C] tracking-tight">
            About Project &amp; BCA Major Project Guide
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Architecture diagrams, Windows Python/Streamlit setup, ML algorithm explanations,
            verified datasets, live test suite, and viva preparation.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownloadDocs}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B192C] hover:bg-[#173054] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap self-start lg:self-auto cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Project Docs (.md)</span>
        </button>
      </div>

      {/* Interactive Segmented Tab Bar */}
      <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
        {(
          [
            { id: 'architecture', label: 'Architecture & Windows Setup' },
            { id: 'algorithms', label: 'ML & NLP Algorithms' },
            { id: 'datasets', label: 'Datasets & Live Tests' },
            { id: 'documentation', label: 'Docs, Research Paper & Viva' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === tab.id
                ? 'bg-white text-[#0B192C] shadow-sm'
                : 'text-slate-600 hover:text-[#0B192C]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: ARCHITECTURE & WINDOWS SETUP */}
      {activeTab === 'architecture' && (
        <div className="space-y-6">
          {/* Clean SVG System Architecture & DFD Diagram */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0B192C]">
                System Architecture &amp; Data Flow Diagram
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Four-layer modular architecture used by this live app and your local Python/Streamlit BCA build.
              </p>
            </div>

            <div className="overflow-x-auto">
              <svg
                viewBox="0 0 920 230"
                className="w-full min-w-[680px] h-auto"
                role="img"
                aria-label="System Architecture diagram showing Upload, Parser, NLP and ML Engine, and SQLite Database"
              >
                <defs>
                  <marker
                    id="arrowNavy"
                    viewBox="0 0 10 10"
                    refX="9"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 0 L 10 5 L 0 10 z" fill="#1E3A8A" />
                  </marker>
                </defs>

                {/* Box 1 */}
                <rect x="16" y="34" width="190" height="140" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                <text x="32" y="64" fill="#1E3A8A" fontSize="11" fontWeight="600">LAYER 1 · UI</text>
                <text x="32" y="88" fill="#0B192C" fontSize="14" fontWeight="700">Dashboard Client</text>
                <text x="32" y="112" fill="#475569" fontSize="11">Upload PDF / DOCX</text>
                <text x="32" y="130" fill="#475569" fontSize="11">Paste Job Description</text>
                <text x="32" y="148" fill="#475569" fontSize="11">Interactive Charts</text>

                <line x1="206" y1="104" x2="246" y2="104" stroke="#1E3A8A" strokeWidth="1.75" markerEnd="url(#arrowNavy)" />

                {/* Box 2 */}
                <rect x="252" y="34" width="195" height="140" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                <text x="268" y="64" fill="#1E3A8A" fontSize="11" fontWeight="600">LAYER 2 · EXTRACTION</text>
                <text x="268" y="88" fill="#0B192C" fontSize="14" fontWeight="700">In-Memory Parser</text>
                <text x="268" y="112" fill="#475569" fontSize="11">Magic-Byte Validation</text>
                <text x="268" y="130" fill="#475569" fontSize="11">PDF &amp; DOCX Text Extract</text>
                <text x="268" y="148" fill="#475569" fontSize="11">Zero Raw File Disk Save</text>

                <line x1="447" y1="104" x2="487" y2="104" stroke="#1E3A8A" strokeWidth="1.75" markerEnd="url(#arrowNavy)" />

                {/* Box 3 */}
                <rect x="493" y="34" width="205" height="140" rx="10" fill="#0B192C" stroke="#0B192C" strokeWidth="1.5" />
                <text x="509" y="64" fill="#93C5FD" fontSize="11" fontWeight="600">LAYER 3 · NLP &amp; ML</text>
                <text x="509" y="88" fill="#FFFFFF" fontSize="14" fontWeight="700">Analysis &amp; ML Engine</text>
                <text x="509" y="112" fill="#CBD5E1" fontSize="11">Regex Entity + Skill NLP</text>
                <text x="509" y="130" fill="#CBD5E1" fontSize="11">TF-IDF + Cosine Similarity</text>
                <text x="509" y="148" fill="#CBD5E1" fontSize="11">Naive Bayes Role Classifier</text>

                <line x1="698" y1="104" x2="738" y2="104" stroke="#1E3A8A" strokeWidth="1.75" markerEnd="url(#arrowNavy)" />

                {/* Box 4 */}
                <rect x="744" y="34" width="160" height="140" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                <text x="760" y="64" fill="#1E3A8A" fontSize="11" fontWeight="600">LAYER 4 · STORAGE</text>
                <text x="760" y="88" fill="#0B192C" fontSize="14" fontWeight="700">SQLite Database</text>
                <text x="760" y="112" fill="#475569" fontSize="11">analyses (masked PII)</text>
                <text x="760" y="130" fill="#475569" fontSize="11">job_matches</text>
                <text x="760" y="148" fill="#475569" fontSize="11">recommendations</text>

                <text x="16" y="206" fill="#64748B" fontSize="11">
                  ER Relationships: analyses (1) ──&lt; (N) recommendations  |  analyses (1) ──&lt; (N) job_matches (Foreign Keys enabled)
                </text>
              </svg>
            </div>
          </section>

          {/* Beginner Windows Installation Checklist */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#0B192C]">
                Step-by-Step Windows Setup (For Your Local Python + Streamlit Build)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Designed for complete beginners on Windows 10/11 using VS Code and free open-source tools.
              </p>
            </div>

            <div className="divide-y divide-slate-100">
              {WINDOWS_SETUP_STEPS.map((s) => (
                <div
                  key={s.step}
                  className="py-4 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start"
                >
                  <div className="lg:col-span-7 space-y-1">
                    <h4 className="font-display text-sm font-semibold text-[#0B192C]">
                      {s.step}. {s.title}
                    </h4>
                    <p className="text-xs text-slate-600 leading-relaxed">{s.detail}</p>
                  </div>
                  <div className="lg:col-span-5">
                    <pre className="bg-[#0B192C] text-slate-100 rounded-lg px-3.5 py-2.5 text-xs font-mono overflow-x-auto">
                      {s.command}
                    </pre>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Modular Python Project Folder Structure */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                Recommended Python / Streamlit Folder Structure
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Clean separation of concerns so every file is easy to explain during your BCA viva.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="py-2.5 px-6">File Path</th>
                    <th className="py-2.5 px-6">Purpose</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {PYTHON_PROJECT_STRUCTURE.map((item) => (
                    <tr key={item.file}>
                      <td className="py-3 px-6 font-mono text-xs font-medium text-[#1E3A8A] whitespace-nowrap">
                        {item.file}
                      </td>
                      <td className="py-3 px-6 text-slate-700 text-xs leading-relaxed">
                        {item.purpose}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: ML & NLP ALGORITHMS */}
      {activeTab === 'algorithms' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                01. TF-IDF Vectorization
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Converts raw resume and job description text into numerical vectors. Common words
                like &ldquo;team&rdquo; or &ldquo;work&rdquo; receive low weight, while specialized
                terms like &ldquo;scikit-learn&rdquo;, &ldquo;power bi&rdquo;, or &ldquo;selenium&rdquo;
                receive high weight.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 font-mono text-xs text-[#0B192C] space-y-1">
                <p>TF(t, d) = 1 + ln(count(t, d))</p>
                <p>IDF(t) = ln((N + 1) / (df(t) + 1)) + 1</p>
                <p>Weight(t, d) = TF(t, d) × IDF(t)</p>
              </div>
              <p className="text-xs text-slate-500">
                Why used: Simple, interpretable, fast on laptops, and standard in Scikit-learn
                (TfidfVectorizer).
              </p>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                02. Cosine Similarity Matching
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Measures the cosine of the angle between the Resume TF-IDF vector and the Job
                Description TF-IDF vector. Scores range from 0 (completely unrelated) to 1 (identical
                direction), regardless of document length.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 font-mono text-xs text-[#0B192C] space-y-1">
                <p>cos(θ) = (A · B) / (‖A‖ × ‖B‖)</p>
                <p>Match = 55% Skill + 30% Cosine + 15% Quals</p>
              </div>
              <p className="text-xs text-slate-500">
                Why used: Prevents long 3-page resumes from unfairly beating concise 1-page resumes.
              </p>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                03. Multinomial Naive Bayes Classifier
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                A probabilistic text classifier trained on {totalTrainingDocs} labeled role
                documents across {totalRoles} career tracks. Uses Laplace (add-1) smoothing so
                unseen candidate resumes with new words never trigger zero-probability errors.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 font-mono text-xs text-[#0B192C] space-y-1">
                <p>P(word | role) = (count(word, role) + 1) / (total + |V|)</p>
                <p>Hybrid Fit = 50% Skills + 30% Cosine + 20% Naive Bayes</p>
              </div>
              <p className="text-xs text-slate-500">
                Honesty note: This system uses genuine classical ML &amp; NLP—not fabricated deep
                learning claims.
              </p>
            </section>

            <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                04. NLP Entity &amp; Skill Extraction
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Combines text normalization, section-header segmentation (Education, Experience,
                Projects, Certifications), RFC email &amp; phone regex, and boundary-safe matching
                across {totalSkillsInTaxonomy} normalized skills and aliases.
              </p>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 font-mono text-xs text-[#0B192C] space-y-1">
                <p>Alias Map: &quot;powerbi&quot; → &quot;Power BI&quot;, &quot;sklearn&quot; → &quot;Scikit-learn&quot;</p>
                <p>Boundary: (?&lt;![a-z0-9])term(?![a-z0-9])</p>
              </div>
              <p className="text-xs text-slate-500">
                Why used: Prevents false positives (like matching &ldquo;R&rdquo; inside
                &ldquo;Word&rdquo; or &ldquo;C&rdquo; inside &ldquo;Excel&rdquo;).
              </p>
            </section>
          </div>
        </div>
      )}

      {/* TAB 3: DATASETS & LIVE EXECUTABLE TEST SUITE */}
      {activeTab === 'datasets' && (
        <div className="space-y-6">
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                Recommended Public Datasets (Kaggle &amp; Hugging Face)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Built-in app runs on a clean {totalRoles}-role / {totalTrainingDocs}-profile benchmark
                corpus and generalizes to any unseen uploaded resume. Use these public CSVs to scale
                offline training.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-500">
                    <th className="py-3 px-6">Dataset Name</th>
                    <th className="py-3 px-4">Source &amp; Format</th>
                    <th className="py-3 px-4">Columns</th>
                    <th className="py-3 px-6">License &amp; Usage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {PUBLIC_DATASETS.map((d) => (
                    <tr key={d.name}>
                      <td className="py-3.5 px-6 font-medium text-[#0B192C]">{d.name}</td>
                      <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">
                        {d.source} · {d.format}
                      </td>
                      <td className="py-3.5 px-4 font-mono text-slate-700">{d.columns}</td>
                      <td className="py-3.5 px-6 text-slate-600 leading-relaxed">
                        <span className="font-medium text-slate-800">{d.license}</span> — {d.usage}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* Live Automated Verification Suite */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-base font-semibold text-[#0B192C]">
                  Live Automated Verification Test Suite
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Executes real assertions on the backend parser, TF-IDF matcher, and Naive Bayes
                  classifier—zero fabricated accuracy scores.
                </p>
              </div>
              <button
                type="button"
                disabled={runningTests}
                onClick={handleRunTests}
                className="inline-flex items-center gap-2 px-4 py-2 bg-[#0B192C] hover:bg-[#173054] disabled:opacity-50 text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{runningTests ? 'Running Live Tests...' : 'Run All 7 Tests'}</span>
              </button>
            </div>

            {testError && (
              <div className="p-4 bg-red-50 text-xs text-red-700 border-b border-red-200">
                {testError}
              </div>
            )}

            {!testResult ? (
              <div className="p-10 text-center space-y-2">
                <p className="text-sm font-medium text-slate-700">Ready to run verification suite</p>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  Tests invalid extension blocking, empty file handling, spoofed PDF magic bytes,
                  missing contact info, NLP extraction, TF-IDF matching separation, and 4-persona
                  role classification.
                </p>
              </div>
            ) : (
              <div>
                <div className="px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#0B192C]">
                    Executed at {new Date(testResult.executedAt).toLocaleTimeString()}
                  </span>
                  <span className="font-mono tabular-nums font-semibold text-emerald-700">
                    {testResult.passed} / {testResult.total} PASSED ({testResult.failed} FAILED)
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-slate-200 text-xs font-medium text-slate-500">
                        <th className="py-2.5 px-6">Test ID</th>
                        <th className="py-2.5 px-4">Test Case</th>
                        <th className="py-2.5 px-4">Result</th>
                        <th className="py-2.5 px-4 text-right">Time</th>
                        <th className="py-2.5 px-6">Observed Output</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 text-xs">
                      {testResult.results.map((tc) => (
                        <tr key={tc.id}>
                          <td className="py-3 px-6 font-mono font-semibold text-[#0B192C] whitespace-nowrap">
                            {tc.id}
                          </td>
                          <td className="py-3 px-4 font-medium text-slate-800">{tc.name}</td>
                          <td className="py-3 px-4 whitespace-nowrap">
                            {tc.status === 'PASS' ? (
                              <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                                <CheckCircle2 className="w-3.5 h-3.5" />
                                PASS
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 font-semibold text-red-700">
                                <XCircle className="w-3.5 h-3.5" />
                                FAIL
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-right font-mono text-slate-500 tabular-nums whitespace-nowrap">
                            {tc.durationMs} ms
                          </td>
                          <td className="py-3 px-6 text-slate-600 leading-relaxed">{tc.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 4: DOCUMENTATION, RESEARCH PAPER, PPT & VIVA */}
      {activeTab === 'documentation' && (
        <div className="space-y-6">
          {/* Synopsis & Abstract */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-lg font-semibold text-[#0B192C]">
              BCA Project Synopsis, Abstract &amp; Research Paper Outline
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              <strong>Abstract:</strong> Manual resume screening is time-consuming and inconsistent,
              while automated Applicant Tracking Systems rarely explain skill gaps to candidates.
              This project presents an explainable AI Resume Analyzer &amp; Job Recommendation
              System combining in-memory PDF/DOCX extraction, boundary-safe NLP skill taxonomy
              mapping, sublinear TF-IDF Vectorization, Cosine Similarity scoring, and a
              Laplace-smoothed Multinomial Naive Bayes role recommender backed by a privacy-safe
              SQLite database.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 text-xs text-slate-600">
              <div className="border border-slate-200 rounded-lg p-4 space-y-1.5">
                <p className="font-semibold text-[#0B192C]">Report Chapters Included in Download</p>
                <p>
                  Synopsis · Abstract · Introduction · Problem Statement · Objectives · Literature
                  Review · Existing vs. Proposed System · Architecture, DFD &amp; ER Schema ·
                  Methodology &amp; Formulas · Testing · Limitations · Future Scope · References.
                </p>
              </div>
              <div className="border border-slate-200 rounded-lg p-4 space-y-1.5">
                <p className="font-semibold text-[#0B192C]">Technical Research Paper Structure</p>
                <p>
                  IEEE-style sections: Abstract, Introduction, Related Work, Hybrid NLP/TF-IDF/NB
                  Methodology, Experimental Verification on Unseen Resumes, Discussion of Ethical
                  Privacy Safeguards, and Conclusion.
                </p>
              </div>
            </div>
          </section>

          {/* 12-Slide PPT Structure */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                12-Slide College Presentation (PPT) Blueprint
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Follow this slide sequence for a crisp 10-minute BCA major project defense.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {PPT_SLIDES.map((slide) => (
                <div key={slide.slideNumber} className="border border-slate-200 rounded-lg p-4 space-y-2">
                  <p className="text-xs font-mono font-semibold text-[#1E3A8A] tabular-nums">
                    Slide {String(slide.slideNumber).padStart(2, '0')}
                  </p>
                  <h4 className="font-display text-sm font-semibold text-[#0B192C]">
                    {slide.title}
                  </h4>
                  <ul className="space-y-1 text-xs text-slate-600 list-disc list-inside leading-relaxed">
                    {slide.keyPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Viva Q&A Accordion */}
          <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                Expected BCA Viva Questions &amp; Simple Answers
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Click each question to rehearse clear, honest, examiner-ready explanations.
              </p>
            </div>

            <div className="divide-y divide-slate-200">
              {VIVA_QUESTIONS.map((item, idx) => {
                const open = openVivaIdx === idx;
                return (
                  <div key={idx}>
                    <button
                      type="button"
                      onClick={() => setOpenVivaIdx(open ? null : idx)}
                      className="w-full px-6 py-4 flex items-center justify-between gap-4 hover:bg-slate-50 text-left cursor-pointer"
                    >
                      <div>
                        <p className="text-xs text-[#1E3A8A] font-medium">{item.topic}</p>
                        <p className="text-sm font-semibold text-[#0B192C] mt-0.5">
                          Q{idx + 1}. {item.question}
                        </p>
                      </div>
                      {open ? (
                        <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                      )}
                    </button>
                    {open && (
                      <div className="px-6 pb-4 text-sm text-slate-700 leading-relaxed bg-slate-50/70 border-t border-slate-100 pt-3">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
