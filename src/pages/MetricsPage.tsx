import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, ArrowUpRight, Calculator, CheckCircle2 } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { DIAGNOSTIC_MATRIX, LTV_TIERS, METRICS_GUIDE } from '../data/metrics';
import { MetricItem } from '../types/course';

export const MetricsPage: React.FC = () => {
  const [selectedLtvId, setSelectedLtvId] = useState<string>('ltv-high');
  const [suggestedLow, setSuggestedLow] = useState<string>('8');
  const [channelFilter, setChannelFilter] = useState<'全部' | MetricItem['channel']>('全部');
  const [selectedDiagId, setSelectedDiagId] = useState<string>(DIAGNOSTIC_MATRIX[0].id);

  const activeTier = LTV_TIERS.find((t) => t.id === selectedLtvId) ?? LTV_TIERS[2];
  const lowNum = Number(suggestedLow);
  const bid15 = Number.isFinite(lowNum) && lowNum > 0 ? (lowNum * 0.85).toFixed(1) : '—';
  const bid20 = Number.isFinite(lowNum) && lowNum > 0 ? (lowNum * 0.8).toFixed(1) : '—';

  const visibleMetrics =
    channelFilter === '全部'
      ? METRICS_GUIDE
      : METRICS_GUIDE.filter((m) => m.channel === channelFilter);

  const activeDiag = DIAGNOSTIC_MATRIX.find((d) => d.id === selectedDiagId) ?? DIAGNOSTIC_MATRIX[0];

  return (
    <AppShell pageTitle="数据指标与诊断">
      <div className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-8 space-y-6">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
            B2B 数据指标精讲与诊断矩阵
          </h1>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            将原手册第 1.2 节客单价生死线、第 6.2 节手动出价省钱公式与第 7.1 节双维度数据诊断矩阵转化为交互式学习工具。所有基准区间均标明为原手册经验参考值，不可视为行业唯一硬标准。
          </p>
        </div>

        {/* 1. LTV Strategy Matcher */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded bg-[#EDF3F8] px-2 py-0.5 text-[11px] font-bold text-[#0A66C2]">
              第 1.2 节互动模型
            </span>
            <h2 className="mt-1.5 text-base font-bold text-slate-900">
              客单价生死线战略匹配器（算清客单价再决定投不投广告）
            </h2>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-3">
            {LTV_TIERS.map((tier) => {
              const active = tier.id === selectedLtvId;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedLtvId(tier.id)}
                  className={`rounded-xl border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[#0A66C2] bg-[#EDF3F8]/70'
                      : 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold text-[#0A66C2]">{tier.ltvRange}</div>
                  <div className="mt-1 text-sm font-bold text-slate-900">{tier.label}</div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-[#C5DCF3] bg-[#F0F6FC] p-4 space-y-2 text-xs leading-relaxed">
            <div className="text-sm font-bold text-slate-900">
              推荐策略：{activeTier.label} — {activeTier.strategy}
            </div>
            <p className="text-slate-700">{activeTier.executionAndBudget}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeTier.suitableFor.map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-[#C5DCF3] bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-700"
                >
                  适用：{s}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 2. Manual Bidding Quick Helper */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Calculator className="h-4.5 w-4.5 text-[#0A66C2]" />
            <h2 className="text-base font-bold text-slate-900">
              第 6.2 节 Manual CPC 起步出价参考测算器
            </h2>
          </div>
          <p className="text-xs text-slate-600">
            输入 Campaign Manager 界面给出的建议区间<strong>下限</strong>（例如系统建议 $8–$14 时输入 8），按原手册“下限再低 15%–20%”公式计算起投出价，跑 48 小时后再微调 +$0.5。
          </p>
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
            <label className="text-xs font-semibold text-slate-700">
              系统建议区间下限（USD）：
              <input
                type="number"
                min="1"
                step="0.5"
                value={suggestedLow}
                onChange={(e) => setSuggestedLow(e.target.value)}
                className="ml-2 w-24 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 font-mono text-sm font-bold text-slate-900 focus:border-[#0A66C2] focus:outline-none"
              />
            </label>
            <div className="text-xs text-slate-700">
              建议起投 Manual CPC（降 15%–20%）：
              <strong className="ml-1.5 font-mono text-base text-[#0A66C2]">
                ${bid20} – ${bid15}
              </strong>
              <span className="ml-2 text-[11px] text-slate-500">（若受众太窄触发系统 Bid floor 提示，则按系统最低可填值起投）</span>
            </div>
          </div>
        </section>

        {/* 3. Interactive Diagnostic Matrix */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-[#B45309]">
              第 7.1 节双维度数据诊断矩阵
            </span>
            <h2 className="mt-1.5 text-base font-bold text-slate-900">
              每周排查交互诊断台（点击出现异常的指标查看病根与止损动作）
            </h2>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {DIAGNOSTIC_MATRIX.map((row) => {
              const active = row.id === selectedDiagId;
              return (
                <button
                  key={row.id}
                  type="button"
                  onClick={() => setSelectedDiagId(row.id)}
                  id={row.id}
                  className={`section-anchor rounded-xl border p-3 text-left transition-colors ${
                    active
                      ? 'border-[#0A66C2] bg-[#EDF3F8]/70'
                      : 'border-slate-200 bg-slate-50/70 hover:border-slate-300'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{row.channelMetric}</div>
                  <div className="mt-1 text-[11px] font-semibold text-[#057642]">
                    健康参考：{row.healthyBenchmark}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="rounded-xl border border-red-200/80 bg-red-50/60 p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#B91C1C]">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>异常病根定位与立即可执行的修复动作：{activeDiag.channelMetric}</span>
            </div>
            <p className="text-xs leading-relaxed text-red-950">{activeDiag.rootCauseAndFix}</p>
            <div className="flex items-center justify-between pt-1 text-[11px]">
              <span className="text-emerald-800 font-semibold inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                原手册健康参考：{activeDiag.healthyBenchmark}
              </span>
              <Link
                to={`/chapter/${activeDiag.chapterSlug}?section=${activeDiag.sectionId}`}
                className="inline-flex items-center gap-1 font-semibold text-[#0A66C2] hover:underline"
              >
                <span>回第 7 章查看详情</span>
                <ArrowUpRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. 10 Core Metrics Deep Dive */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-bold text-slate-900">10 大核心指标零基础精讲</h2>
            <div className="flex flex-wrap gap-1.5">
              {(['全部', '主动开发', '付费广告', '账号健康与成交'] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannelFilter(ch)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    channelFilter === ch
                      ? 'bg-[#0A66C2] text-white'
                      : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {visibleMetrics.map((m) => (
              <div
                key={m.id}
                id={m.id}
                className="section-anchor rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="rounded bg-[#EDF3F8] px-2 py-0.5 text-[10px] font-bold text-[#0A66C2]">
                      {m.channel}
                    </span>
                    <h3 className="mt-1 text-sm font-bold text-slate-900">
                      {m.name} ({m.englishCode})
                    </h3>
                  </div>
                  <Link
                    to={`/chapter/${m.chapterSlug}?section=${m.sectionId}`}
                    className="shrink-0 text-[11px] font-semibold text-[#0A66C2] hover:underline"
                  >
                    出处
                  </Link>
                </div>

                <div className="space-y-1.5 text-xs leading-relaxed text-slate-700">
                  <p>
                    <strong className="text-slate-900">代表什么：</strong>
                    {m.whatItMeans}
                  </p>
                  <p>
                    <strong className="text-slate-900">如何计算/查看：</strong>
                    {m.howToCheckOrCalc}
                  </p>
                  <p>
                    <strong className="text-slate-900">何时关注：</strong>
                    {m.whenToWatch}
                  </p>
                  <div className="rounded-lg bg-slate-50 p-2.5 border border-slate-100">
                    <strong className="text-[#0A66C2]">原手册参考范围：</strong>
                    {m.manualRefRange}
                  </div>
                  <div className="rounded-lg bg-amber-50/60 p-2.5 border border-amber-200/70 text-amber-950">
                    <strong>异常怎么排查：</strong>
                    {m.troubleshooting}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </AppShell>
  );
};
