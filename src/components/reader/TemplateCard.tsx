import React, { useMemo, useState } from 'react';
import { Bookmark, Check, Copy, RotateCcw } from 'lucide-react';
import { EnglishTemplate } from '../../types/course';
import { useLearningStore } from '../../store/useLearningStore';

interface TemplateCardProps {
  template: EnglishTemplate;
  interactivePlaceholders?: boolean;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const TemplateCard: React.FC<TemplateCardProps> = ({
  template,
  interactivePlaceholders = false,
}) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [values, setValues] = useState<Record<string, string>>({});
  const codeRef = React.useRef<HTMLDivElement>(null);
  const { toggleBookmark, isBookmarked } = useLearningStore();
  const bookmarked = isBookmarked(template.id);

  const renderedEnglish = useMemo(() => {
    let text = template.englishText;
    if (!interactivePlaceholders) return text;
    for (const ph of template.placeholders) {
      const val = values[ph.key]?.trim();
      if (val) {
        text = text.split(ph.key).join(val);
      }
    }
    return text;
  }, [template.englishText, template.placeholders, values, interactivePlaceholders]);

  const highlightedParts = useMemo(() => {
    const parts: Array<{ text: string; isPlaceholder: boolean }> = [];
    const regex = /(\[[^[\]]+\])/g;
    let last = 0;
    let m: RegExpExecArray | null;
    while ((m = regex.exec(renderedEnglish)) !== null) {
      if (m.index > last) {
        parts.push({ text: renderedEnglish.slice(last, m.index), isPlaceholder: false });
      }
      parts.push({ text: m[0], isPlaceholder: true });
      last = m.index + m[0].length;
    }
    if (last < renderedEnglish.length) {
      parts.push({ text: renderedEnglish.slice(last), isPlaceholder: false });
    }
    return parts;
  }, [renderedEnglish]);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(renderedEnglish);
    if (ok) {
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 1800);
    } else {
      if (codeRef.current) {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(codeRef.current);
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopyStatus('manual');
      window.setTimeout(() => setCopyStatus('idle'), 2600);
    }
  };

  return (
    <div
      id={template.id}
      className="section-anchor my-5 rounded-xl border border-[#C5DCF3] bg-white overflow-hidden shadow-xs"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 bg-[#F0F6FC] px-4 py-3">
        <div className="min-w-0">
          <span className="inline-block rounded bg-[#0A66C2] px-2 py-0.5 text-[10px] font-bold text-white">
            {template.category}
          </span>
          <h4 className="mt-1 text-sm font-bold text-slate-900">{template.title}</h4>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              toggleBookmark({
                id: template.id,
                type: 'template',
                title: template.title,
                subtitle: template.audienceAndScene,
                route: `/templates?section=${template.id}`,
                targetId: template.id,
              })
            }
            className={`touch-target flex items-center justify-center rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
              bookmarked
                ? 'border-[#0A66C2] bg-white text-[#0A66C2]'
                : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
            }`}
            aria-label={bookmarked ? '取消收藏话术' : '收藏话术'}
          >
            <Bookmark className="h-3.5 w-3.5" fill={bookmarked ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className={`touch-target inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              copyStatus === 'copied'
                ? 'bg-[#057642] text-white'
                : copyStatus === 'manual'
                ? 'bg-amber-600 text-white'
                : 'bg-[#0A66C2] text-white hover:bg-[#004182]'
            }`}
          >
            {copyStatus === 'copied' ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            <span>
              {copyStatus === 'copied'
                ? '已复制英文'
                : copyStatus === 'manual'
                ? '已选中，请按 Ctrl+C'
                : '复制英文原文'}
            </span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 space-y-3.5">
        <p className="text-xs leading-relaxed text-slate-600">
          <strong className="text-slate-800">适用客户与场景：</strong>
          {template.audienceAndScene}
        </p>

        {/* Interactive variable replacement */}
        {interactivePlaceholders && template.placeholders.length > 0 && (
          <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-slate-800">
                变量替换预览器（选填，留空则保留原占位符）
              </span>
              {Object.values(values).some((v) => v.trim()) && (
                <button
                  type="button"
                  onClick={() => setValues({})}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0A66C2] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>重置占位符</span>
                </button>
              )}
            </div>
            <div className="grid gap-2 sm:grid-cols-2">
              {template.placeholders.map((ph) => (
                <label key={ph.key} className="block">
                  <span className="block text-[11px] font-medium text-slate-600 mb-0.5">
                    {ph.label} <code className="text-[10px] text-[#0A66C2]">{ph.key}</code>
                  </span>
                  <input
                    type="text"
                    value={values[ph.key] ?? ''}
                    onChange={(e) => setValues((prev) => ({ ...prev, [ph.key]: e.target.value }))}
                    placeholder={`例：${ph.example}`}
                    className="w-full rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs text-slate-900 focus:border-[#0A66C2] focus:outline-none"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        {/* Original English text */}
        <div
          ref={codeRef}
          className="rounded-lg border border-slate-200 bg-slate-900 p-3.5 text-sm leading-relaxed text-slate-100 whitespace-pre-wrap font-sans select-all"
        >
          {highlightedParts.map((part, idx) =>
            part.isPlaceholder ? (
              <span
                key={idx}
                className="rounded bg-amber-400/20 px-1 py-0.5 font-mono text-xs font-semibold text-amber-300"
              >
                {part.text}
              </span>
            ) : (
              <React.Fragment key={idx}>{part.text}</React.Fragment>
            )
          )}
        </div>

        {/* Chinese translation */}
        <div className="rounded-lg border border-slate-100 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700 whitespace-pre-wrap">
          <div className="mb-1 font-bold text-slate-900">中文参考翻译：</div>
          {template.chineseTranslation}
        </div>

        {/* Placeholder & Key expressions */}
        {(template.placeholders.length > 0 || template.keyExpressions.length > 0) && (
          <div className="grid gap-3 sm:grid-cols-2">
            {template.placeholders.length > 0 && (
              <div className="rounded-lg border border-slate-100 bg-white p-3">
                <div className="mb-1.5 text-xs font-bold text-slate-900">需要替换的占位符说明</div>
                <ul className="space-y-1 text-xs text-slate-600">
                  {template.placeholders.map((ph) => (
                    <li key={ph.key}>
                      <code className="rounded bg-amber-50 px-1 py-0.5 font-mono text-[11px] font-semibold text-amber-800">
                        {ph.key}
                      </code>{' '}
                      → {ph.label}（例：{ph.example}）
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {template.keyExpressions.length > 0 && (
              <div className="rounded-lg border border-slate-100 bg-white p-3">
                <div className="mb-1.5 text-xs font-bold text-slate-900">关键表达与写法拆解</div>
                <ul className="space-y-1 text-xs text-slate-600">
                  {template.keyExpressions.map((exp) => (
                    <li key={exp.phrase}>
                      <strong className="text-[#0A66C2]">{exp.phrase}</strong>：{exp.meaning}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {template.usageTip && (
          <div className="rounded-lg border border-amber-200/80 bg-amber-50/70 px-3 py-2 text-xs text-amber-950">
            <strong>实战提醒：</strong>
            {template.usageTip}
          </div>
        )}
      </div>
    </div>
  );
};
