import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, CheckCircle2, Circle } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { CHECKLIST_GROUPS, CHECKLIST_ITEMS } from '../data/checklist';
import { useLearningStore } from '../store/useLearningStore';

export const ChecklistPage: React.FC = () => {
  const [selectedGroup, setSelectedGroup] = useState<string>('全部');
  const [onlyPending, setOnlyPending] = useState(false);
  const { checkedItems, toggleChecklistItem, checklistProgressPct } = useLearningStore();

  const groupedItems = useMemo(() => {
    const groupsToShow =
      selectedGroup === '全部' ? [...CHECKLIST_GROUPS] : [selectedGroup];

    return groupsToShow
      .map((grp) => {
        const items = CHECKLIST_ITEMS.filter((item) => {
          if (item.group !== grp) return false;
          if (onlyPending && checkedItems.includes(item.id)) return false;
          return true;
        });
        return { group: grp, items };
      })
      .filter((g) => g.items.length > 0);
  }, [selectedGroup, onlyPending, checkedItems]);

  return (
    <AppShell pageTitle="实战操作清单">
      <div className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-8 space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                LinkedIn B2B 实战执行清单
              </h1>
              <p className="mt-1 text-xs text-slate-600">
                全部检查项严格提炼自原手册实际操作要求，勾选后自动保存在本地浏览器，可逐项对照教程落地执行。
              </p>
            </div>
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-[#057642]">
              已完成 {checkedItems.length}/{CHECKLIST_ITEMS.length} 项（{checklistProgressPct}%）
            </div>
          </div>

          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-[#057642] transition-all duration-300"
              style={{ width: `${checklistProgressPct}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {['全部', ...CHECKLIST_GROUPS].map((grp) => (
                <button
                  key={grp}
                  type="button"
                  onClick={() => setSelectedGroup(grp)}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    selectedGroup === grp
                      ? 'bg-[#0A66C2] text-white'
                      : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {grp}
                </button>
              ))}
            </div>

            <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-700">
              <input
                type="checkbox"
                checked={onlyPending}
                onChange={(e) => setOnlyPending(e.target.checked)}
                className="h-4 w-4 rounded accent-[#0A66C2]"
              />
              <span>仅看未完成</span>
            </label>
          </div>
        </div>

        {groupedItems.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            当前筛选条件下所有项目均已勾选完成！
          </div>
        ) : (
          <div className="space-y-4">
            {groupedItems.map(({ group, items }) => (
              <section
                key={group}
                className="rounded-2xl border border-slate-200 bg-white overflow-hidden"
              >
                <div className="border-b border-slate-100 bg-slate-50 px-4 py-3 text-sm font-bold text-slate-900">
                  {group}
                </div>
                <div className="divide-y divide-slate-100">
                  {items.map((item) => {
                    const checked = checkedItems.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        id={item.id}
                        className="section-anchor flex items-start gap-3 p-4 hover:bg-slate-50/70 transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => toggleChecklistItem(item.id)}
                          className="touch-target -m-1 flex shrink-0 items-center justify-center rounded-lg p-1"
                          aria-label={checked ? `取消完成 ${item.title}` : `标记完成 ${item.title}`}
                        >
                          {checked ? (
                            <CheckCircle2 className="h-5 w-5 text-[#057642]" />
                          ) : (
                            <Circle className="h-5 w-5 text-slate-300" />
                          )}
                        </button>

                        <div className="min-w-0 flex-1">
                          <button
                            type="button"
                            onClick={() => toggleChecklistItem(item.id)}
                            className={`text-left text-sm font-bold transition-colors ${
                              checked ? 'text-slate-400 line-through' : 'text-slate-900'
                            }`}
                          >
                            {item.title}
                          </button>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600">
                            {item.detail}
                          </p>
                        </div>

                        <Link
                          to={`/chapter/${item.chapterSlug}?section=${item.sectionId}`}
                          className="shrink-0 inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-[11px] font-semibold text-[#0A66C2] hover:border-[#0A66C2]"
                        >
                          <span>教程</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
};
