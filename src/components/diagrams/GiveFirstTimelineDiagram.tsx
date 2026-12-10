import React from 'react';

export const GiveFirstTimelineDiagram: React.FC = () => {
  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0A66C2]">
          结构示意图 · 20 天四步 Give First DM 序列 &amp; 周更 3 帖节奏
        </span>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
          第 4.2 – 4.3 节操作节奏
        </span>
      </div>
      <div className="overflow-x-auto clean-scroll">
        <svg viewBox="0 0 740 270" className="min-w-[600px] w-full h-auto" role="img" aria-label="20 天四步非推销私信时间线和每周 3 帖发布排期">
          {/* Timeline track */}
          <line x1="65" y1="62" x2="675" y2="62" stroke="#0A66C2" strokeWidth="3" />

          {/* Node 1 */}
          <circle cx="95" cy="62" r="14" fill="#0A66C2" />
          <text x="95" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">1</text>
          <rect x="20" y="88" width="152" height="82" rx="8" fill="#EDF3F8" stroke="#93C5FD" />
          <text x="32" y="108" fontSize="11" fontWeight="700" fill="#0A66C2">通过后 24 小时</text>
          <text x="32" y="126" fontSize="11.5" fontWeight="700" fill="#0F172A">感谢 + 轻破冰</text>
          <text x="32" y="144" fontSize="10" fill="#334155">确认是否负责该品类寻源</text>
          <text x="32" y="159" fontSize="10" fill="#64748B">严控 40–60 词</text>

          {/* Node 2 */}
          <circle cx="278" cy="62" r="14" fill="#0A66C2" />
          <text x="278" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">2</text>
          <rect x="202" y="88" width="152" height="82" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="214" y="108" fontSize="11" fontWeight="700" fill="#0A66C2">第 4 天</text>
          <text x="214" y="126" fontSize="11.5" fontWeight="700" fill="#0F172A">给干货 PDF 钩子</text>
          <text x="214" y="144" fontSize="10" fill="#334155">先问 Mind if I drop PDF?</text>
          <text x="214" y="159" fontSize="10" fill="#64748B">No strings attached</text>

          {/* Node 3 */}
          <circle cx="461" cy="62" r="14" fill="#0A66C2" />
          <text x="461" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">3</text>
          <rect x="385" y="88" width="152" height="82" rx="8" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="397" y="108" fontSize="11" fontWeight="700" fill="#0A66C2">第 10 天</text>
          <text x="397" y="126" fontSize="11.5" fontWeight="700" fill="#0F172A">真实案例 + 比价</text>
          <text x="397" y="144" fontSize="10" fill="#334155">40HQ 出货背书 + 二供定位</text>
          <text x="397" y="159" fontSize="10" fill="#64748B">切入 1 个 SKU 核价</text>

          {/* Node 4 */}
          <circle cx="644" cy="62" r="14" fill="#057642" />
          <text x="644" y="66" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">4</text>
          <rect x="568" y="88" width="152" height="82" rx="8" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="580" y="108" fontSize="11" fontWeight="700" fill="#057642">第 20 天</text>
          <text x="580" y="126" fontSize="11.5" fontWeight="700" fill="#0F172A">优雅收尾留后路</text>
          <text x="580" y="144" fontSize="10" fill="#334155">不再打扰 + 强调资质认证</text>
          <text x="580" y="159" fontSize="10" fill="#057642">转入周更 3 帖长线培育</text>

          {/* Content Cadence Bar */}
          <rect x="20" y="188" width="700" height="66" rx="8" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="36" y="210" fontSize="11.5" fontWeight="700" fill="#0F172A">
            同步内容触达（目标国周二–周四 8:30–10:30）：
          </text>
          <text x="36" y="232" fontSize="11" fill="#334155">
            周二 6–8 页避坑 PDF（1080×1350）  |  周四 45 秒车间实拍检测视频  |  周五 脱敏量化案例（外链放第一条评论区）
          </text>
        </svg>
      </div>
    </div>
  );
};
