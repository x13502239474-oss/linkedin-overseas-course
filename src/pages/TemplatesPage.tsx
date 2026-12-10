import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Search } from 'lucide-react';
import { AppShell } from '../components/layout/AppShell';
import { TemplateCard } from '../components/reader/TemplateCard';
import { ENGLISH_TEMPLATES } from '../data/templates';
import { EnglishTemplate } from '../types/course';

const CATEGORIES: Array<'全部' | EnglishTemplate['category']> = [
  '全部',
  '档案门面',
  '布尔搜索',
  '建联邀请函',
  'Give First DM 序列',
  '内容运营',
  '付费广告文案',
  '大厂 RFQ 切入',
];

export const TemplatesPage: React.FC = () => {
  const [selectedCat, setSelectedCat] = useState<'全部' | EnglishTemplate['category']>('全部');
  const [filterText, setFilterText] = useState('');

  const filtered = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return ENGLISH_TEMPLATES.filter((t) => {
      if (selectedCat !== '全部' && t.category !== selectedCat) return false;
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.englishText.toLowerCase().includes(q) ||
        t.chineseTranslation.toLowerCase().includes(q) ||
        t.audienceAndScene.toLowerCase().includes(q)
      );
    });
  }, [selectedCat, filterText]);

  return (
    <AppShell pageTitle="英文话术工具箱">
      <div className="mx-auto max-w-5xl px-3 py-5 sm:px-6 sm:py-8 space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-4">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
              原手册英文话术与公式工具箱
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              完整保留原手册所有英文模板（建联邀请函、四步 Give First DM、档案 Headline、布尔公式、高管广告文案与大厂 RFQ 钩子）。支持在下方卡片填入客户信息实时替换占位符并一键复制。
            </p>
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="搜索英文词汇、中文翻译或适用场景（如 DDP / 40HQ / backup / Boolean）..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0A66C2] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCat === cat
                    ? 'bg-[#0A66C2] text-white'
                    : 'border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {filtered.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              未找到匹配的话术模板，请尝试切换分类或清空搜索词。
            </div>
          ) : (
            filtered.map((tpl) => (
              <div key={tpl.id}>
                <TemplateCard template={tpl} interactivePlaceholders />
                <div className="-mt-3 mb-2 flex justify-end px-1">
                  <Link
                    to={`/chapter/${tpl.chapterSlug}?section=${tpl.sectionId}`}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0A66C2] hover:underline"
                  >
                    <span>回到原手册对应章节讲解</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </AppShell>
  );
};
