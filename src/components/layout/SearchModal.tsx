import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchCourse, SearchCategory } from '../../utils/search';

const CATEGORIES: SearchCategory[] = [
  '全部',
  '课程章节',
  '专业术语',
  '英文话术',
  '指标诊断',
  '实战案例',
  '实操清单',
];

const SUGGESTED_QUERIES = [
  'Boolean',
  'Thought Leader',
  'Give First',
  'Insight Tag',
  'Manual Bidding',
  'AVL',
  '苏州',
  '储能',
];

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ open, onClose }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<SearchCategory>('全部');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => searchCourse(query, category, 36), [query, category]);

  if (!open) return null;

  const handleSelect = (route: string) => {
    onClose();
    navigate(route);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-900/50 p-3 pt-[max(1rem,env(safe-area-inset-top))] sm:p-6 sm:pt-14"
      role="dialog"
      aria-modal="true"
      aria-label="站内全文搜索"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        {/* Search Input Header */}
        <div className="flex items-center gap-2 border-b border-slate-200 px-3.5 py-2.5 sm:px-4">
          <Search className="h-5 w-5 shrink-0 text-[#0A66C2]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索章节、英文术语（如 ABM / AVL）、广告类型、话术、案例..."
            className="w-full bg-transparent py-1.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="rounded-md px-2 py-1 text-xs text-slate-500 hover:bg-slate-100"
            >
              清空
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="touch-target flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="关闭搜索"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto clean-scroll border-b border-slate-100 bg-slate-50 px-3.5 py-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                category === cat
                  ? 'bg-[#0A66C2] text-white'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="flex-1 overflow-y-auto clean-scroll p-3.5 sm:p-4">
          {!query.trim() ? (
            <div className="space-y-3">
              <div className="text-xs font-semibold text-slate-500">常用关键词直达：</div>
              <div className="flex flex-wrap gap-2">
                {SUGGESTED_QUERIES.map((kw) => (
                  <button
                    key={kw}
                    type="button"
                    onClick={() => setQuery(kw)}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-[#0A66C2] hover:bg-[#EDF3F8] hover:text-[#0A66C2]"
                  >
                    {kw}
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-500 pt-2">
                支持空格分隔多关键词检索（如输入 <code className="rounded bg-slate-100 px-1 py-0.5">苏州 AVL</code> 或{' '}
                <code className="rounded bg-slate-100 px-1 py-0.5">Document Ad 表单</code>），点击结果直接定位到对应知识点。
              </p>
            </div>
          ) : results.length === 0 ? (
            <div className="py-10 text-center text-sm text-slate-500">
              未找到与 “{query}” 匹配的内容，请尝试更换简短英文术语或中文词（如 Profile、InMail、手动出价）。
            </div>
          ) : (
            <div className="space-y-2">
              <div className="text-xs text-slate-500">共匹配 {results.length} 条结果（点击直达知识点）</div>
              {results.map(({ doc, snippet }) => (
                <button
                  key={doc.id}
                  type="button"
                  onClick={() => handleSelect(doc.route)}
                  className="group flex w-full items-start justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3 text-left transition-colors hover:border-[#0A66C2] hover:bg-[#EDF3F8]/40"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#EDF3F8] px-2 py-0.5 text-[10px] font-bold text-[#0A66C2]">
                        {doc.category}
                      </span>
                      <span className="text-sm font-bold text-slate-900 group-hover:text-[#0A66C2]">
                        {doc.title}
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">{doc.subtitle}</div>
                    <div className="line-clamp-2 text-xs leading-relaxed text-slate-600">{snippet}</div>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#0A66C2]" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
