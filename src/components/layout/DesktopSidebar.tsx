import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2, Circle } from 'lucide-react';
import { STAGES } from '../../data/stages';
import { CHAPTERS } from '../../data/chapters';
import { useLearningStore } from '../../store/useLearningStore';

export const DesktopSidebar: React.FC<{ activeSlug?: string }> = ({ activeSlug }) => {
  const { completedChapters, completedSections } = useLearningStore();
  const location = useLocation();
  const currentSection = new URLSearchParams(location.search).get('section');

  return (
    <aside className="hidden lg:block lg:w-72 lg:shrink-0">
      <div className="sticky top-[4.5rem] max-h-[calc(100vh-5.5rem)] overflow-y-auto clean-scroll rounded-xl border border-slate-200 bg-white p-4">
        <div className="mb-3 flex items-center justify-between border-b border-slate-100 pb-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            四阶段课程目录
          </span>
          <Link to="/catalog" className="text-xs font-medium text-[#0A66C2] hover:underline">
            全览
          </Link>
        </div>

        <div className="space-y-4">
          {STAGES.map((stage) => {
            const stageChapters = CHAPTERS.filter((c) => c.stageId === stage.id);
            return (
              <div key={stage.id}>
                <div className="mb-1.5 text-[11px] font-bold uppercase tracking-wide text-[#0A66C2]">
                  {stage.label} · {stage.title.split('——')[0]}
                </div>
                <div className="space-y-1">
                  {stageChapters.map((ch) => {
                    const isActive = ch.slug === activeSlug;
                    const isDone = completedChapters.includes(ch.slug);
                    return (
                      <div key={ch.slug}>
                        <Link
                          to={`/chapter/${ch.slug}`}
                          className={`flex items-start gap-2 rounded-lg px-2.5 py-2 text-xs leading-snug transition-colors ${
                            isActive
                              ? 'bg-[#EDF3F8] font-semibold text-[#0A66C2]'
                              : 'text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#057642]" />
                          ) : (
                            <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300" />
                          )}
                          <span>{ch.title}</span>
                        </Link>

                        {isActive && (
                          <div className="mt-1 ml-5 space-y-0.5 border-l border-slate-200 pl-2.5">
                            {ch.sections.map((sec) => {
                              const secDone = completedSections.includes(sec.id);
                              const secActive = currentSection === sec.id;
                              return (
                                <Link
                                  key={sec.id}
                                  to={`/chapter/${ch.slug}?section=${sec.id}`}
                                  className={`flex items-start gap-1.5 rounded px-2 py-1.5 text-[11px] leading-snug transition-colors ${
                                    secActive
                                      ? 'bg-slate-100 font-semibold text-[#0A66C2]'
                                      : 'text-slate-600 hover:text-slate-900'
                                  }`}
                                >
                                  <span
                                    className={`mt-1 h-1.5 w-1.5 shrink-0 rounded-full ${
                                      secDone ? 'bg-[#057642]' : 'bg-slate-300'
                                    }`}
                                  />
                                  <span>
                                    {sec.code} {sec.title}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
};
