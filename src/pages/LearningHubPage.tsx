import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  BarChart3,
  Bookmark,
  Briefcase,
  Download,
  NotebookPen,
  Search,
  Star,
  Trash2,
  Upload,
} from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { GLOSSARY_TERMS } from '../data/glossary';
import { CHAPTERS } from '../data/chapters';
import { GlossaryTerm } from '../types/course';
import { GlossaryPopover } from '../components/reader/GlossaryPopover';
import { useLearningStore } from '../store/useLearningStore';

type HubTab = 'glossary' | 'bookmarks' | 'notes';

export const LearningHubPage: React.FC = () => {
  const [tab, setTab] = useState<HubTab>('glossary');
  const [termFilter, setTermFilter] = useState('');
  const [termCat, setTermCat] = useState<'全部' | GlossaryTerm['category']>('全部');
  const [selectedTerm, setSelectedTerm] = useState<GlossaryTerm | null>(null);
  const [importMsg, setImportMsg] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    overallProgressPct,
    checklistProgressPct,
    completedChapters,
    bookmarks,
    keyPoints,
    notes,
    toggleBookmark,
    toggleKeyPoint,
    setChapterNote,
    exportBackupJson,
    importBackupJson,
    resetAllProgress,
  } = useLearningStore();

  const filteredTerms = useMemo(() => {
    const q = termFilter.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((t) => {
      if (termCat !== '全部' && t.category !== termCat) return false;
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.chineseName.toLowerCase().includes(q) ||
        t.whatIsIt.toLowerCase().includes(q)
      );
    });
  }, [termFilter, termCat]);

  const keyPointSections = useMemo(() => {
    const list: Array<{ id: string; title: string; chapterSlug: string; chapterTitle: string }> = [];
    for (const ch of CHAPTERS) {
      for (const sec of ch.sections) {
        if (keyPoints.includes(sec.id)) {
          list.push({
            id: sec.id,
            title: `${sec.code} ${sec.title}`,
            chapterSlug: ch.slug,
            chapterTitle: ch.title,
          });
        }
      }
    }
    return list;
  }, [keyPoints]);

  const noteEntries = useMemo(() => {
    return Object.entries(notes).map(([slug, content]) => {
      const ch = CHAPTERS.find((c) => c.slug === slug);
      return {
        slug,
        title: ch?.title ?? slug,
        content,
      };
    });
  }, [notes]);

  const handleDownloadJson = () => {
    const blob = new Blob([exportBackupJson()], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linkedin-b2b-learning-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadNotesMd = () => {
    const lines = ['# LinkedIn 海外 B2B 实战学习笔记\n'];
    if (noteEntries.length === 0) {
      lines.push('暂无章节笔记。');
    } else {
      for (const entry of noteEntries) {
        lines.push(`## ${entry.title}\n\n${entry.content}\n`);
      }
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `linkedin-b2b-notes-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = importBackupJson(String(reader.result ?? ''));
      setImportMsg(ok ? '已成功恢复学习进度与笔记！' : '备份文件格式无效，恢复失败。');
      window.setTimeout(() => setImportMsg(''), 3000);
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <AppShell pageTitle="术语、收藏与笔记">
      <div className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-8 space-y-5">
        {/* Summary & Quick Links for Mobile (metrics + cases) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                我的学习中心 &amp; 零基础术语词典
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                学习进度、收藏、重点标记与个人笔记均保存在本地浏览器，无需登录账号。
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0A66C2]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>备份进度 JSON</span>
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#0A66C2]"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>恢复备份</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleImportFile}
                className="hidden"
              />
            </div>
          </div>

          {importMsg && (
            <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#057642]">
              {importMsg}
            </div>
          )}

          <div className="grid gap-3 grid-cols-2 sm:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">课程总进度</div>
              <div className="mt-0.5 text-lg font-extrabold text-[#0A66C2]">
                {overallProgressPct}% ({completedChapters.length}/8 章)
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">实战清单进度</div>
              <div className="mt-0.5 text-lg font-extrabold text-[#057642]">
                {checklistProgressPct}%
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">收藏 &amp; 重点</div>
              <div className="mt-0.5 text-lg font-extrabold text-slate-900">
                {bookmarks.length + keyPointSections.length} 项
              </div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="text-[11px] text-slate-500">章节笔记</div>
              <div className="mt-0.5 text-lg font-extrabold text-slate-900">
                {noteEntries.length} 篇
              </div>
            </div>
          </div>

          {/* Mobile Quick Links to Metrics & Cases */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:hidden">
            <Link
              to="/metrics"
              className="flex items-center justify-between rounded-xl border border-[#C5DCF3] bg-[#F0F6FC] p-3 text-xs font-bold text-[#0A66C2]"
            >
              <span className="inline-flex items-center gap-2">
                <BarChart3 className="h-4 w-4" />
                <span>数据指标与诊断矩阵</span>
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
            <Link
              to="/cases"
              className="flex items-center justify-between rounded-xl border border-[#C5DCF3] bg-[#F0F6FC] p-3 text-xs font-bold text-[#0A66C2]"
            >
              <span className="inline-flex items-center gap-2">
                <Briefcase className="h-4 w-4" />
                <span>90 天双案例复盘专区</span>
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* Sub Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTab('glossary')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              tab === 'glossary'
                ? 'bg-[#0A66C2] text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            零基础术语库 ({GLOSSARY_TERMS.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('bookmarks')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              tab === 'bookmarks'
                ? 'bg-[#0A66C2] text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            收藏与重点 ({bookmarks.length + keyPointSections.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('notes')}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
              tab === 'notes'
                ? 'bg-[#0A66C2] text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
            }`}
          >
            我的章节笔记 ({noteEntries.length})
          </button>
        </div>

        {/* Tab 1: Glossary */}
        {tab === 'glossary' && (
          <section className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={termFilter}
                  onChange={(e) => setTermFilter(e.target.value)}
                  placeholder="搜索英文术语或中文解释（如 SSI / ABM / Boolean / AVL / CAPI）..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A66C2] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(['全部', '基础概念', '账号与基建', '主动开发', '广告与定向', '数据指标', '外贸成交'] as const).map(
                  (c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setTermCat(c)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        termCat === c
                          ? 'bg-[#0A66C2] text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      {c}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {filteredTerms.map((term) => (
                <button
                  key={term.id}
                  type="button"
                  onClick={() => setSelectedTerm(term)}
                  className="rounded-2xl border border-slate-200 bg-white p-4 text-left hover:border-[#0A66C2] transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded bg-[#EDF3F8] px-2 py-0.5 text-[10px] font-bold text-[#0A66C2]">
                      {term.category}
                    </span>
                    <span className="text-[11px] font-semibold text-[#0A66C2]">
                      点击查看 6 维精讲 →
                    </span>
                  </div>
                  <div className="text-sm font-bold text-slate-900">
                    {term.term} · {term.chineseName}
                  </div>
                  <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
                    {term.whatIsIt}
                  </p>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Tab 2: Bookmarks & Key Points */}
        {tab === 'bookmarks' && (
          <section className="space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Star className="h-4 w-4 text-[#B45309]" />
                <span>重点标记小节 ({keyPointSections.length})</span>
              </div>
              {keyPointSections.length === 0 ? (
                <p className="text-xs text-slate-500">
                  在课程阅读页点击小节右上角的「标重点」即可在此集中复习。
                </p>
              ) : (
                <div className="space-y-2">
                  {keyPointSections.map((kp) => (
                    <div
                      key={kp.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/50 p-3"
                    >
                      <Link
                        to={`/chapter/${kp.chapterSlug}?section=${kp.id}`}
                        className="min-w-0 flex-1"
                      >
                        <div className="text-xs font-bold text-slate-900 hover:text-[#0A66C2]">
                          {kp.title}
                        </div>
                        <div className="text-[11px] text-slate-500">{kp.chapterTitle}</div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleKeyPoint(kp.id)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-red-600"
                        aria-label="移除重点标记"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Bookmark className="h-4 w-4 text-[#0A66C2]" />
                <span>我的收藏夹 ({bookmarks.length})</span>
              </div>
              {bookmarks.length === 0 ? (
                <p className="text-xs text-slate-500">
                  还没有收藏内容，可以在章节、小节、话术或案例页点击「收藏」。
                </p>
              ) : (
                <div className="space-y-2">
                  {bookmarks.map((bm) => (
                    <div
                      key={bm.id}
                      className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/60 p-3"
                    >
                      <Link to={bm.route} className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-900 hover:text-[#0A66C2]">
                          {bm.title}
                        </div>
                        <div className="line-clamp-1 text-[11px] text-slate-500">{bm.subtitle}</div>
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleBookmark(bm)}
                        className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-red-600"
                        aria-label="取消收藏"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {/* Tab 3: Notes */}
        {tab === 'notes' && (
          <section className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <NotebookPen className="h-4 w-4 text-[#0A66C2]" />
                <span>我的各章学习笔记 ({noteEntries.length})</span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleDownloadNotesMd}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0A66C2] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#004182]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>导出 Markdown 笔记</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('确定清空所有本地学习进度、清单和笔记吗？此操作不可撤销。')) {
                      resetAllProgress();
                    }
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-[#B91C1C]"
                >
                  重置本地数据
                </button>
              </div>
            </div>

            {noteEntries.length === 0 ? (
              <p className="text-xs text-slate-500 py-6 text-center">
                暂无笔记。进入任意章节阅读页底部的「本章个人学习笔记」即可记录并自动同步到这里。
              </p>
            ) : (
              <div className="space-y-3">
                {noteEntries.map((entry) => (
                  <div key={entry.slug} className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <Link
                        to={`/chapter/${entry.slug}`}
                        className="text-xs font-bold text-[#0A66C2] hover:underline"
                      >
                        {entry.title}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setChapterNote(entry.slug, '')}
                        className="text-[11px] text-slate-400 hover:text-red-600"
                      >
                        删除
                      </button>
                    </div>
                    <p className="whitespace-pre-wrap text-xs leading-relaxed text-slate-800">
                      {entry.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        )}
      </div>

      <GlossaryPopover term={selectedTerm} onClose={() => setSelectedTerm(null)} />
    </AppShell>
  );
};
