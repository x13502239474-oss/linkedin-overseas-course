export type StageId = 'stage-1' | 'stage-2' | 'stage-3' | 'stage-4';

export interface StageMeta {
  id: StageId;
  order: number;
  label: string;
  title: string;
  subtitle: string;
  deliverySummary: string;
  chapterSlugs: string[];
}

export interface StepSettingGuide {
  field: string;
  meaning: string;
  howToSet: string;
}

export interface StepErrorFix {
  symptom: string;
  fix: string;
}

export interface StepTutorialData {
  id: string;
  title: string;
  purpose: string;
  prerequisites: string[];
  entryPath: string;
  clickAction: string;
  settingsGuide: StepSettingGuide[];
  whyThisWay: string;
  commonErrors: StepErrorFix[];
  expectedResult: string;
}

export type DiagramId =
  | 'dual-engine-map'
  | 'profile-anatomy'
  | 'boolean-filter'
  | 'give-first-timeline'
  | 'campaign-switches'
  | 'avl-funnel';

export type ContentBlock =
  | {
      type: 'paragraph';
      text: string;
    }
  | {
      type: 'bulletList';
      title?: string;
      items: string[];
      ordered?: boolean;
    }
  | {
      type: 'callout';
      variant: 'danger' | 'brand' | 'info';
      title: string;
      items: string[];
    }
  | {
      type: 'beginnerNote';
      title: string;
      content: string;
      bullets?: string[];
    }
  | {
      type: 'ruleUpdate';
      title: string;
      originalClaim: string;
      latestRule: string;
      actionAdvice: string;
      sourceNote: string;
    }
  | {
      type: 'dataNotice';
      text: string;
    }
  | {
      type: 'table';
      title: string;
      headers: string[];
      rows: string[][];
      dataBadge?: 'manual-ref' | 'official' | 'case-data';
      footnote?: string;
    }
  | {
      type: 'templateRef';
      templateId: string;
    }
  | {
      type: 'stepTutorial';
      tutorial: StepTutorialData;
    }
  | {
      type: 'diagram';
      diagramId: DiagramId;
      caption: string;
    };

export interface ChapterSection {
  id: string;
  code: string;
  title: string;
  summary: string;
  blocks: ContentBlock[];
}

export interface Chapter {
  slug: string;
  number: number;
  stageId: StageId;
  title: string;
  subtitle: string;
  summary: string;
  readMinutes: number;
  manualPagesHint: string;
  objectives: string[];
  sections: ChapterSection[];
  relatedTemplates: string[];
  relatedChecklistIds: string[];
}

export interface GlossaryTerm {
  id: string;
  term: string;
  chineseName: string;
  category: '基础概念' | '账号与基建' | '主动开发' | '广告与定向' | '数据指标' | '外贸成交';
  aliases: string[];
  whatIsIt: string;
  whyUseful: string;
  whyLearn: string;
  whenUsed: string;
  whereToFind: string;
  differenceFromRelated: string;
  firstChapterSlug: string;
  firstSectionId: string;
}

export interface TemplatePlaceholder {
  key: string;
  label: string;
  example: string;
}

export interface PhraseHighlight {
  phrase: string;
  meaning: string;
}

export interface EnglishTemplate {
  id: string;
  category: '档案门面' | '布尔搜索' | '建联邀请函' | 'Give First DM 序列' | '内容运营' | '付费广告文案' | '大厂 RFQ 切入';
  title: string;
  chapterSlug: string;
  sectionId: string;
  audienceAndScene: string;
  englishText: string;
  chineseTranslation: string;
  placeholders: TemplatePlaceholder[];
  keyExpressions: PhraseHighlight[];
  usageTip?: string;
}

export interface ChecklistItem {
  id: string;
  group: string;
  title: string;
  detail: string;
  chapterSlug: string;
  sectionId: string;
}

export interface MetricItem {
  id: string;
  name: string;
  englishCode: string;
  channel: '主动开发' | '付费广告' | '账号健康与成交';
  whatItMeans: string;
  howToCheckOrCalc: string;
  whenToWatch: string;
  manualRefRange: string;
  troubleshooting: string;
  chapterSlug: string;
  sectionId: string;
}

export interface DiagnosticMatrixRow {
  id: string;
  channelMetric: string;
  healthyBenchmark: string;
  rootCauseAndFix: string;
  chapterSlug: string;
  sectionId: string;
}

export interface LtvTier {
  id: string;
  ltvRange: string;
  label: string;
  strategy: string;
  executionAndBudget: string;
  suitableFor: string[];
}

export interface CasePhase {
  phaseTitle: string;
  days: string;
  costAndSetup: string;
  keyActions: string[];
  resultsAndReview: string;
  metricsSnapshot: { label: string; value: string }[];
}

export interface CaseBreakdownQuestion {
  index: number;
  question: string;
  answer: string;
}

export interface CaseStudy {
  id: 'case-a' | 'case-b';
  code: string;
  title: string;
  modeTag: string;
  background: string;
  targetAudience: string;
  totalDays: number;
  totalBudget: string;
  headlineOutcome: string;
  headlineRoasOrRoi: string;
  phases: CasePhase[];
  breakdown12: CaseBreakdownQuestion[];
  dataDisclaimer: string;
  funnelData: { stage: string; count: number; unit: string; note: string }[];
  budgetData: { label: string; amountUsd: number; sharePct: number }[];
  chapterSlug: string;
  sectionId: string;
}
