import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, CheckCircle2, Circle, Clock } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { STAGES } from '../data/stages';
import { CHAPTERS } from '../data/chapters';
import { useLearningStore } from '../store/useLearningStore';
import { StageId } from '../types/course';

export const CatalogPage: React.FC = () => {
  const [stageFilter, setStageFilter] = useState<'all' | StageId>('all');
  const {
    completedChapters,
    completedSections,
    toggleChapterComplete,
    isBookmarked,
    overallProgressPct,
  } = useLearningStore();

  const visibleStages =
    stageFilter === 'all' ? STAGES : STAGES.filter((s) => s.id === stageFilter);

  return (
    <AppShell pageTitle="课程目录">
      <div className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-8 space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                四阶段 · 八大核心章节完整目录
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                严格保留《07_LinkedIn海外高客单B2B精准获客实战手册》原结构，点击任意小节直达正文与操作教程
              </p>
            </div>
            <div className="rounded-xl border border-[#C5DCF3] bg-[#EDF3F8] px-3.5 py-2 text-xs font-bold text-[#0A66C2]">
              学习完成度 {overallProgressPct}%
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStageFilter('all')}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                stageFilter === 'all'
                  ? 'bg-[#0A66C2] text-white'
                  : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              全部四阶段（8 章）
            </button>
            {STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageFilter(st.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  stageFilter === st.id
                    ? 'bg-[#0A66C2] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {visibleStages.map((stage) => {
            const stageChapters = CHAPTERS.filter((c) => c.stageId === stage.id);
            return (
              <section key={stage.id} className="space-y-3">
                <div className="px-1">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0A66C2]">
                    {stage.label}
                  </div>
                  <h2 className="text-lg font-bold text-slate-900">{stage.title}</h2>
                  <p className="text-xs text-slate-600">{stage.subtitle}</p>
                </div>

                <div className="space-y-3">
                  {stageChapters.map((ch) => {
                    const chDone = completedChapters.includes(ch.slug);
                    const chBookmarked = isBookmarked(ch.slug);
                    const doneSecCount = ch.sections.filter((s) =>
                      completedSections.includes(s.id)
                    ).length;

                    return (
                      <div
                        key={ch.slug}
                        className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500">
                              <span className="rounded bg-slate-100 px-2 py-0.5 font-medium">
                                {ch.manualPagesHint}
                              </span>
                              <span className="inline-flex items-center gap-1">
                                <Clock className="h-3 w-3" />约 {ch.readMinutes} 分钟
                              </span>
                              <span>
                                已学 {doneSecCount}/{ch.sections.length} 节
                              </span>
                              {chBookmarked && (
                                <span className="inline-flex items-center gap-0.5 text-[#0A66C2] font-medium">
                                  <Bookmark className="h-3 w-3" fill="currentColor" />
                                  已收藏
                                </span>
                              )}
                            </div>

                            <Link
                              to={`/chapter/${ch.slug}`}
                              className="mt-1.5 block text-base font-bold text-slate-900 hover:text-[#0A66C2]"
                            >
                              {ch.title}
                            </Link>
                            <p className="mt-1 text-xs leading-relaxed text-slate-600">{ch.summary}</p>
                          </div>

                          <div className="flex shrink-0 items-center gap-2">
                            <button
                              type="button"
                              onClick={() => toggleChapterComplete(ch.slug)}
                              className={`touch-target inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                                chDone
                                  ? 'border-emerald-200 bg-emerald-50 text-[#057642]'
                                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                              }`}
                            >
                              {chDone ? (
                                <CheckCircle2 className="h-4 w-4" />
                              ) : (
                                <Circle className="h-4 w-4" />
                              )}
                              <span>{chDone ? '已学完' : '标为学完'}</span>
                            </button>

                            <Link
                              to={`/chapter/${ch.slug}`}
                              className="touch-target inline-flex items-center gap-1 rounded-lg bg-[#0A66C2] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#004182]"
                            >
                              <span>进入学习</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          </div>
                        </div>

                        {/* Subsections */}
                        <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                          {ch.sections.map((sec) => {
                            const secDone = completedSections.includes(sec.id);
                            return (
                              <Link
                                key={sec.id}
                                to={`/chapter/${ch.slug}?section=${sec.id}`}
                                className="flex items-start gap-2 rounded-xl border border-slate-100 bg-slate-50/70 p-3 text-xs hover:border-[#0A66C2] hover:bg-[#EDF3F8]/40 transition-colors"
                              >
                                {secDone ? (
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#057642]" />
                                ) : (
                                  <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-300" />
                                )}
                                <div className="min-w-0">
                                  <div className="font-semibold text-slate-900">
                                    {sec.code} {sec.title}
                                  </div>
                                  <div className="mt-0.5 line-clamp-2 text-[11px] text-slate-500">
                                    {sec.summary}
                                  </div>
                                </div>
                              </Link>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
};
