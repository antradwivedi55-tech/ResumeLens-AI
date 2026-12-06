import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { NavPage, ResumeAnalysisResult } from '../../shared/types.ts';

interface JobRecommendationsPageProps {
  analysis: ResumeAnalysisResult | null;
  onNavigate: (page: NavPage) => void;
}

export function JobRecommendationsPage({
  analysis,
  onNavigate,
}: JobRecommendationsPageProps) {
  const [expandedRoleId, setExpandedRoleId] = useState<string | null>(
    analysis?.recommendations[0]?.roleId ?? null
  );

  if (!analysis) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
        <Briefcase className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="font-display text-xl font-semibold text-[#0B192C]">
          No Resume Loaded for Job Recommendations
        </h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Upload or select a resume to run the hybrid Naive Bayes + TF-IDF Cosine classifier across
          all 8 target career tracks.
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

  const recs = analysis.recommendations;
  const topThree = recs.slice(0, 3);

  const chartData = recs.map((r) => ({
    role: r.roleTitle
      .replace('Machine Learning Engineer', 'ML Engineer')
      .replace('Digital Marketing Executive', 'Digital Marketing'),
    fitScore: r.fitScore,
    cosine: r.cosineSimilarity,
    naiveBayes: r.naiveBayesProbability,
  }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-bold text-[#0B192C] tracking-tight">
            ML Job Role Recommendations
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Ranked suitability for{' '}
            <span className="font-medium text-[#0B192C]">{analysis.entities.candidateName}</span>{' '}
            combining core skill coverage (50%), TF-IDF cosine similarity (30%), and Multinomial
            Naive Bayes classification (20%).
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('skill-gap')}
          className="px-4 py-2 bg-[#0B192C] hover:bg-[#173054] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
        >
          Inspect Role Skill Gaps
        </button>
      </div>

      {/* Top 3 Recommended Roles Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {topThree.map((role, index) => (
          <div
            key={role.roleId}
            className={`bg-white border rounded-xl p-6 flex flex-col justify-between gap-4 ${
              index === 0 ? 'border-[#0B192C]' : 'border-slate-200'
            }`}
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  0{index + 1}. {role.department}
                </span>
                <span className="font-mono font-semibold text-[#0B192C] tabular-nums">
                  {role.fitScore}% fit
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-[#0B192C]">{role.roleTitle}</h3>

              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${index === 0 ? 'bg-[#0B192C]' : 'bg-[#1E3A8A]'}`}
                  style={{ width: `${role.fitScore}%` }}
                />
              </div>

              <p className="text-xs text-slate-600 leading-relaxed pt-1">{role.explanation}</p>
            </div>

            <div className="pt-3 border-t border-slate-100 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Core Skill Coverage</span>
                <span className="font-mono font-medium text-[#0B192C] tabular-nums">
                  {role.skillCoverage}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">TF-IDF Cosine / Naive Bayes</span>
                <span className="font-mono text-slate-700 tabular-nums">
                  {role.cosineSimilarity}% / {role.naiveBayesProbability}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Typical India Band</span>
                <span className="text-slate-700">{role.salaryBandIndia}</span>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* Fit Score Comparison Chart across all 8 Roles */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <div>
          <h3 className="font-display text-base font-semibold text-[#0B192C]">
            Role Suitability Ranking (All 8 Career Tracks)
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Every score is computed dynamically from the candidate’s actual extracted skills and
            resume vocabulary.
          </p>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 4, right: 24, left: 16, bottom: 4 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
              <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis
                type="category"
                dataKey="role"
                width={136}
                tick={{ fontSize: 11, fill: '#0F172A' }}
              />
              <Tooltip
                formatter={(val) => [`${val}%`, 'Fit Score']}
                contentStyle={{
                  backgroundColor: '#FFFFFF',
                  borderColor: '#CBD5E1',
                  borderRadius: '8px',
                  fontSize: '12px',
                }}
              />
              <Bar dataKey="fitScore" radius={[0, 4, 4, 0]} barSize={20}>
                {chartData.map((entry, idx) => (
                  <Cell
                    key={entry.role}
                    fill={idx === 0 ? '#0B192C' : idx < 3 ? '#1E3A8A' : '#94A3B8'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Expandable Detailed Breakdown Table for All 8 Roles */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="font-display text-base font-semibold text-[#0B192C]">
            Detailed Algorithm Breakdown by Job Role
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Click any role row to inspect matched core skills, missing skills, and project ideas.
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {recs.map((role, idx) => {
            const isOpen = expandedRoleId === role.roleId;
            return (
              <div key={role.roleId}>
                <button
                  type="button"
                  onClick={() => setExpandedRoleId(isOpen ? null : role.roleId)}
                  className="w-full px-6 py-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50 transition-colors text-left cursor-pointer"
                >
                  <div className="min-w-[200px]">
                    <p className="font-display text-sm font-semibold text-[#0B192C]">
                      0{idx + 1}. {role.roleTitle}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {role.department} · {role.salaryBandIndia}
                    </p>
                  </div>

                  <div className="flex items-center gap-6 text-xs font-mono tabular-nums">
                    <div className="text-right">
                      <p className="text-slate-400 font-sans">Skill Coverage</p>
                      <p className="font-medium text-slate-700">{role.skillCoverage}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400 font-sans">TF-IDF Cosine</p>
                      <p className="font-medium text-slate-700">{role.cosineSimilarity}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-slate-400 font-sans">Naive Bayes</p>
                      <p className="font-medium text-slate-700">{role.naiveBayesProbability}%</p>
                    </div>
                    <div className="text-right min-w-[56px]">
                      <p className="text-slate-400 font-sans">Fit Score</p>
                      <p className="text-sm font-bold text-[#0B192C]">{role.fitScore}%</p>
                    </div>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-slate-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400" />
                    )}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-2 bg-slate-50/70 border-t border-slate-100 grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-emerald-700">
                        Matched Core Skills ({role.matchedCoreSkills.length})
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {role.matchedCoreSkills.length > 0
                          ? role.matchedCoreSkills.join(' · ')
                          : 'None matched yet'}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-red-700">
                        Missing Core Skills ({role.missingCoreSkills.length})
                      </p>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {role.missingCoreSkills.length > 0
                          ? role.missingCoreSkills.join(' · ')
                          : 'All core skills matched'}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-[#0B192C]">
                        Suggested Portfolio Projects
                      </p>
                      <ul className="text-xs text-slate-600 space-y-1 list-disc list-inside">
                        {role.recommendedProjects.slice(0, 2).map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
