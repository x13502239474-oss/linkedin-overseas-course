import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Circle,
  Star,
  Type,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { DesktopSidebar } from '../components/layout/DesktopSidebar';
import { BlockRenderer } from '../components/reader/BlockRenderer';
import { GlossaryPopover } from '../components/reader/GlossaryPopover';
import { ChapterNotesPanel } from '../components/reader/ChapterNotesPanel';
import { getAdjacentChapters, getChapterBySlug } from '../data/chapters';
import { STAGES } from '../data/stages';
import { GLOSSARY_TERMS } from '../data/glossary';
import { GlossaryTerm } from '../types/course';
import { FontSizeOption, useLearningStore } from '../store/useLearningStore';

const FONT_CLASS: Record<FontSizeOption, string> = {
  sm: 'text-[15px]',
  md: 'text-[16px]',
  lg: 'text-[17.5px]',
};

export const ChapterPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const chapter = getChapterBySlug(slug);
  const [selectedTerm, setSelectedTerm] = useState<GlossaryTerm | null>(null);

  const {
    completedChapters,
    completedSections,
    toggleChapterComplete,
    toggleSectionComplete,
    toggleBookmark,
    isBookmarked,
    toggleKeyPoint,
    isKeyPoint,
    setLastVisited,
    fontSize,
    setFontSize,
  } = useLearningStore();

  useEffect(() => {
    if (!chapter) return;
    setLastVisited({
      chapterSlug: chapter.slug,
      route: `/chapter/${chapter.slug}`,
      title: chapter.title,
    });
  }, [chapter, setLastVisited]);

  if (!chapter) {
    return (
      <AppShell pageTitle="未找到章节" showBackButton backTo="/catalog">
        <div className="mx-auto max-w-2xl px-4 py-16 text-center space-y-4">
          <h1 className="text-xl font-bold text-slate-900">未找到该课程章节</h1>
          <Link
            to="/catalog"
            className="inline-flex items-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-2.5 text-sm font-semibold text-white"
          >
            返回课程目录
          </Link>
        </div>
      </AppShell>
    );
  }

  const stage = STAGES.find((s) => s.id === chapter.stageId);
  const { prev, next } = getAdjacentChapters(chapter.slug);
  const chDone = completedChapters.includes(chapter.slug);
  const chBookmarked = isBookmarked(chapter.slug);
  const completedInChapter = chapter.sections.filter((s) =>
    completedSections.includes(s.id)
  ).length;
  const chapterPct =
    chapter.sections.length > 0
      ? Math.round((completedInChapter / chapter.sections.length) * 100)
      : 0;

  const chapterTerms = GLOSSARY_TERMS.filter((t) => t.firstChapterSlug === chapter.slug);

  return (
    <AppShell
      pageTitle={`第 ${chapter.number} 章`}
      activeChapterSlug={chapter.slug}
      showBackButton
      backTo="/catalog"
    >
      <div className="mx-auto max-w-7xl px-3 py-5 sm:px-6 lg:py-7">
        <div className="flex gap-6 items-start">
          {/* Desktop Left TOC */}
          <DesktopSidebar activeSlug={chapter.slug} />

          {/* Main Reading Column */}
          <article className="min-w-0 flex-1">
            <div className="mx-auto max-w-[760px]">
              {/* Breadcrumb & Controls */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <Link
                  to="/catalog"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A66C2] hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>返回课程目录</span>
                </Link>

                <div className="flex items-center gap-1.5">
                  <div
                    className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 text-xs"
                    aria-label="正文字号调节"
                  >
                    <Type className="mx-1.5 h-3.5 w-3.5 text-slate-400" />
                    {(['sm', 'md', 'lg'] as FontSizeOption[]).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setFontSize(sz)}
                        className={`rounded px-2 py-1 text-[11px] font-semibold ${
                          fontSize === sz
                            ? 'bg-[#0A66C2] text-white'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        {sz === 'sm' ? '小' : sz === 'md' ? '中' : '大'}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      toggleBookmark({
                        id: chapter.slug,
                        type: 'chapter',
                        title: chapter.title,
                        subtitle: chapter.subtitle,
                        route: `/chapter/${chapter.slug}`,
                      })
                    }
                    className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                      chBookmarked
                        ? 'border-[#0A66C2] bg-[#EDF3F8] text-[#0A66C2]'
                        : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                    }`}
                  >
                    <Bookmark className="h-3.5 w-3.5" fill={chBookmarked ? 'currentColor' : 'none'} />
                    <span>{chBookmarked ? '已收藏' : '收藏'}</span>
                  </button>
                </div>
              </div>

              {/* Chapter Header Card */}
              <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded bg-[#EDF3F8] px-2.5 py-0.5 font-bold text-[#0A66C2]">
                    {stage?.label} · {stage?.title.split('——')[0]}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 text-slate-600">
                    {chapter.manualPagesHint}
                  </span>
                  <span className="text-slate-400">预计阅读 {chapter.readMinutes} 分钟</span>
                </div>

                <h1 className="mt-3 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl leading-snug">
                  {chapter.title}
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{chapter.subtitle}</p>

                {/* Objectives */}
                <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-3.5">
                  <div className="text-xs font-bold text-slate-900 mb-1.5">本章核心学习目标</div>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {chapter.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A66C2]" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Chapter Glossary Quick Chips */}
                {chapterTerms.length > 0 && (
                  <div className="mt-4">
                    <div className="mb-1.5 text-[11px] font-bold text-slate-500">
                      本章核心术语入口（也可在正文中点击蓝色虚线词直接弹出解释）：
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {chapterTerms.map((term) => (
                        <button
                          key={term.id}
                          type="button"
                          onClick={() => setSelectedTerm(term)}
                          className="rounded-full border border-[#C5DCF3] bg-[#F0F6FC] px-2.5 py-1 text-[11px] font-semibold text-[#0A66C2] hover:bg-[#EDF3F8]"
                        >
                          {term.term} · {term.chineseName}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Chapter Progress Bar */}
                <div className="mt-5 border-t border-slate-100 pt-3.5">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-semibold text-slate-700">
                      本章阅读进度：{completedInChapter}/{chapter.sections.length} 节 ({chapterPct}%)
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleChapterComplete(chapter.slug)}
                      className={`inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold ${
                        chDone
                          ? 'bg-emerald-50 text-[#057642]'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {chDone ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Circle className="h-3.5 w-3.5" />
                      )}
                      <span>{chDone ? '本章已学完' : '整章标为学完'}</span>
                    </button>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-[#057642] transition-all duration-300"
                      style={{ width: `${chapterPct}%` }}
                    />
                  </div>
                </div>
              </header>

              {/* Sections */}
              <div className={`mt-5 space-y-6 ${FONT_CLASS[fontSize]}`}>
                {chapter.sections.map((section) => {
                  const secDone = completedSections.includes(section.id);
                  const secKeyPoint = isKeyPoint(section.id);
                  const secBookmarked = isBookmarked(section.id);

                  return (
                    <section
                      key={section.id}
                      id={section.id}
                      className="section-anchor rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
                    >
                      <div className="mb-4 flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3.5">
                        <div className="min-w-0 flex-1">
                          <div className="text-xs font-bold text-[#0A66C2]">
                            第 {section.code} 节
                          </div>
                          <h2 className="mt-0.5 text-lg font-extrabold text-slate-900 sm:text-xl">
                            {section.title}
                          </h2>
                          <p className="mt-1 text-xs text-slate-500">{section.summary}</p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => toggleKeyPoint(section.id)}
                            className={`touch-target inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors ${
                              secKeyPoint
                                ? 'border-amber-300 bg-amber-50 text-[#B45309]'
                                : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                            }`}
                            title="标记为重点小节"
                          >
                            <Star className="h-3.5 w-3.5" fill={secKeyPoint ? 'currentColor' : 'none'} />
                            <span className="hidden sm:inline">{secKeyPoint ? '重点' : '标重点'}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              toggleBookmark({
                                id: section.id,
                                type: 'section',
                                title: `${section.code} ${section.title}`,
                                subtitle: chapter.title,
                                route: `/chapter/${chapter.slug}?section=${section.id}`,
                                targetId: section.id,
                              })
                            }
                            className={`touch-target inline-flex items-center justify-center rounded-lg border px-2.5 py-1 text-xs transition-colors ${
                              secBookmarked
                                ? 'border-[#0A66C2] bg-[#EDF3F8] text-[#0A66C2]'
                                : 'border-slate-200 bg-white text-slate-500 hover:bg-slate-50'
                            }`}
                            title="收藏本节"
                          >
                            <Bookmark
                              className="h-3.5 w-3.5"
                              fill={secBookmarked ? 'currentColor' : 'none'}
                            />
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleSectionComplete(section.id)}
                            className={`touch-target inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
                              secDone
                                ? 'border-emerald-200 bg-emerald-50 text-[#057642]'
                                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                            }`}
                          >
                            {secDone ? (
                              <CheckCircle2 className="h-3.5 w-3.5" />
                            ) : (
                              <Circle className="h-3.5 w-3.5" />
                            )}
                            <span>{secDone ? '已学' : '打卡'}</span>
                          </button>
                        </div>
                      </div>

                      <div className="space-y-4">
                        {section.blocks.map((block, bIdx) => (
                          <BlockRenderer
                            key={`${section.id}-blk-${bIdx}`}
                            block={block}
                            onSelectTerm={setSelectedTerm}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>

              {/* Notes Panel */}
              <ChapterNotesPanel chapterSlug={chapter.slug} chapterTitle={chapter.title} />

              {/* Chapter Completion & Prev / Next Nav */}
              <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="text-sm font-bold text-slate-900">学完本章了吗？</div>
                    <div className="text-xs text-slate-500">
                      点击标记学完以更新你的本地学习进度，并继续下一章。
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleChapterComplete(chapter.slug)}
                    className={`touch-target inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                      chDone
                        ? 'bg-[#057642] text-white'
                        : 'bg-[#0A66C2] text-white hover:bg-[#004182]'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{chDone ? '已完成本章' : '标记本章已学完'}</span>
                  </button>
                </div>

                <div className="grid gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                  {prev ? (
                    <Link
                      to={`/chapter/${prev.slug}`}
                      className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 text-left hover:border-[#0A66C2] hover:bg-[#EDF3F8]/40 transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0 text-slate-400" />
                      <div className="min-w-0">
                        <div className="text-[11px] text-slate-400">上一章</div>
                        <div className="truncate text-xs font-bold text-slate-800">{prev.title}</div>
                      </div>
                    </Link>
                  ) : (
                    <Link
                      to="/catalog"
                      className="flex items-center gap-2 rounded-xl border border-slate-200 p-3 text-left hover:border-[#0A66C2] transition-colors"
                    >
                      <ArrowLeft className="h-4 w-4 shrink-0 text-slate-400" />
                      <div className="text-xs font-bold text-slate-700">返回课程总目录</div>
                    </Link>
                  )}

                  {next ? (
                    <Link
                      to={`/chapter/${next.slug}`}
                      className="flex items-center justify-between gap-2 rounded-xl border border-[#C5DCF3] bg-[#F0F6FC] p-3 text-right hover:border-[#0A66C2] transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] text-[#0A66C2]">下一章</div>
                        <div className="truncate text-xs font-bold text-slate-900">{next.title}</div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#0A66C2]" />
                    </Link>
                  ) : (
                    <Link
                      to="/cases"
                      className="flex items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-right hover:border-emerald-400 transition-colors"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="text-[11px] text-[#057642]">全书学完 · 进阶复盘</div>
                        <div className="truncate text-xs font-bold text-slate-900">
                          前往 90 天双案例复盘专区
                        </div>
                      </div>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[#057642]" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>

      <GlossaryPopover term={selectedTerm} onClose={() => setSelectedTerm(null)} />
    </AppShell>
  );
};
