import { ArrowRight, FileSearch } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import type { NavPage, ResumeAnalysisResult } from '../../shared/types.ts';

interface ResumeAnalysisPageProps {
  analysis: ResumeAnalysisResult | null;
  onNavigate: (page: NavPage) => void;
}

export function ResumeAnalysisPage({ analysis, onNavigate }: ResumeAnalysisPageProps) {
  const [skillFilter, setSkillFilter] = useState<'all' | 'technical' | 'soft'>('all');

  const filteredCategories = useMemo(() => {
    if (!analysis) return [];
    if (skillFilter === 'all') return analysis.categorizedSkills;
    return analysis.categorizedSkills.filter((c) => c.type === skillFilter);
  }, [analysis, skillFilter]);

  const chartData = useMemo(() => {
    if (!analysis) return [];
    return analysis.categorizedSkills.map((c) => ({
      category: c.category
        .replace('Programming Languages', 'Languages')
        .replace('Web & Software Engineering', 'Software Eng.')
        .replace('Digital Marketing & Growth', 'Marketing')
        .replace('Business, HR & Management', 'Business & HR')
        .replace('Soft & Professional Skills', 'Soft Skills'),
      count: c.skills.length,
    }));
  }, [analysis]);

  if (!analysis) {
    return (
      <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-4">
        <FileSearch className="w-10 h-10 text-slate-400 mx-auto" />
        <h2 className="font-display text-xl font-semibold text-[#0B192C]">
          No Resume Selected for Analysis
        </h2>
        <p className="text-sm text-slate-600 max-w-md mx-auto">
          Upload a PDF or DOCX resume or choose a sample resume to view extracted entities,
          categorized technical and soft skills, and improvement feedback.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('upload')}
          className="px-5 py-2.5 bg-[#0B192C] hover:bg-[#173054] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
        >
          Go to Upload Resume
        </button>
      </div>
    );
  }

  const { entities } = analysis;
  const topRole = analysis.recommendations[0];

  return (
    <div className="space-y-8">
      {/* Header Summary Strip */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span>{analysis.sourceFileName}</span>
            <span aria-hidden="true">·</span>
            <span>{analysis.fileType.toUpperCase()}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{entities.wordCount} words</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B192C] tracking-tight">
            {entities.candidateName}
          </h2>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
            <span>Email: {entities.email ?? 'Not detected'}</span>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <span>Phone: {entities.phone ?? 'Not detected'}</span>
            <span className="text-slate-300" aria-hidden="true">
              |
            </span>
            <span className="font-mono tabular-nums">
              Est. Experience:{' '}
              {entities.estimatedExperienceYears > 0
                ? `${entities.estimatedExperienceYears} yrs`
                : 'Fresher / Entry'}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6 shrink-0 border-t lg:border-t-0 lg:border-l border-slate-200 pt-4 lg:pt-0 lg:pl-6">
          <div>
            <p className="text-xs text-slate-500">Completeness</p>
            <p className="font-mono text-2xl font-bold text-[#0B192C] tabular-nums">
              {analysis.completenessScore}%
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Technical Skills</p>
            <p className="font-mono text-2xl font-bold text-[#1E3A8A] tabular-nums">
              {analysis.technicalSkillCount}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Soft Skills</p>
            <p className="font-mono text-2xl font-bold text-slate-700 tabular-nums">
              {analysis.softSkillCount}
            </p>
          </div>
        </div>
      </section>

      {/* Skills Breakdown Chart + Categorized Skills Table */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <h3 className="font-display text-base font-semibold text-[#0B192C]">
                Categorized NLP Skills
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Extracted via boundary-aware n-gram matching and alias normalization.
              </p>
            </div>

            <div className="inline-flex items-center p-1 bg-slate-100 rounded-lg self-start">
              {(['all', 'technical', 'soft'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSkillFilter(tab)}
                  className={`px-3 py-1 text-xs font-medium rounded-md transition-colors capitalize cursor-pointer ${
                    skillFilter === tab
                      ? 'bg-white text-[#0B192C] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B192C]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              No skills found under this filter category.
            </p>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredCategories.map((group) => (
                <div key={group.category} className="py-4 first:pt-0 last:pb-0 space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-semibold text-[#0B192C]">{group.category}</h4>
                    <span className="text-xs font-mono text-slate-500 tabular-nums">
                      {group.skills.length} detected · {group.type === 'technical' ? 'Technical' : 'Soft'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {group.skills.map((s, idx) => (
                      <span key={s.name}>
                        <span className="font-medium text-[#0B192C]">{s.name}</span>
                        {s.occurrences > 1 && (
                          <span className="text-xs font-mono text-slate-400 ml-1 tabular-nums">
                            ({s.occurrences}x)
                          </span>
                        )}
                        {idx < group.skills.length - 1 && (
                          <span className="text-slate-300 mx-2" aria-hidden="true">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Recharts Category Distribution */}
        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0B192C]">
              Skill Distribution by Domain
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Count of verified skills identified per functional category.
            </p>
          </div>

          <div className="h-72 w-full">
            {chartData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  layout="vertical"
                  margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
                  <XAxis
                    type="number"
                    allowDecimals={false}
                    tick={{ fontSize: 11, fill: '#64748B' }}
                  />
                  <YAxis
                    type="category"
                    dataKey="category"
                    width={108}
                    tick={{ fontSize: 11, fill: '#334155' }}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      borderColor: '#CBD5E1',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" name="Skills" fill="#0B192C" radius={[0, 4, 4, 0]} barSize={18} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-xs text-slate-500">
                No skills detected to chart.
              </div>
            )}
          </div>

          {topRole && (
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <div>
                <p className="text-xs text-slate-500">Strongest Predicted Career Track</p>
                <p className="text-sm font-semibold text-[#0B192C] mt-0.5">
                  {topRole.roleTitle}{' '}
                  <span className="font-mono text-[#1E3A8A] tabular-nums">({topRole.fitScore}%)</span>
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('recommendations')}
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1E3A8A] hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>All 8 roles</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Structured Sections: Education, Experience, Projects, Certifications */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display text-sm font-semibold text-[#0B192C]">
              Educational Qualifications
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {entities.education.length} entries
            </span>
          </div>
          {entities.education.length === 0 ? (
            <p className="text-xs text-slate-500">No education section lines detected.</p>
          ) : (
            <ul className="space-y-2 text-sm text-slate-700">
              {entities.education.map((line, i) => (
                <li key={i} className="leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display text-sm font-semibold text-[#0B192C]">
              Certifications &amp; Credentials
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {entities.certifications.length} entries
            </span>
          </div>
          {entities.certifications.length === 0 ? (
            <p className="text-xs text-slate-500">
              No certifications detected. Adding relevant coursework or certifications strengthens
              fresher resumes.
            </p>
          ) : (
            <ul className="space-y-2 text-sm text-slate-700">
              {entities.certifications.map((line, i) => (
                <li key={i} className="leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display text-sm font-semibold text-[#0B192C]">
              Work &amp; Internship Experience
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {entities.experience.length} lines
            </span>
          </div>
          {entities.experience.length === 0 ? (
            <p className="text-xs text-slate-500">
              No formal employment or internship entries detected.
            </p>
          ) : (
            <ul className="space-y-2 text-sm text-slate-700">
              {entities.experience.map((line, i) => (
                <li key={i} className="leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h3 className="font-display text-sm font-semibold text-[#0B192C]">
              Projects Highlighted
            </h3>
            <span className="text-xs font-mono text-slate-400 tabular-nums">
              {entities.projects.length} lines
            </span>
          </div>
          {entities.projects.length === 0 ? (
            <p className="text-xs text-slate-500">No project descriptions detected.</p>
          ) : (
            <ul className="space-y-2 text-sm text-slate-700">
              {entities.projects.map((line, i) => (
                <li key={i} className="leading-relaxed">
                  {line}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Actionable Improvement Recommendations Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-base font-semibold text-[#0B192C]">
              Resume Improvement Recommendations
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Deterministic checks generated from actual missing sections, metrics, and role alignment.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('matching')}
            className="px-4 py-2 bg-[#0B192C] hover:bg-[#173054] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap self-start sm:self-auto cursor-pointer"
          >
            Compare with Job Description
          </button>
        </div>

        {analysis.improvementTips.length === 0 ? (
          <div className="p-8 text-center text-sm text-emerald-700 font-medium">
            All baseline structural, contact, project, and skill checks passed cleanly.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-medium text-slate-500">
                  <th className="py-3 px-6">Area</th>
                  <th className="py-3 px-4">Priority</th>
                  <th className="py-3 px-4">Observed Finding</th>
                  <th className="py-3 px-6">Recommended Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {analysis.improvementTips.map((tip, idx) => (
                  <tr key={idx}>
                    <td className="py-3.5 px-6 font-medium text-[#0B192C] whitespace-nowrap">
                      {tip.area}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`text-xs font-semibold ${
                          tip.priority === 'High'
                            ? 'text-red-700'
                            : tip.priority === 'Medium'
                              ? 'text-amber-700'
                              : 'text-slate-600'
                        }`}
                      >
                        {tip.priority}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-slate-600">{tip.finding}</td>
                    <td className="py-3.5 px-6 text-slate-800">{tip.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
