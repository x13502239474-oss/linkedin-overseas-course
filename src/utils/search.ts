import { CHAPTERS } from '../data/chapters';
import { GLOSSARY_TERMS } from '../data/glossary';
import { ENGLISH_TEMPLATES } from '../data/templates';
import { CHECKLIST_ITEMS } from '../data/checklist';
import { CASE_STUDIES } from '../data/cases';
import { DIAGNOSTIC_MATRIX, METRICS_GUIDE } from '../data/metrics';
import { ContentBlock } from '../types/course';

export type SearchCategory =
  | '全部'
  | '课程章节'
  | '专业术语'
  | '英文话术'
  | '指标诊断'
  | '实战案例'
  | '实操清单';

export interface SearchDocument {
  id: string;
  category: Exclude<SearchCategory, '全部'>;
  title: string;
  subtitle: string;
  bodyText: string;
  route: string;
  targetId?: string;
}

export interface SearchResult {
  doc: SearchDocument;
  snippet: string;
  score: number;
}

function flattenBlock(block: ContentBlock): string {
  switch (block.type) {
    case 'paragraph':
      return block.text;
    case 'bulletList':
      return `${block.title ?? ''} ${block.items.join(' ')}`;
    case 'callout':
      return `${block.title} ${block.items.join(' ')}`;
    case 'beginnerNote':
      return `${block.title} ${block.content} ${(block.bullets ?? []).join(' ')}`;
    case 'ruleUpdate':
      return `${block.title} ${block.originalClaim} ${block.latestRule} ${block.actionAdvice}`;
    case 'dataNotice':
      return block.text;
    case 'table':
      return `${block.title} ${block.headers.join(' ')} ${block.rows.map((r) => r.join(' ')).join(' ')} ${block.footnote ?? ''}`;
    case 'stepTutorial': {
      const t = block.tutorial;
      return `${t.title} ${t.purpose} ${t.entryPath} ${t.clickAction} ${t.settingsGuide
        .map((s) => `${s.field} ${s.meaning} ${s.howToSet}`)
        .join(' ')} ${t.whyThisWay} ${t.commonErrors.map((e) => `${e.symptom} ${e.fix}`).join(' ')} ${t.expectedResult}`;
    }
    case 'diagram':
      return block.caption;
    case 'templateRef':
      return '';
  }
}

let cachedIndex: SearchDocument[] | null = null;

