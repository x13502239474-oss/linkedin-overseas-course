import React from 'react';
import { AlertTriangle, Info, Lightbulb, ShieldAlert } from 'lucide-react';
import { ContentBlock, DiagramId, GlossaryTerm } from '../../types/course';
import { ENGLISH_TEMPLATES } from '../../data/templates';
import { TermText } from './TermText';
import { TemplateCard } from './TemplateCard';
import { StepGuideBlock } from './StepGuideBlock';
import { ResponsiveTable } from './ResponsiveTable';
import { DualEngineMapDiagram } from '../diagrams/DualEngineMapDiagram';
import { ProfileAnatomyDiagram } from '../diagrams/ProfileAnatomyDiagram';
import { BooleanFilterDiagram } from '../diagrams/BooleanFilterDiagram';
import { GiveFirstTimelineDiagram } from '../diagrams/GiveFirstTimelineDiagram';
import { CampaignSwitchesDiagram } from '../diagrams/CampaignSwitchesDiagram';
import { AvlFunnelDiagram } from '../diagrams/AvlFunnelDiagram';

function renderDiagram(id: DiagramId) {
  switch (id) {
    case 'dual-engine-map':
      return <DualEngineMapDiagram />;
    case 'profile-anatomy':
      return <ProfileAnatomyDiagram />;
    case 'boolean-filter':
      return <BooleanFilterDiagram />;
    case 'give-first-timeline':
      return <GiveFirstTimelineDiagram />;
    case 'campaign-switches':
      return <CampaignSwitchesDiagram />;
    case 'avl-funnel':
      return <AvlFunnelDiagram />;
  }
}

interface BlockRendererProps {
  block: ContentBlock;
  onSelectTerm: (term: GlossaryTerm) => void;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ block, onSelectTerm }) => {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="leading-[1.85] text-slate-800">
          <TermText text={block.text} onSelectTerm={onSelectTerm} />
        </p>
      );

    case 'bulletList':
      return (
        <div className="my-4 space-y-2">
          {block.title && <div className="font-bold text-slate-900">{block.title}</div>}
          <ul className="space-y-2.5 pl-1">
            {block.items.map((item, idx) => (
              <li
                key={idx}
                className="rounded-lg border border-slate-100 bg-slate-50/70 px-3.5 py-2.5 leading-[1.8] text-slate-800 whitespace-pre-line"
              >
                <TermText text={item} onSelectTerm={onSelectTerm} />
              </li>
            ))}
          </ul>
        </div>
      );

    case 'callout': {
      const styles = {
        danger: {
          wrap: 'border-red-200 bg-red-50/70',
          title: 'text-[#B91C1C]',
          text: 'text-red-950',
          Icon: ShieldAlert,
        },
        brand: {
          wrap: 'border-[#C5DCF3] bg-[#F0F6FC]',
          title: 'text-[#0A66C2]',
          text: 'text-slate-800',
          Icon: Info,
        },
        info: {
          wrap: 'border-slate-200 bg-slate-50',
          title: 'text-slate-900',
          text: 'text-slate-700',
          Icon: Info,
        },
      }[block.variant];
      const Icon = styles.Icon;

      return (
        <div className={`my-5 rounded-xl border p-4 sm:p-5 ${styles.wrap}`}>
          <div className={`mb-2.5 flex items-center gap-2 text-sm font-bold ${styles.title}`}>
            <Icon className="h-4.5 w-4.5 shrink-0" />
            <span>{block.title}</span>
          </div>
          <div className={`space-y-2 text-sm leading-relaxed ${styles.text}`}>
            {block.items.map((item, idx) => (
              <p key={idx} className="whitespace-pre-line">
                <TermText text={item} onSelectTerm={onSelectTerm} />
              </p>
            ))}
          </div>
        </div>
      );
    }

    case 'beginnerNote':
      return (
        <div className="my-5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 sm:p-5">
          <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#057642]">
            <Lightbulb className="h-4 w-4 shrink-0" />
            <span>{block.title}</span>
          </div>
          <p className="text-sm leading-relaxed text-emerald-950">
            <TermText text={block.content} onSelectTerm={onSelectTerm} />
          </p>
          {block.bullets && block.bullets.length > 0 && (
            <ul className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-emerald-950 list-disc pl-4">
              {block.bullets.map((b, i) => (
                <li key={i}>
                  <TermText text={b} onSelectTerm={onSelectTerm} />
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    case 'ruleUpdate':
      return (
        <div className="my-5 rounded-xl border border-amber-300 bg-amber-50/75 p-4 sm:p-5 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#B45309]">
            <AlertTriangle className="h-4 w-4 shrink-0" />
            <span>{block.title}</span>
          </div>
          <div className="text-xs leading-relaxed text-amber-950 space-y-1.5 whitespace-pre-line">
            <p>
              <strong>原手册描述：</strong>
              {block.originalClaim}
            </p>
            <p>
              <strong>最新核实规则：</strong>
              {block.latestRule}
            </p>
            <p>
              <strong>执行建议：</strong>
              {block.actionAdvice}
            </p>
            <p className="text-[11px] text-amber-800/90 pt-0.5">{block.sourceNote}</p>
          </div>
        </div>
      );

    case 'dataNotice':
      return (
        <div className="my-4 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-600">
          <strong className="text-slate-800">数据性质说明：</strong>
          {block.text}
        </div>
      );

    case 'table':
      return (
        <ResponsiveTable
          title={block.title}
          headers={block.headers}
          rows={block.rows}
          dataBadge={block.dataBadge}
          footnote={block.footnote}
          onSelectTerm={onSelectTerm}
        />
      );

    case 'templateRef': {
      const tpl = ENGLISH_TEMPLATES.find((t) => t.id === block.templateId);
      if (!tpl) return null;
      return <TemplateCard template={tpl} />;
    }

    case 'stepTutorial':
      return <StepGuideBlock tutorial={block.tutorial} />;

    case 'diagram':
      return (
        <div>
          {renderDiagram(block.diagramId)}
          <p className="-mt-3 mb-5 text-center text-xs text-slate-500">{block.caption}</p>
        </div>
      );
  }
};
