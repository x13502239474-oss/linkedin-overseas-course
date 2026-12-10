import React from 'react';

export const AvlFunnelDiagram: React.FC = () => {
  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0A66C2]">
          结构示意图 · 欧美大厂 AVL 合格供应商五步闭环 &amp; 多角色围点打援
        </span>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
          第 7.2 节长周期大单成交模型
        </span>
      </div>
      <div className="overflow-x-auto clean-scroll">
        <svg viewBox="0 0 740 270" className="min-w-[600px] w-full h-auto" role="img" aria-label="欧美大厂 AVL 五步转化漏斗与多线程三角色围点打援图">
          {/* 5-step horizontal chevron boxes */}
          <rect x="14" y="22" width="132" height="66" rx="8" fill="#EDF3F8" stroke="#93C5FD" />
          <text x="80" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0A66C2">1. 破冰建信</text>
          <text x="80" y="68" textAnchor="middle" fontSize="10" fill="#334155">2h 邮件+领英短私信</text>

          <rect x="158" y="22" width="132" height="66" rx="8" fill="#EDF3F8" stroke="#93C5FD" />
          <text x="224" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0A66C2">2. 评估与打样</text>
          <text x="224" y="68" textAnchor="middle" fontSize="10" fill="#334155">1 SKU 核价 + 15m 会议</text>

          <rect x="302" y="22" width="132" height="66" rx="8" fill="#EDF3F8" stroke="#93C5FD" />
          <text x="368" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0A66C2">3. 试产 / 验厂</text>
          <text x="368" y="68" textAnchor="middle" fontSize="10" fill="#334155">Teams 验厂+检测报告</text>

          <rect x="446" y="22" width="132" height="66" rx="8" fill="#0A66C2" />
          <text x="512" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">4. 录入 AVL</text>
          <text x="512" y="68" textAnchor="middle" fontSize="10" fill="#E0F2FE">进入合格供应商白名单</text>

          <rect x="590" y="22" width="136" height="66" rx="8" fill="#057642" />
          <text x="658" y="47" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">5. 年度框架单</text>
          <text x="658" y="68" textAnchor="middle" fontSize="10" fill="#D1FAE5">二供切入 → 放量采购</text>

          {/* Multithreading Block */}
          <rect x="14" y="112" width="712" height="140" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="32" y="138" fontSize="12.5" fontWeight="700" fill="#0F172A">
            Multithreading 多角色围点打援：不要只死磕 1 个采购员！
          </text>

          <rect x="32" y="154" width="210" height="80" rx="8" fill="#FFFFFF" stroke="#93C5FD" />
          <text x="44" y="176" fontSize="11.5" fontWeight="700" fill="#0A66C2">采购总监 / 经理</text>
          <text x="44" y="196" fontSize="10.5" fill="#334155">切入：Backup Supplier（二供）</text>
          <text x="44" y="214" fontSize="10.5" fill="#334155">钩子：Free Benchmark Quote</text>

          <rect x="265" y="154" width="210" height="80" rx="8" fill="#FFFFFF" stroke="#6EE7B7" />
          <text x="277" y="176" fontSize="11.5" fontWeight="700" fill="#057642">质量经理 Quality Manager</text>
          <text x="277" y="196" fontSize="10.5" fill="#334155">切入：ISO / IATF / UL 认证实力</text>
          <text x="277" y="214" fontSize="10.5" fill="#334155">材料：CMM 全套检测报告</text>

          <rect x="498" y="154" width="210" height="80" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="510" y="176" fontSize="11.5" fontWeight="700" fill="#0F172A">研发/工艺 R&amp;D Engineer</text>
          <text x="510" y="196" fontSize="10.5" fill="#334155">切入：公差能力与结构降本优化</text>
          <text x="510" y="214" fontSize="10.5" fill="#334155">钩子：15-Min Engineering Call</text>
        </svg>
      </div>
    </div>
  );
};
