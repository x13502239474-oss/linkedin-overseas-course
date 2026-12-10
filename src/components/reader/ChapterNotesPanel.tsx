import React, { useEffect, useState } from 'react';
import { Check, NotebookPen } from 'lucide-react';
import { useLearningStore } from '../../store/useLearningStore';

export const ChapterNotesPanel: React.FC<{ chapterSlug: string; chapterTitle: string }> = ({
  chapterSlug,
  chapterTitle,
}) => {
  const { notes, setChapterNote } = useLearningStore();
  const savedText = notes[chapterSlug] ?? '';
  const [draft, setDraft] = useState(savedText);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraft(notes[chapterSlug] ?? '');
  }, [chapterSlug, notes]);

  const handleSave = () => {
    setChapterNote(chapterSlug, draft);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1500);
  };

  return (
    <div className="mt-8 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <NotebookPen className="h-4 w-4 text-[#0A66C2]" />
          <h3 className="text-sm font-bold text-slate-900">本章个人学习笔记</h3>
        </div>
        <span className="text-[11px] text-slate-500">自动保存至本地浏览器</span>
      </div>
      <p className="mb-3 text-xs text-slate-500">
        记录你针对《{chapterTitle}》的工厂定位思路、布尔搜索词草稿或实操卡点（可在「我的/笔记」页面统一导出）。
      </p>
      <textarea
        rows={4}
        value={draft}
        onChange={(e) => {
          const v = e.target.value;
          setDraft(v);
          setChapterNote(chapterSlug, v);
        }}
        placeholder="例如：我们工厂核心认证是 ISO9001，下游主要找德国 51-500 人的医疗设备采购总监..."
        className="w-full rounded-lg border border-slate-200 bg-slate-50/60 p-3 text-sm leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-[#0A66C2] focus:bg-white focus:outline-none"
      />
      <div className="mt-2.5 flex items-center justify-between">
        <span className="text-[11px] text-slate-400">{draft.length} 字</span>
        <button
          type="button"
          onClick={handleSave}
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            savedNotice
              ? 'bg-[#057642] text-white'
              : 'bg-[#EDF3F8] text-[#0A66C2] hover:bg-[#dbe9f6]'
          }`}
        >
          {savedNotice && <Check className="h-3.5 w-3.5" />}
          <span>{savedNotice ? '已保存' : '保存笔记'}</span>
        </button>
      </div>
    </div>
  );
};
