import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Wrench } from 'lucide-react';
import { StepTutorialData } from '../../types/course';

export const StepGuideBlock: React.FC<{ tutorial: StepTutorialData }> = ({ tutorial }) => {
  const [expanded, setExpanded] = useState(true);

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="flex w-full items-center justify-between gap-3 bg-slate-50 px-4 py-3 text-left hover:bg-slate-100/80 transition-colors"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0A66C2] text-white">
            <Wrench className="h-3.5 w-3.5" />
          </span>
          <div className="min-w-0">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#0A66C2]">
              零基础手把手实操教程
            </div>
            <div className="text-sm font-bold text-slate-900">{tutorial.title}</div>
          </div>
        </div>
        {expanded ? (
          <ChevronUp className="h-5 w-5 shrink-0 text-slate-400" />
        ) : (
          <ChevronDown className="h-5 w-5 shrink-0 text-slate-400" />
        )}
      </button>

      {expanded && (
        <div className="p-4 sm:p-5 space-y-4 text-sm leading-relaxed text-slate-700 border-t border-slate-200">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-[#EDF3F8]/60 p-3 border border-[#C5DCF3]">
              <div className="text-xs font-bold text-[#0A66C2] mb-1">1. 操作目的</div>
              <p className="text-xs leading-relaxed text-slate-800">{tutorial.purpose}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
              <div className="text-xs font-bold text-slate-900 mb-1">2. 操作前需要准备什么</div>
              <ul className="list-disc pl-4 space-y-0.5 text-xs text-slate-700">
                {tutorial.prerequisites.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
              <div className="text-xs font-bold text-slate-900 mb-1">3. 具体进入哪个页面</div>
              <p className="text-xs leading-relaxed">{tutorial.entryPath}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-200">
              <div className="text-xs font-bold text-slate-900 mb-1">4. 点击哪个功能</div>
              <p className="text-xs leading-relaxed">{tutorial.clickAction}</p>
            </div>
          </div>

          <div>
            <div className="text-xs font-bold text-slate-900 mb-2">
              5 &amp; 6. 关键设置含义及应该如何填写 / 选择
            </div>
            <div className="space-y-2">
              {tutorial.settingsGuide.map((s) => (
                <div
                  key={s.field}
                  className="rounded-lg border border-slate-200 bg-white p-3 text-xs space-y-1"
                >
                  <div className="font-bold text-[#0A66C2]">{s.field}</div>
                  <div className="text-slate-500">
                    <strong>代表什么：</strong>
                    {s.meaning}
                  </div>
                  <div className="text-slate-800">
                    <strong>怎么填 / 怎么选：</strong>
                    {s.howToSet}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
            <div className="text-xs font-bold text-slate-900 mb-1">7. 为什么这样设置？</div>
            <p className="text-xs leading-relaxed">{tutorial.whyThisWay}</p>
          </div>

          <div>
            <div className="text-xs font-bold text-[#B91C1C] mb-2">8. 常见错误及排查方法</div>
            <div className="space-y-2">
              {tutorial.commonErrors.map((err, i) => (
                <div
                  key={i}
                  className="rounded-lg border border-red-200/80 bg-red-50/50 p-3 text-xs space-y-1"
                >
                  <div className="font-semibold text-red-900">常见问题：{err.symptom}</div>
                  <div className="text-red-800">排查与解决：{err.fix}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
            <div className="text-xs font-bold text-[#057642] mb-1">9. 完成后应该看到什么结果</div>
            <p className="text-xs leading-relaxed text-emerald-950">{tutorial.expectedResult}</p>
          </div>
        </div>
      )}
    </div>
  );
};
