import { BarChart3, BookOpenCheck, CheckCircle2, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type {
  JobMatchResult,
  NavPage,
  ResumeAnalysisResult,
} from '../../shared/types.ts';
import type { RoleDatasetSummary } from '../lib/api.ts';

interface SkillGapPageProps {
  analysis: ResumeAnalysisResult | null;
  lastMatch: JobMatchResult | null;
  roles: RoleDatasetSummary[];
  onNavigate: (page: NavPage) => void;
}

export function SkillGapPage({
  analysis,
  lastMatch,
  roles,
  onNavigate,
}: SkillGapPageProps) {
  const [sourceMode, setSourceMode] = useState<'role' | 'jd'>(lastMatch ? 'jd' : 'role');
  const [selectedRoleId, setSelectedRoleId] = useState<string>(
    analysis?.recommendations[0]?.roleId ?? roles[0]?.id ?? 'data-analyst'
  );

  const selectedRole = useMemo(
    () => roles.find((r) => r.id === selectedRoleId) ?? roles[0],
    [roles, selectedRoleId]
  );

  const activeRec = useMemo(
    () => analysis?.recommendations.find((r) => r.roleId === selectedRoleId),
    [analysis, selectedRoleId]
  );

  const candidateSkillNames = useMemo(
    () => new Set((analysis?.skills ?? []).map((s) => s.name)),
    [analysis]
  );

  const roleComparisonData = useMemo(() => {
    if (!selectedRole || !analysis) return [];
    const reqCore = selectedRole.coreSkills;
    const reqBonus = selectedRole.bonusSkills;
    const matchedCore = reqCore.filter((s) => candidateSkillNames.has(s));
    const matchedBonus = reqBonus.filter((s) => candidateSkillNames.has(s));

    return [
      {
        dimension: 'Core Skills',
        required: reqCore.length,
        existing: matchedCore.length,
        coveragePct: reqCore.length ? Math.round((matchedCore.length / reqCore.length) * 100) : 0,
      },
      {
        dimension: 'Bonus Skills',
        required: reqBonus.length,
        existing: matchedBonus.length,
        coveragePct: reqBonus.length ? Math.round((matchedBonus.length / reqBonus.length) * 100) : 0,
      },
      {
        dimension: 'Projects',
        required: 2,
        existing: Math.min(2, analysis.entities.projects.length),
        coveragePct: Math.min(100, Math.round((analysis.entities.projects.length / 2) * 100)),
      },
      {
        dimension: 'Certifications',
        required: 2,
        existing: Math.min(2, analysis.entities.certifications.length),
        coveragePct: Math.min(100, Math.round((analysis.entities.certifications.length / 2) * 100)),
      },
      {
        dimension: 'Soft Skills',
        required: 4,
        existing: Math.min(4, analysis.softSkillCount),
        coveragePct: Math.min(100, Math.round((analysis.softSkillCount / 4) * 100)),
      },
    ];
  }, [selectedRole, analysis, candidateSkillNames]);

  const jdChartData = useMemo(() => {
    if (!lastMatch) return [];
    return lastMatch.categoryComparison.map((c) => ({
      dimension: c.category
        .replace('Programming Languages', 'Languages')
        .replace('Web & Software Engineering', 'Software Eng.')
        .replace('Digital Marketing & Growth', 'Marketing')
        .replace('Business, HR & Management', 'Business/HR')
        .replace('Soft & Professional Skills', 'Soft Skills'),
      required: c.requiredCount,
      existing: c.matchedCount,
      coveragePct: c.coveragePct,
    }));
  }, [lastMatch]);

  if (!analysis) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
        <BarChart3 className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="font-display text-xl font-semibold text-[#0B192C]">
          No Resume Loaded for Skill Gap Analysis
        </h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Upload or select a resume first to visually compare existing skills against target job
          requirements and receive a prioritized upskilling plan.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('upload')}
          className="px-5 py-2.5 bg-[#0B192C] hover:bg-[#173054] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
        >
          Upload Resume
        </button>
      </div>
    );
  }

  const usingJd = sourceMode === 'jd' && lastMatch !== null;
  const activeChartData = usingJd ? jdChartData : roleComparisonData;

  const missingList = usingJd
    ? lastMatch.learningRecommendations
    : [
        ...(selectedRole?.coreSkills ?? [])
          .filter((s) => !candidateSkillNames.has(s))
          .map((skill) => ({
            skill,
            category: 'Core Role Requirement',
            priority: 'Core Requirement' as const,
            suggestedAction: `Prioritize hands-on mastery of ${skill} and build a portfolio artifact showcasing it for ${selectedRole?.title} interviews.`,
          })),
        ...(selectedRole?.bonusSkills ?? [])
          .filter((s) => !candidateSkillNames.has(s))
          .slice(0, 4)
          .map((skill) => ({
            skill,
            category: 'Bonus / Differentiator',
            priority: 'Recommended' as const,
            suggestedAction: `Adding ${skill} strengthens competitiveness beyond baseline ${selectedRole?.title} applicants.`,
          })),
      ];

  const existingList = usingJd
    ? lastMatch.matchedSkills.map((s) => s.name)
    : [...(activeRec?.matchedCoreSkills ?? []), ...(activeRec?.matchedBonusSkills ?? [])];

  return (
    <div className="space-y-8">
      {/* Page Header & Benchmark Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0B192C] tracking-tight">
            Skill Gap Analysis &amp; Upskilling Roadmap
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Visual comparison of{' '}
            <span className="font-medium text-[#0B192C]">{analysis.entities.candidateName}</span>’s
            verified skills versus required competencies.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg">
            <button
              type="button"
              onClick={() => setSourceMode('role')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                !usingJd ? 'bg-white text-[#0B192C] shadow-sm' : 'text-slate-600 hover:text-[#0B192C]'
              }`}
            >
              Compare to Target Role
            </button>
            <button
              type="button"
              disabled={!lastMatch}
              onClick={() => setSourceMode('jd')}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer disabled:opacity-40 ${
                usingJd ? 'bg-white text-[#0B192C] shadow-sm' : 'text-slate-600 hover:text-[#0B192C]'
              }`}
            >
              Compare to Matched JD
            </button>
          </div>

          {!usingJd && (
            <select
              aria-label="Select target job role"
              value={selectedRoleId}
              onChange={(e) => setSelectedRoleId(e.target.value)}
              className="px-3.5 py-2 text-xs font-medium bg-white border border-slate-300 rounded-lg text-[#0B192C] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30"
            >
              {roles.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {/* Charts: Grouped Bar Comparison + Readiness Radar */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0B192C]">
              Existing vs. Required Skills ({usingJd ? lastMatch.jobTitle : selectedRole?.title})
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Direct side-by-side count of candidate skills against benchmark expectations.
            </p>
          </div>

          <div className="h-72 w-full">
            {activeChartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={activeChartData}
                  margin={{ top: 8, right: 16, left: 0, bottom: 8 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
                  <XAxis dataKey="dimension" tick={{ fontSize: 11, fill: '#334155' }} />
                  <YAxis allowDecimals={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#CBD5E1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Legend wrapperStyle={{ fontSize: '12px' }} />
                  <Bar
                    dataKey="required"
                    name="Required"
                    fill="#CBD5E1"
                    radius={[4, 4, 0, 0]}
                    barSize={22}
                  />
                  <Bar
                    dataKey="existing"
                    name="Candidate Has"
                    fill="#0B192C"
                    radius={[4, 4, 0, 0]}
                    barSize={22}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-500">
                No category data available for comparison.
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0B192C]">
              Readiness Coverage Profile (%)
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Percentage readiness across each core competency axis.
            </p>
          </div>

          <div className="h-72 w-full">
            {activeChartData.length >= 3 ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="72%" data={activeChartData}>
                  <PolarGrid stroke="#E2E8F0" />
                  <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 11, fill: '#334155' }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 10, fill: '#64748B' }} />
                  <Radar
                    name="Coverage %"
                    dataKey="coveragePct"
                    stroke="#1E3A8A"
                    fill="#1E3A8A"
                    fillOpacity={0.22}
                  />
                  <Tooltip
                    formatter={(val) => [`${val}%`, 'Readiness']}
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#CBD5E1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex flex-col justify-center space-y-3">
                {activeChartData.map((row) => (
                  <div key={row.dimension} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-medium text-[#0B192C]">{row.dimension}</span>
                      <span className="font-mono text-slate-600 tabular-nums">{row.coveragePct}%</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#1E3A8A] rounded-full"
                        style={{ width: `${row.coveragePct}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Matched Strengths Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-700" />
            <h3 className="font-display text-sm font-semibold text-[#0B192C]">
              Verified Existing Strengths for This Target
            </h3>
          </div>
          <span className="text-xs font-mono text-emerald-700 font-semibold tabular-nums">
            {existingList.length} skills present
          </span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">
          {existingList.length > 0
            ? existingList.join(' · ')
            : 'No target skills detected yet for this role—review the learning roadmap below to bridge the gap.'}
        </p>
      </section>

      {/* Missing Skills & Learning Plan Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <XCircle className="w-4 h-4 text-red-700" />
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                Skills to Learn &amp; Improvement Action Plan
              </h3>
              <p className="text-xs text-slate-500">
                Prioritized missing competencies ranked by impact on shortlisting.
              </p>
            </div>
          </div>
          <span className="text-xs font-mono text-red-700 font-semibold tabular-nums whitespace-nowrap">
            {missingList.length} gaps identified
          </span>
        </div>

        {missingList.length === 0 ? (
          <div className="p-8 text-center text-sm text-emerald-700 font-medium">
            Outstanding—no missing skills detected for this target profile.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-3 px-6">Missing Skill</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Category</th>
                  <th className="py-3 px-6">Recommended Learning Step</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {missingList.map((item) => (
                  <tr key={item.skill}>
                    <td className="py-3.5 px-6 font-medium text-[#0B192C] whitespace-nowrap">
                      {item.skill}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`text-xs font-semibold ${
                          item.priority === 'Core Requirement'
                            ? 'text-red-700'
                            : 'text-amber-700'
                        }`}
                      >
                        {item.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-slate-500 whitespace-nowrap">
                      {item.category}
                    </td>
                    <td className="py-3.5 px-6 text-slate-700">{item.suggestedAction}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Portfolio Project Ideas for Selected Role */}
      {!usingJd && selectedRole && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <BookOpenCheck className="w-4 h-4 text-[#1E3A8A]" />
            <h3 className="font-display text-sm font-semibold text-[#0B192C]">
              Recommended Portfolio Projects to Close Gaps for {selectedRole.title}
            </h3>
          </div>
          <ol className="space-y-2 text-sm text-slate-700 list-decimal list-inside">
            {selectedRole.recommendedProjects.map((proj, idx) => (
              <li key={idx} className="leading-relaxed">
                {proj}
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
