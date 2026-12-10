import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Briefcase,
  CheckCircle2,
  CheckSquare,
  Compass,
  MessageSquareQuote,
  PlayCircle,
  ShieldCheck,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { COURSE_META } from '../data/courseMeta';
import { STAGES } from '../data/stages';
import { CHAPTERS } from '../data/chapters';
import { COURSE_STATS } from '../data/courseIndex';
import { useLearningStore } from '../store/useLearningStore';

export const HomePage: React.FC = () => {
  const {
    overallProgressPct,
    checklistProgressPct,
    completedChapters,
    lastVisited,
  } = useLearningStore();

  const continueTarget = lastVisited?.route ?? '/chapter/ch-01';
  const continueTitle = lastVisited?.title ?? '第 1 章：LinkedIn 获客底层逻辑、客单价生死线与双轮模型';

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8 space-y-6">
        {/* Hero Banner */}
        <section className="rounded-2xl border border-[#C5DCF3] bg-white p-5 sm:p-8 shadow-xs">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#0A66C2]">
            <span className="rounded bg-[#EDF3F8] px-2.5 py-1">{COURSE_META.seriesTag}</span>
            <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2.5 py-1 text-[#057642]">
              <ShieldCheck className="h-3.5 w-3.5" />
              全 18 页原手册保真转化 · 含 2025/2026 规则核实
            </span>
          </div>

          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl leading-snug">
            {COURSE_META.title}
          </h1>
          <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base">
            {COURSE_META.subtitle}
          </p>
          <p className="mt-1.5 text-xs text-slate-500">{COURSE_META.description}</p>

          {/* Continue & Progress Bar */}
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-800">
                  当前学习进度：{overallProgressPct}%（已完成 {completedChapters.length}/{COURSE_STATS.chapterCount} 章）
                </span>
                <span className="text-slate-500">实战清单 {checklistProgressPct}%</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#0A66C2] transition-all duration-300"
                  style={{ width: `${overallProgressPct}%` }}
                />
              </div>
              <div className="truncate text-xs text-slate-600">
                {lastVisited ? '上次学到：' : '推荐起点：'}
                <strong className="text-slate-900">{continueTitle}</strong>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap gap-2">
              <Link
                to={continueTarget}
                className="touch-target inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A66C2] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#004182] transition-colors"
              >
                <PlayCircle className="h-4 w-4" />
                <span>{lastVisited ? '继续上次学习' : '从第 1 章开始'}</span>
              </Link>
              <Link
                to="/catalog"
                className="touch-target inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:border-[#0A66C2] hover:text-[#0A66C2] transition-colors"
              >
                <BookOpen className="h-4 w-4" />
                <span>查看完整目录</span>
              </Link>
            </div>
          </div>

          {/* Audience & Outcomes */}
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-bold text-slate-900 mb-2.5">适合哪些人学习？</h2>
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700">
                {COURSE_META.targetAudience.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0A66C2]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 rounded-lg bg-[#F0F6FC] p-2.5 text-xs text-slate-700">
                <strong className="text-[#0A66C2]">最佳客单价建议：</strong>
                {COURSE_META.bestOrderValue}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <h2 className="text-sm font-bold text-slate-900 mb-2.5">学完能够独立完成的实战能力</h2>
              <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700">
                {COURSE_META.learningOutcomes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#057642]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Quick Toolboxes */}
        <section aria-label="专项学习工具入口">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">五大实战辅助工具箱</h2>
            <span className="text-xs text-slate-500">均源自原手册真实内容与数据</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            <Link
              to="/templates"
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#0A66C2] transition-colors"
            >
              <MessageSquareQuote className="h-5 w-5 text-[#0A66C2]" />
              <div className="mt-2 text-sm font-bold text-slate-900">英文话术工具箱</div>
              <div className="mt-1 text-xs text-slate-500">
                {COURSE_STATS.templateCount} 套原文模板 · 支持变量替换与一键复制
              </div>
            </Link>

            <Link
              to="/metrics"
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#0A66C2] transition-colors"
            >
              <BarChart3 className="h-5 w-5 text-[#0A66C2]" />
              <div className="mt-2 text-sm font-bold text-slate-900">数据指标与诊断</div>
              <div className="mt-1 text-xs text-slate-500">
                客单价匹配器 · {COURSE_STATS.metricCount} 项指标 · 诊断矩阵
              </div>
            </Link>

            <Link
              to="/cases"
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#0A66C2] transition-colors"
            >
              <Briefcase className="h-5 w-5 text-[#0A66C2]" />
              <div className="mt-2 text-sm font-bold text-slate-900">90 天实盘案例专区</div>
              <div className="mt-1 text-xs text-slate-500">
                苏州 CNC ($32万) &amp; 深圳储能 (30.8x) 漏斗拆解
              </div>
            </Link>

            <Link
              to="/checklist"
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#0A66C2] transition-colors"
            >
              <CheckSquare className="h-5 w-5 text-[#057642]" />
              <div className="mt-2 text-sm font-bold text-slate-900">实战操作清单</div>
              <div className="mt-1 text-xs text-slate-500">
                {COURSE_STATS.checklistCount} 项可执行自检 · 自动保存勾选进度
              </div>
            </Link>

            <Link
              to="/hub"
              className="rounded-xl border border-slate-200 bg-white p-4 hover:border-[#0A66C2] transition-colors"
            >
              <Compass className="h-5 w-5 text-[#0A66C2]" />
              <div className="mt-2 text-sm font-bold text-slate-900">术语词典与笔记</div>
              <div className="mt-1 text-xs text-slate-500">
                {COURSE_STATS.glossaryCount} 条零基础术语 · 收藏与学习笔记导出
              </div>
            </Link>
          </div>
        </section>

        {/* Four-Stage Real Course Structure */}
        <section aria-label="四阶段八大核心章节">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">
              原手册四阶段 · 八大核心章节课程体系
            </h2>
            <span className="text-xs text-slate-500">
              共 {COURSE_STATS.chapterCount} 章 · {COURSE_STATS.sectionCount} 个小节 · 约 {COURSE_STATS.totalReadMinutes} 分钟系统学完
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {STAGES.map((stage) => {
              const stageChapters = CHAPTERS.filter((c) => c.stageId === stage.id);
              return (
                <div
                  key={stage.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded bg-[#EDF3F8] px-2.5 py-0.5 text-xs font-bold text-[#0A66C2]">
                        {stage.label}
                      </span>
                      <span className="text-xs text-slate-400">
                        包含第 {stageChapters.map((c) => c.number).join('、')} 章
                      </span>
                    </div>
                    <h3 className="mt-2.5 text-base font-bold text-slate-900">{stage.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">{stage.deliverySummary}</p>

                    <div className="mt-4 space-y-2">
                      {stageChapters.map((ch) => {
                        const done = completedChapters.includes(ch.slug);
                        return (
                          <Link
                            key={ch.slug}
                            to={`/chapter/${ch.slug}`}
                            className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-3 hover:border-[#0A66C2] hover:bg-[#F0F6FC]/60 transition-colors"
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-[#0A66C2]">
                                {done && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#057642]" />}
                                <span>{ch.title}</span>
                              </div>
                              <div className="mt-1 text-[11px] text-slate-500 line-clamp-1">
                                {ch.sections.map((s) => `${s.code} ${s.title}`).join(' · ')}
                              </div>
                            </div>
                            <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#0A66C2]" />
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
};
