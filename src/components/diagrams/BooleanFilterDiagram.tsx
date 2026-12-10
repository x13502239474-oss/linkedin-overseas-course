import React from 'react';

export const BooleanFilterDiagram: React.FC = () => {
  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0A66C2]">
          结构示意图 · Sales Navigator 6 维筛选与布尔逻辑拆解
        </span>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
          第 3.2 节筛选漏斗模型
        </span>
      </div>
      <div className="overflow-x-auto clean-scroll">
        <svg viewBox="0 0 740 310" className="min-w-[600px] w-full h-auto" role="img" aria-label="Sales Navigator 6 维筛选与布尔搜索公式图">
          {/* Funnel steps */}
          <rect x="14" y="16" width="218" height="40" rx="6" fill="#EDF3F8" stroke="#0A66C2" />
          <text x="26" y="40" fontSize="11.5" fontWeight="700" fill="#0F172A">1. 地理区域：美 / 德 / 英 / 澳</text>

          <rect x="24" y="64" width="198" height="40" rx="6" fill="#EDF3F8" stroke="#0A66C2" />
          <text x="36" y="88" fontSize="11.5" fontWeight="700" fill="#0F172A">2. 公司规模：11–500 / 501–5,000</text>

          <rect x="34" y="112" width="178" height="40" rx="6" fill="#EDF3F8" stroke="#0A66C2" />
          <text x="46" y="136" fontSize="11.5" fontWeight="700" fill="#0F172A">3. 目标行业：下游买方行业</text>

          <rect x="44" y="160" width="158" height="40" rx="6" fill="#0A66C2" />
          <text x="123" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">4. 布尔职位公式提纯</text>

          <rect x="54" y="208" width="138" height="40" rx="6" fill="#EDF3F8" stroke="#0A66C2" />
          <text x="123" y="232" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">5. 资历：Manager+</text>

          <rect x="64" y="256" width="118" height="40" rx="6" fill="#ECFDF5" stroke="#057642" />
          <text x="123" y="280" textAnchor="middle" fontSize="11" fontWeight="700" fill="#057642">6. 30 天发帖活跃</text>

          {/* Right Boolean Breakdown */}
          <rect x="256" y="16" width="470" height="280" rx="10" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="274" y="44" fontSize="13" fontWeight="700" fill="#0F172A">
            第 4 维：Current Job Title 布尔公式拆解（必须全大写 + 英文直引号）
          </text>

          <rect x="274" y="60" width="434" height="58" rx="8" fill="#0F172A" />
          <text x="288" y="84" fontSize="11.5" fontFamily="monospace" fill="#93C5FD">
            (&quot;Procurement&quot; OR &quot;Purchasing&quot; OR &quot;Sourcing&quot; OR &quot;Supply Chain&quot; OR &quot;Buyer&quot;)
          </text>
          <text x="288" y="104" fontSize="11.5" fontFamily="monospace" fill="#FCA5A5">
            NOT (&quot;Assistant&quot; OR &quot;Intern&quot; OR &quot;Recruiter&quot; OR &quot;Sales&quot;)
          </text>

          {/* Rules callouts */}
          <rect x="274" y="132" width="210" height="72" rx="8" fill="#FFFFFF" stroke="#C5DCF3" />
          <text x="286" y="153" fontSize="11.5" fontWeight="700" fill="#0A66C2">前半括号：包含任一采购词</text>
          <text x="286" y="172" fontSize="10.5" fill="#334155">用 OR 囊括不同公司对采购</text>
          <text x="286" y="188" fontSize="10.5" fill="#334155">主管的各种叫法，防止漏人。</text>

          <rect x="498" y="132" width="210" height="72" rx="8" fill="#FFFFFF" stroke="#FECACA" />
          <text x="510" y="153" fontSize="11.5" fontWeight="700" fill="#B91C1C">后半括号：踢出干扰岗位</text>
          <text x="510" y="172" fontSize="10.5" fill="#334155">用 NOT 直接剔除助理、实习生、</text>
          <text x="510" y="188" fontSize="10.5" fill="#334155">招聘专员和对方公司销售员。</text>

          <rect x="274" y="216" width="434" height="66" rx="8" fill="#FFFBEB" stroke="#FDE68A" />
          <text x="286" y="236" fontSize="11" fontWeight="700" fill="#B45309">2025/2026 官方语法提醒：</text>
          <text x="286" y="254" fontSize="10.5" fill="#78350F">1. AND / OR / NOT 必须全大写；2. 严禁用中文弯引号 “” 或通配符 *；</text>
          <text x="286" y="270" fontSize="10.5" fill="#78350F">3. 运算优先级：&quot;&quot; &gt; () &gt; NOT &gt; AND &gt; OR；单次搜索最多查看 2,500 结果。</text>
        </svg>
      </div>
    </div>
  );
};
