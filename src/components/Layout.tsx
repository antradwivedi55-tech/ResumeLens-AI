import {
  BarChart3,
  BookOpen,
  Briefcase,
  FileSearch,
  FileUp,
  GitCompare,
  LayoutDashboard,
  Menu,
  X,
} from 'lucide-react';
import React, { useState } from 'react';
import type { NavPage, ResumeAnalysisResult } from '../../shared/types.ts';

interface LayoutProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  activeAnalysis: ResumeAnalysisResult | null;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: NavPage; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: LayoutDashboard },
  { id: 'upload', label: 'Upload Resume', icon: FileUp },
  { id: 'analysis', label: 'Resume Analysis', icon: FileSearch },
  { id: 'matching', label: 'Job Matching', icon: GitCompare },
  { id: 'skill-gap', label: 'Skill Gap Analysis', icon: BarChart3 },
  { id: 'recommendations', label: 'Job Recommendations', icon: Briefcase },
  { id: 'about', label: 'About Project', icon: BookOpen },
];

const PAGE_TITLES: Record<NavPage, string> = {
  home: 'Overview Dashboard',
  upload: 'Upload Resume',
  analysis: 'Resume Analysis',
  matching: 'Job Description Matching',
  'skill-gap': 'Skill Gap Analysis',
  recommendations: 'Job Role Recommendations',
  about: 'About Project & BCA Guide',
};

export function Layout({
  currentPage,
  onNavigate,
  activeAnalysis,
  children,
}: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (page: NavPage) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex">
      {/* Desktop Deep Navy Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-[#0B192C] text-white border-r border-[#162B4D] z-30">
        <div className="h-16 px-6 flex items-center border-b border-white/10">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded"
          >
            ResumeLens AI
          </button>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                  active
                    ? 'bg-[#173054] text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-slate-400'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-white/10">
          {activeAnalysis ? (
            <div className="space-y-1.5">
              <p className="text-xs text-slate-400">Active Resume</p>
              <p className="text-sm font-medium text-white truncate">
                {activeAnalysis.entities.candidateName}
              </p>
              <p className="text-xs text-slate-400 font-mono tabular-nums">
                {activeAnalysis.technicalSkillCount} tech · {activeAnalysis.completenessScore}% score
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              <p className="text-xs text-slate-400">No resume loaded</p>
              <button
                type="button"
                onClick={() => handleSelect('upload')}
                className="text-xs font-medium text-slate-200 underline underline-offset-4 hover:text-white cursor-pointer"
              >
                Upload or try a sample
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#0B192C]/60"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative w-64 max-w-[80vw] bg-[#0B192C] text-white flex flex-col h-full shadow-xl">
            <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
              <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
                ResumeLens AI
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="p-2 text-slate-300 hover:text-white rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap text-left ${
                      active
                        ? 'bg-[#173054] text-white'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <header className="sticky top-0 z-20 h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 -ml-2 text-slate-600 hover:text-[#0B192C] rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="text-slate-400 hidden sm:inline whitespace-nowrap">
                ResumeLens
              </span>
              <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
                /
              </span>
              <h1 className="font-display font-semibold text-[#0B192C] truncate">
                {PAGE_TITLES[currentPage]}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            {activeAnalysis && (
              <div className="hidden md:flex items-center gap-2 text-xs text-slate-500 whitespace-nowrap">
                <span className="font-medium text-slate-700 max-w-[160px] truncate">
                  {activeAnalysis.entities.candidateName}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  Top Fit: {activeAnalysis.recommendations[0]?.roleTitle} ({activeAnalysis.recommendations[0]?.fitScore}%)
                </span>
              </div>
            )}

            <button
              type="button"
              onClick={() => handleSelect(currentPage === 'upload' ? 'matching' : 'upload')}
              className="px-4 py-2 bg-[#0B192C] hover:bg-[#173054] text-white text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
            >
              {currentPage === 'upload' ? 'Match Job Description' : 'Analyze Resume'}
            </button>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-8 py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
