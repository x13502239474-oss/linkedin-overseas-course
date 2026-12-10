import React from 'react';

export const DualEngineMapDiagram: React.FC = () => {
  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0A66C2]">
          结构示意图 · 四阶段双引擎获客全局地图
        </span>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
          依据原手册第 1 章与全书地图绘制
        </span>
      </div>
      <div className="overflow-x-auto clean-scroll">
        <svg
          viewBox="0 0 760 330"
          className="min-w-[620px] w-full h-auto"
          role="img"
          aria-label="LinkedIn 四阶段主动开发加付费 ABM 双引擎获客地图"
        >
          <defs>
            <marker id="arrowBlue" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#0A66C2" />
            </marker>
            <marker id="arrowSlate" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,0 L8,4 L0,8 Z" fill="#64748B" />
            </marker>
          </defs>

          {/* Stage 1 */}
          <rect x="12" y="20" width="166" height="128" rx="10" fill="#EDF3F8" stroke="#0A66C2" strokeWidth="1.5" />
          <text x="24" y="44" fontSize="11" fontWeight="700" fill="#0A66C2">第一阶段 · 基建门面</text>
          <text x="24" y="64" fontSize="13" fontWeight="700" fill="#0F172A">第 1–2 章</text>
          <text x="24" y="86" fontSize="11" fill="#334155">• 算清 LTV 客单价生死线</text>
          <text x="24" y="104" fontSize="11" fill="#334155">• 5 条防封红线 + Persona</text>
          <text x="24" y="122" fontSize="11" fill="#334155">• 落地页 Profile + 公司页</text>
          <text x="24" y="138" fontSize="11" fill="#334155">• Insight Tag + CAPI 埋点</text>

          <line x1="178" y1="84" x2="202" y2="84" stroke="#0A66C2" strokeWidth="1.8" markerEnd="url(#arrowBlue)" />

          {/* Stage 2 */}
          <rect x="206" y="20" width="166" height="128" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="218" y="44" fontSize="11" fontWeight="700" fill="#057642">第二阶段 · 免费主动引擎</text>
          <text x="218" y="64" fontSize="13" fontWeight="700" fill="#0F172A">第 3–4 章</text>
          <text x="218" y="86" fontSize="11" fill="#334155">• Sales Navigator 6 维筛选</text>
          <text x="218" y="104" fontSize="11" fill="#334155">• 布尔搜索 + ABM 黄金表</text>
          <text x="218" y="122" fontSize="11" fill="#334155">• 4 步 Give First 非推销 DM</text>
          <text x="218" y="138" fontSize="11" fill="#334155">• 周更 3 帖 PDF 轮播吸粉</text>

          <line x1="372" y1="84" x2="396" y2="84" stroke="#0A66C2" strokeWidth="1.8" markerEnd="url(#arrowBlue)" />

          {/* Stage 3 */}
          <rect x="400" y="20" width="166" height="128" rx="10" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="412" y="44" fontSize="11" fontWeight="700" fill="#0A66C2">第三阶段 · 精准付费 ABM</text>
          <text x="412" y="64" fontSize="13" fontWeight="700" fill="#0F172A">第 5–6 章</text>
          <text x="412" y="86" fontSize="11" fill="#334155">• Thought Leader Ads 加热</text>
          <text x="412" y="104" fontSize="11" fill="#334155">• Document Ads 白皮书留资</text>
          <text x="412" y="122" fontSize="11" fill="#334155">• 公司名单 CSV 定向轰炸</text>
          <text x="412" y="138" fontSize="11" fill="#334155">• 关 3 大开关 + 手动出价</text>

          <line x1="566" y1="84" x2="590" y2="84" stroke="#0A66C2" strokeWidth="1.8" markerEnd="url(#arrowBlue)" />

          {/* Stage 4 */}
          <rect x="594" y="20" width="154" height="128" rx="10" fill="#F8FAFC" stroke="#0F172A" strokeWidth="1.5" />
          <text x="606" y="44" fontSize="11" fontWeight="700" fill="#0F172A">第四阶段 · 成交复盘</text>
          <text x="606" y="64" fontSize="13" fontWeight="700" fill="#0F172A">第 7–8 章</text>
          <text x="606" y="86" fontSize="11" fill="#334155">• SSI 与职位透视排查</text>
          <text x="606" y="104" fontSize="11" fill="#334155">• 2 小时多触点 + 二供切入</text>
          <text x="606" y="122" fontSize="11" fill="#334155">• 多角色进大厂 AVL 白名单</text>
          <text x="606" y="138" fontSize="11" fill="#334155">• 90 天双模式实盘复盘</text>

          {/* Bottom LTV + Synergy Band */}
          <rect x="12" y="176" width="736" height="136" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <text x="28" y="202" fontSize="12" fontWeight="700" fill="#0F172A">
            多渠道协同与客单价配比底层规则（第 1.2 – 1.3 节）
          </text>

          <rect x="28" y="216" width="218" height="80" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="40" y="236" fontSize="11" fontWeight="700" fill="#475569">LTV &lt; $5,000</text>
          <text x="40" y="254" fontSize="12" fontWeight="700" fill="#0F172A">100% 免费主动开发</text>
          <text x="40" y="274" fontSize="10.5" fill="#64748B">严禁冷启动烧付费广告，专攻 SN</text>

          <rect x="268" y="216" width="224" height="80" rx="8" fill="#FFFFFF" stroke="#C5DCF3" />
          <text x="280" y="236" fontSize="11" fontWeight="700" fill="#0A66C2">$5,000 – $20,000</text>
          <text x="280" y="254" fontSize="12" fontWeight="700" fill="#0F172A">80% 主动 + 20% 再营销</text>
          <text x="280" y="274" fontSize="10.5" fill="#64748B">$15–$25/天追击独立站访客（≥300人）</text>

          <rect x="514" y="216" width="218" height="80" rx="8" fill="#EDF3F8" stroke="#0A66C2" />
          <text x="526" y="236" fontSize="11" fontWeight="700" fill="#0A66C2">$20,000 – $500,000+</text>
          <text x="526" y="254" fontSize="12" fontWeight="700" fill="#0F172A">主动开发 + ABM 全面引爆</text>
          <text x="526" y="274" fontSize="10.5" fill="#334155">300–1,000 家名单轰炸 + SN 同步逼单</text>
        </svg>
      </div>
    </div>
  );
};
