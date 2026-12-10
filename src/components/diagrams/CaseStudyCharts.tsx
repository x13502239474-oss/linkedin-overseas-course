import React from 'react';
import { CaseStudy } from '../../types/course';

export const CaseStudyCharts: React.FC<{ study: CaseStudy }> = ({ study }) => {
  const maxFunnelCount = Math.max(...study.funnelData.map((d) => d.count), 1);

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* Funnel Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900">90 天真实转化漏斗（原手册实盘数据）</h4>
          <span className="rounded bg-[#EDF3F8] px-2 py-0.5 text-[11px] font-medium text-[#0A66C2]">
            {study.code}
          </span>
        </div>
        <div className="space-y-2.5">
          {study.funnelData.map((step, idx) => {
            // Use log-adjusted visual width so small bottom numbers remain legible while staying strictly ordered
            const logRatio = Math.log10(step.count + 1) / Math.log10(maxFunnelCount + 1);
            const widthPct = Math.max(14, Math.round(logRatio * 100));
            return (
              <div key={step.stage} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-800">
                    {idx + 1}. {step.stage}
                  </span>
                  <span className="font-mono font-bold text-[#0A66C2]">
                    {step.count} {step.unit}{' '}
                    <span className="font-sans font-normal text-slate-500">({step.note})</span>
                  </span>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${widthPct}%`,
                      backgroundColor: idx === study.funnelData.length - 1 ? '#057642' : '#0A66C2',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-[11px] text-slate-500">
          注：条形长度采用对数比例显示以兼顾大基数与最终签约家数对比，所有数字均严格取自原手册第 8 章原文。
        </p>
      </div>

      {/* Budget Breakdown Chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h4 className="text-sm font-bold text-slate-900">90 天预算投入构成（{study.totalBudget}）</h4>
          <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-[#057642]">
            {study.headlineRoasOrRoi}
          </span>
        </div>

        <div className="space-y-3.5">
          {study.budgetData.map((item, idx) => {
            const colors = ['#0A66C2', '#3B82F6', '#0F172A'];
            const barColor = colors[idx % colors.length];
            return (
              <div key={item.label} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-800">{item.label}</span>
                  <span className="font-mono font-bold text-slate-900">
                    ${item.amountUsd.toLocaleString()} ({item.sharePct}%)
                  </span>
                </div>
                <div className="h-3.5 w-full overflow-hidden rounded bg-slate-100">
                  <div
                    className="h-full rounded"
                    style={{ width: `${item.sharePct}%`, backgroundColor: barColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs text-slate-600 leading-relaxed">
          <strong className="text-slate-800">结果与性质提示：</strong>
          {study.headlineOutcome}。{study.dataDisclaimer}
        </div>
      </div>
    </div>
  );
};
