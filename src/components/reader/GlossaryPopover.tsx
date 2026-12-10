import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bookmark, X } from 'lucide-react';
import { GlossaryTerm } from '../../types/course';
import { useLearningStore } from '../../store/useLearningStore';

interface GlossaryPopoverProps {
  term: GlossaryTerm | null;
  onClose: () => void;
}

export const GlossaryPopover: React.FC<GlossaryPopoverProps> = ({ term, onClose }) => {
  const { toggleBookmark, isBookmarked } = useLearningStore();

  useEffect(() => {
    if (!term) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [term, onClose]);

  if (!term) return null;

  const bookmarked = isBookmarked(term.id);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${term.term} 术语解释`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg rounded-t-2xl sm:rounded-2xl border border-slate-200 bg-white shadow-2xl safe-bottom max-h-[85vh] flex flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 px-5 py-4">
          <div>
            <span className="inline-block rounded bg-[#EDF3F8] px-2 py-0.5 text-[11px] font-bold text-[#0A66C2]">
              {term.category}
            </span>
            <h3 className="mt-1 text-lg font-bold text-slate-900">
              {term.term} · {term.chineseName}
            </h3>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() =>
                toggleBookmark({
                  id: term.id,
                  type: 'term',
                  title: `${term.term}（${term.chineseName}）`,
                  subtitle: term.whatIsIt,
                  route: `/chapter/${term.firstChapterSlug}?section=${term.firstSectionId}`,
                  targetId: term.firstSectionId,
                })
              }
              className={`touch-target flex items-center justify-center rounded-lg transition-colors ${
                bookmarked ? 'text-[#0A66C2] bg-[#EDF3F8]' : 'text-slate-400 hover:bg-slate-100'
              }`}
              aria-label={bookmarked ? '取消收藏术语' : '收藏术语'}
            >
              <Bookmark className="h-4.5 w-4.5" fill={bookmarked ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="touch-target flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
              aria-label="关闭术语解释"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto clean-scroll p-5 space-y-3 text-sm leading-relaxed text-slate-700">
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
            <div className="text-xs font-bold text-[#0A66C2] mb-1">1. 它是什么？</div>
            <p>{term.whatIsIt}</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
              <div className="text-xs font-bold text-slate-900 mb-1">2. 它有什么用？</div>
              <p className="text-xs leading-relaxed">{term.whyUseful}</p>
            </div>
            <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
              <div className="text-xs font-bold text-slate-900 mb-1">3. 为什么需要了解它？</div>
              <p className="text-xs leading-relaxed">{term.whyLearn}</p>
            </div>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
            <div className="text-xs font-bold text-slate-900 mb-1">4. 在实际运营中什么时候会用到？</div>
            <p className="text-xs leading-relaxed">{term.whenUsed}</p>
          </div>
          <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
            <div className="text-xs font-bold text-slate-900 mb-1">5. 新手应该在哪里找到它？</div>
            <p className="text-xs leading-relaxed">{term.whereToFind}</p>
          </div>
          <div className="rounded-lg bg-amber-50/70 p-3 border border-amber-200/70">
            <div className="text-xs font-bold text-[#B45309] mb-1">6. 它与其他相关功能有什么区别？</div>
            <p className="text-xs leading-relaxed text-amber-950">{term.differenceFromRelated}</p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3">
          <Link
            to={`/chapter/${term.firstChapterSlug}?section=${term.firstSectionId}`}
            onClick={onClose}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0A66C2] hover:underline"
          >
            <span>跳转到原手册首次讲解章节</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#0A66C2] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#004182]"
          >
            我懂了
          </button>
        </div>
      </div>
    </div>
  );
};
