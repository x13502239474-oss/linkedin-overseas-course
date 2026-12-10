import React from 'react';
import { GlossaryTerm } from '../../types/course';
import { TermText } from './TermText';

interface ResponsiveTableProps {
  title: string;
  headers: string[];
  rows: string[][];
  dataBadge?: 'manual-ref' | 'official' | 'case-data';
  footnote?: string;
  onSelectTerm: (term: GlossaryTerm) => void;
}

const BADGE_MAP = {
  'manual-ref': { text: '原手册参考表格', cls: 'bg-[#EDF3F8] text-[#0A66C2]' },
  official: { text: '官方公开标准', cls: 'bg-emerald-50 text-[#057642]' },
  'case-data': { text: '原手册实盘个案数据', cls: 'bg-amber-50 text-[#B45309]' },
};

export const ResponsiveTable: React.FC<ResponsiveTableProps> = ({
  title,
  headers,
  rows,
  dataBadge,
  footnote,
  onSelectTerm,
}) => {
  const badge = dataBadge ? BADGE_MAP[dataBadge] : null;

  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5">
        <span className="text-xs font-bold text-slate-900">{title}</span>
        {badge && (
          <span className={`rounded px-2 py-0.5 text-[11px] font-semibold ${badge.cls}`}>
            {badge.text}
          </span>
        )}
      </div>

      {/* Desktop & Wide Table (scrolls smoothly on tablet) */}
      <div className="hidden md:block overflow-x-auto clean-scroll">
        <table className="w-full border-collapse text-left text-xs leading-relaxed">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/70">
              {headers.map((h, i) => (
                <th key={i} className="px-4 py-2.5 font-bold text-slate-800 whitespace-pre-line">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-slate-50/60 align-top">
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-4 py-3 whitespace-pre-line ${
                      cIdx === 0 ? 'font-semibold text-slate-900 min-w-[140px]' : 'text-slate-700'
                    }`}
                  >
                    <TermText text={cell} onSelectTerm={onSelectTerm} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Vertical Stacked Cards for comfortable single-hand reading */}
      <div className="divide-y divide-slate-200 md:hidden">
        {rows.map((row, rIdx) => (
          <div key={rIdx} className="p-3.5 space-y-2.5">
            <div className="rounded-md bg-[#EDF3F8]/70 px-2.5 py-1.5 text-xs font-bold text-[#0A66C2] whitespace-pre-line">
              {row[0]}
            </div>
            {row.slice(1).map((cell, cIdx) => (
              <div key={cIdx} className="text-xs leading-relaxed">
                <div className="mb-0.5 font-semibold text-slate-500">
                  {headers[cIdx + 1]?.replace(/\n/g, ' ')}
                </div>
                <div className="text-slate-800 whitespace-pre-line">
                  <TermText text={cell} onSelectTerm={onSelectTerm} />
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      {footnote && (
        <div className="border-t border-slate-100 bg-slate-50 px-4 py-2 text-[11px] leading-relaxed text-slate-500">
          {footnote}
        </div>
      )}
    </div>
  );
};
