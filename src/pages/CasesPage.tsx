import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, CheckCircle2, HelpCircle, ShieldAlert } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { CASE_STUDIES } from '../data/cases';
import { CaseStudyCharts } from '../components/diagrams/CaseStudyCharts';
import { useLearningStore } from '../store/useLearningStore';

export const CasesPage: React.FC = () => {
  const [selectedId, setSelectedId] = useState<'case-a' | 'case-b'>('case-a');
  const [activePhaseIdx, setActivePhaseIdx] = useState<number>(0);
  const { toggleBookmark, isBookmarked } = useLearningStore();

  const study = CASE_STUDIES.find((c) => c.id === selectedId) ?? CASE_STUDIES[0];
  const bookmarked = isBookmarked(study.id);

  return (
    <AppShell pageTitle="90 天实战案例复盘">
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-6 sm:py-8 space-y-6">
        {/* Top Switcher & Summary */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="rounded bg-[#EDF3F8] px-2.5 py-0.5 text-[11px] font-bold text-[#0A66C2]">
                第 8 章 · 双模式 90 天实盘全复盘
              </span>
              <h1 className="mt-1.5 text-xl font-extrabold text-slate-900 sm:text-2xl">
                苏州 CNC 机加工厂 vs 深圳工商业光伏储能厂
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                完整拆解两家中国制造企业 90 天内的真实预算、每日主动开发与广告动作、阶段产出数据及最终签约复盘。
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  id: study.id,
                  type: 'case',
                  title: `${study.code}：${study.title}`,
                  subtitle: study.headlineOutcome,
                  route: `/cases?section=${study.id}`,
                  targetId: study.id,
                })
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                bookmarked
                  ? 'border-[#0A66C2] bg-[#EDF3F8] text-[#0A66C2]'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={bookmarked ? 'currentColor' : 'none'} />
              <span>{bookmarked ? '已收藏本案例' : '收藏本案例'}</span>
            </button>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {CASE_STUDIES.map((cs) => {
              const active = cs.id === selectedId;
              return (
                <button
                  key={cs.id}
                  id={cs.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(cs.id);
                    setActivePhaseIdx(0);
                  }}
                  className={`section-anchor rounded-xl border p-4 text-left transition-colors ${
                    active
                      ? 'border-[#0A66C2] bg-[#EDF3F8]/70 shadow-xs'
                      : 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-white px-2 py-0.5 text-[11px] font-bold text-[#0A66C2] border border-[#C5DCF3]">
                      {cs.code} · {cs.modeTag}
                    </span>
                    <span className="text-xs font-bold text-[#057642]">{cs.headlineRoasOrRoi}</span>
                  </div>
                  <div className="mt-2 text-sm font-bold text-slate-900">{cs.title}</div>
                  <div className="mt-1 text-xs text-slate-600">{cs.headlineOutcome}</div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Overview & Disclaimer */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-900">
              {study.code}：{study.title}
            </h2>
            <Link
              to={`/chapter/${study.chapterSlug}?section=${study.sectionId}`}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A66C2] hover:underline"
            >
              <span>查看原章阅读排版</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <div className="font-bold text-slate-500 mb-1">企业背景</div>
              <p className="leading-relaxed text-slate-800">{study.background}</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100">
              <div className="font-bold text-slate-500 mb-1">目标客户画像</div>
              <p className="leading-relaxed text-slate-800">{study.targetAudience}</p>
            </div>
            <div className="rounded-xl bg-[#F0F6FC] p-3.5 border border-[#C5DCF3]">
              <div className="font-bold text-[#0A66C2] mb-1">90 天投入与最终成果</div>
              <p className="font-semibold text-slate-900">{study.totalBudget}</p>
              <p className="mt-1 font-bold text-[#057642]">{study.headlineOutcome}</p>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50/70 p-3 text-xs leading-relaxed text-amber-950">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" />
            <span>{study.dataDisclaimer}</span>
          </div>
        </section>

        {/* Visual Funnel & Budget Charts */}
        <CaseStudyCharts study={study} />

        {/* Interactive Phase Timeline */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">按时间阶段拆解 90 天执行动作</h3>
            <p className="text-xs text-slate-500">点击下方任意阶段卡片，切换查看该周期的预算配置、具体动作与数据结果</p>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {study.phases.map((phase, idx) => {
              const active = idx === activePhaseIdx;
              return (
                <button
                  key={phase.phaseTitle}
                  type="button"
                  onClick={() => setActivePhaseIdx(idx)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[#0A66C2] bg-[#EDF3F8]'
                      : 'border-slate-200 bg-slate-50 hover:bg-slate-100/80'
                  }`}
                >
                  <div className="text-[11px] font-bold text-[#0A66C2]">{phase.days}</div>
                  <div className="mt-0.5 text-sm font-bold text-slate-900">{phase.phaseTitle}</div>
                </button>
              );
            })}
          </div>

          {(() => {
            const phase = study.phases[activePhaseIdx] ?? study.phases[0];
            return (
              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-slate-900">{phase.phaseTitle}</h4>
                  <span className="rounded bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 border border-slate-200">
                    {phase.costAndSetup}
                  </span>
                </div>

                <div className="grid gap-2 sm:grid-cols-4">
                  {phase.metricsSnapshot.map((snap) => (
                    <div
                      key={snap.label}
                      className="rounded-lg border border-slate-200 bg-white p-2.5 text-center"
                    >
                      <div className="text-[11px] text-slate-500">{snap.label}</div>
                      <div className="mt-0.5 text-sm font-extrabold text-[#0A66C2]">
                        {snap.value}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-bold text-slate-900">关键执行动作：</div>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700">
                    {phase.keyActions.map((act) => (
                      <li key={act} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0A66C2]" />
                        <span>{act}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3 text-xs leading-relaxed text-emerald-950">
                  <strong>阶段产出与复盘：</strong>
                  {phase.resultsAndReview}
                </div>
              </div>
            );
          })()}
        </section>

        {/* 12-Dimension Beginner Breakdown */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="h-4.5 w-4.5 text-[#0A66C2]" />
            <h3 className="text-base font-bold text-slate-900">
              {study.code} · 新手必看 12 维深度拆解（含可借鉴做法与边界限制）
            </h3>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {study.breakdown12.map((item) => {
              const isWarning = item.index === 12;
              return (
                <div
                  key={item.index}
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed ${
                    isWarning
                      ? 'border-red-200 bg-red-50/50'
                      : item.index === 11
                      ? 'border-emerald-200 bg-emerald-50/50'
                      : 'border-slate-200 bg-slate-50/50'
                  }`}
                >
                  <div className="font-bold text-slate-900 mb-1">
                    {item.index}. {item.question}
                  </div>
                  <p className="text-slate-700">{item.answer}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </AppShell>
  );
};
