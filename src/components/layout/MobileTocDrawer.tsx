import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, X } from 'lucide-react';
import { STAGES } from '../../data/stages';
import { CHAPTERS } from '../../data/chapters';
import { useLearningStore } from '../../store/useLearningStore';

interface MobileTocDrawerProps {
  open: boolean;
  onClose: () => void;
  activeSlug?: string;
}

export const MobileTocDrawer: React.FC<MobileTocDrawerProps> = ({ open, onClose, activeSlug }) => {
  const { completedChapters } = useLearningStore();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="课程目录抽屉">
      <div className="fixed inset-0 bg-slate-900/45" onClick={onClose} />
      <div className="relative z-10 flex h-full w-[86vw] max-w-sm flex-col bg-white shadow-xl safe-top safe-bottom">
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
          <div>
            <div className="text-sm font-bold text-slate-900">LinkedIn B2B 课程目录</div>
            <div className="text-[11px] text-slate-500">四阶段 · 八大核心章节</div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="touch-target flex items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="关闭目录"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto clean-scroll p-4 space-y-5">
          {STAGES.map((stage) => {
            const stageChapters = CHAPTERS.filter((c) => c.stageId === stage.id);
            return (
              <div key={stage.id}>
                <div className="mb-2 text-xs font-bold text-[#0A66C2]">
                  {stage.label} · {stage.title}
                </div>
                <div className="space-y-1.5">
                  {stageChapters.map((ch) => {
                    const isActive = ch.slug === activeSlug;
                    const isDone = completedChapters.includes(ch.slug);
                    return (
                      <div key={ch.slug} className="rounded-lg border border-slate-100 bg-slate-50/60 p-2">
                        <Link
                          to={`/chapter/${ch.slug}`}
                          onClick={onClose}
                          className={`flex items-start gap-2 rounded-md px-2 py-1.5 text-xs font-semibold ${
                            isActive ? 'bg-[#EDF3F8] text-[#0A66C2]' : 'text-slate-800'
                          }`}
                        >
                          {isDone ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#057642]" />
                          ) : (
                            <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" />
                          )}
                          <span>{ch.title}</span>
                        </Link>
                        <div className="mt-1 ml-6 space-y-1">
                          {ch.sections.map((sec) => (
                            <Link
                              key={sec.id}
                              to={`/chapter/${ch.slug}?section=${sec.id}`}
                              onClick={onClose}
                              className="block rounded px-2 py-1 text-[11px] text-slate-600 hover:bg-white hover:text-[#0A66C2]"
                            >
                              {sec.code} {sec.title}
                            </Link>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
