import React from 'react';

export const CampaignSwitchesDiagram: React.FC = () => {
  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#B91C1C]">
          结构示意图 · Campaign Manager 必关三大烧钱开关 &amp; 手动调价阶梯
        </span>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
          界面选项示意图（非平台实时截图）
        </span>
      </div>
      <div className="overflow-x-auto clean-scroll">
        <svg viewBox="0 0 740 280" className="min-w-[600px] w-full h-auto" role="img" aria-label="三大烧钱默认开关关闭对比与手动竞价调价步骤图">
          {/* Switch 1 */}
          <rect x="16" y="18" width="224" height="128" rx="10" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="30" y="42" fontSize="11.5" fontWeight="700" fill="#B91C1C">开关 1 · 受众设置底部</text>
          <text x="30" y="64" fontSize="12" fontWeight="700" fill="#0F172A">Enable Audience Expansion</text>
          <rect x="30" y="76" width="196" height="28" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="40" y="84" width="12" height="12" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="60" y="94" fontSize="11" fontWeight="700" fill="#B91C1C">必须取消勾选！</text>
          <text x="30" y="124" fontSize="10.5" fill="#475569">防系统把预算扩到无关行业和低职级</text>

          {/* Switch 2 */}
          <rect x="258" y="18" width="224" height="128" rx="10" fill="#FEF2F2" stroke="#FCA5A5" />
          <text x="272" y="42" fontSize="11.5" fontWeight="700" fill="#B91C1C">开关 2 · 版位设置区</text>
          <text x="272" y="64" fontSize="12" fontWeight="700" fill="#0F172A">LinkedIn Audience Network</text>
          <rect x="272" y="76" width="196" height="28" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="282" y="84" width="12" height="12" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="302" y="94" fontSize="11" fontWeight="700" fill="#B91C1C">必须取消勾选！</text>
          <text x="272" y="124" fontSize="10.5" fill="#475569">避开第三方 App 误触点击，只投主站</text>

          {/* Switch 3 */}
          <rect x="500" y="18" width="224" height="128" rx="10" fill="#EDF3F8" stroke="#0A66C2" />
          <text x="514" y="42" fontSize="11.5" fontWeight="700" fill="#0A66C2">开关 3 · 预算与竞价策略</text>
          <text x="514" y="64" fontSize="12" fontWeight="700" fill="#0F172A">弃自动 · 切 Manual Bidding</text>
          <rect x="514" y="76" width="196" height="28" rx="6" fill="#FFFFFF" stroke="#93C5FD" />
          <circle cx="528" cy="90" r="5" fill="#0A66C2" />
          <text x="540" y="94" fontSize="11" fontWeight="700" fill="#0A66C2">选择 Manual CPC 手动出价</text>
          <text x="514" y="124" fontSize="10.5" fill="#334155">避免 Maximum Delivery 跑出 $12–$18</text>

          {/* Manual Bidding Example Bar */}
          <rect x="16" y="164" width="708" height="98" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="32" y="190" fontSize="12" fontWeight="700" fill="#0F172A">
            原手册手动竞价省钱示例（实测可降本 30%–50%）
          </text>

          <rect x="32" y="204" width="196" height="44" rx="6" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="44" y="222" fontSize="10.5" fill="#64748B">Step 1 · 看系统建议区间</text>
          <text x="44" y="239" fontSize="12" fontWeight="700" fill="#0F172A">例：$8.0 – $14.0</text>

          <text x="239" y="230" fontSize="16" fontWeight="700" fill="#0A66C2">→</text>

          <rect x="262" y="204" width="212" height="44" rx="6" fill="#EDF3F8" stroke="#0A66C2" />
          <text x="274" y="222" fontSize="10.5" fill="#0A66C2">Step 2 · 下限再低 15%–20%</text>
          <text x="274" y="239" fontSize="12" fontWeight="700" fill="#0F172A">起投设 $6.5 跑 48 小时</text>

          <text x="486" y="230" fontSize="16" fontWeight="700" fill="#0A66C2">→</text>

          <rect x="510" y="204" width="198" height="44" rx="6" fill="#ECFDF5" stroke="#057642" />
          <text x="522" y="222" fontSize="10.5" fill="#057642">Step 3 · 按消耗微调</text>
          <text x="522" y="239" fontSize="12" fontWeight="700" fill="#0F172A">曝光太慢才每次 +$0.5</text>
        </svg>
      </div>
    </div>
  );
};