function buildSearchIndex(): SearchDocument[] {
  if (cachedIndex) return cachedIndex;
  const docs: SearchDocument[] = [];

  for (const ch of CHAPTERS) {
    docs.push({
      id: `ch-${ch.slug}`,
      category: '课程章节',
      title: ch.title,
      subtitle: `${ch.manualPagesHint} · ${ch.subtitle}`,
      bodyText: `${ch.title} ${ch.subtitle} ${ch.summary} ${ch.objectives.join(' ')}`,
      route: `/chapter/${ch.slug}`,
    });

    for (const sec of ch.sections) {
      const blocksText = sec.blocks.map(flattenBlock).join(' ');
      docs.push({
        id: `sec-${sec.id}`,
        category: '课程章节',
        title: `${sec.code} ${sec.title}`,
        subtitle: ch.title,
        bodyText: `${sec.code} ${sec.title} ${sec.summary} ${blocksText}`,
        route: `/chapter/${ch.slug}?section=${sec.id}`,
        targetId: sec.id,
      });
    }
  }

  for (const term of GLOSSARY_TERMS) {
    docs.push({
      id: term.id,
      category: '专业术语',
      title: `${term.term} · ${term.chineseName}`,
      subtitle: `${term.category} · 首次出现在第 ${term.firstChapterSlug.replace('ch-0', '')} 章`,
      bodyText: `${term.term} ${term.chineseName} ${term.aliases.join(' ')} ${term.whatIsIt} ${term.whyUseful} ${term.whyLearn} ${term.whenUsed} ${term.whereToFind} ${term.differenceFromRelated}`,
      route: `/chapter/${term.firstChapterSlug}?section=${term.firstSectionId}`,
      targetId: term.firstSectionId,
    });
  }

  for (const tpl of ENGLISH_TEMPLATES) {
    docs.push({
      id: tpl.id,
      category: '英文话术',
      title: tpl.title,
      subtitle: `${tpl.category} · 英文原文 + 中文翻译`,
      bodyText: `${tpl.title} ${tpl.category} ${tpl.audienceAndScene} ${tpl.englishText} ${tpl.chineseTranslation} ${tpl.keyExpressions.map((k) => `${k.phrase} ${k.meaning}`).join(' ')} ${tpl.usageTip ?? ''}`,
      route: `/templates?section=${tpl.id}`,
      targetId: tpl.id,
    });
  }

  for (const metric of METRICS_GUIDE) {
    docs.push({
      id: metric.id,
      category: '指标诊断',
      title: `${metric.name} (${metric.englishCode})`,
      subtitle: `${metric.channel} · 指标详解`,
      bodyText: `${metric.name} ${metric.englishCode} ${metric.whatItMeans} ${metric.howToCheckOrCalc} ${metric.manualRefRange} ${metric.troubleshooting}`,
      route: `/metrics?section=${metric.id}`,
      targetId: metric.id,
    });
  }

  for (const row of DIAGNOSTIC_MATRIX) {
    docs.push({
      id: row.id,
      category: '指标诊断',
      title: row.channelMetric,
      subtitle: `健康参考：${row.healthyBenchmark}`,
      bodyText: `${row.channelMetric} ${row.healthyBenchmark} ${row.rootCauseAndFix}`,
      route: `/metrics?section=${row.id}`,
      targetId: row.id,
    });
  }

  for (const cs of CASE_STUDIES) {
    const phaseText = cs.phases
      .map((p) => `${p.phaseTitle} ${p.costAndSetup} ${p.keyActions.join(' ')} ${p.resultsAndReview}`)
      .join(' ');
    const qaText = cs.breakdown12.map((q) => `${q.question} ${q.answer}`).join(' ');
    docs.push({
      id: cs.id,
      category: '实战案例',
      title: `${cs.code}：${cs.title}`,
      subtitle: `${cs.modeTag} · ${cs.headlineOutcome}`,
      bodyText: `${cs.title} ${cs.background} ${cs.targetAudience} ${cs.headlineOutcome} ${cs.headlineRoasOrRoi} ${phaseText} ${qaText}`,
      route: `/cases?section=${cs.id}`,
      targetId: cs.id,
    });
  }

  for (const chk of CHECKLIST_ITEMS) {
    docs.push({
      id: chk.id,
      category: '实操清单',
      title: chk.title,
      subtitle: chk.group,
      bodyText: `${chk.group} ${chk.title} ${chk.detail}`,
      route: `/checklist?section=${chk.id}`,
      targetId: chk.id,
    });
  }

  cachedIndex = docs;
  return docs;
}

function buildSnippet(text: string, tokens: string[]): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (tokens.length === 0) return clean.slice(0, 110);
  const lower = clean.toLowerCase();
  let firstPos = -1;
  for (const tk of tokens) {
    const idx = lower.indexOf(tk);
    if (idx !== -1 && (firstPos === -1 || idx < firstPos)) {
      firstPos = idx;
    }
  }
  if (firstPos === -1) return clean.slice(0, 110);
  const start = Math.max(0, firstPos - 28);
  const end = Math.min(clean.length, start + 115);
  return `${start > 0 ? '...' : ''}${clean.slice(start, end)}${end < clean.length ? '...' : ''}`;
}

export function searchCourse(query: string, category: SearchCategory = '全部', limit = 30): SearchResult[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];
  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const docs = buildSearchIndex();
  const results: SearchResult[] = [];

  for (const doc of docs) {
    if (category !== '全部' && doc.category !== category) continue;

    const titleLower = doc.title.toLowerCase();
    const subLower = doc.subtitle.toLowerCase();
    const bodyLower = doc.bodyText.toLowerCase();

    let matchesAll = true;
    let score = 0;

    for (const tk of tokens) {
      const inTitle = titleLower.includes(tk);
      const inSub = subLower.includes(tk);
      const inBody = bodyLower.includes(tk);
      if (!inTitle && !inSub && !inBody) {
        matchesAll = false;
        break;
      }
      if (inTitle) score += 10;
      if (inSub) score += 5;
      if (inBody) score += 2;
    }

    if (matchesAll) {
      results.push({
        doc,
        snippet: buildSnippet(doc.bodyText, tokens),
        score,
      });
    }
  }

  results.sort((a, b) => b.score - a.score);
  return results.slice(0, limit);
}
