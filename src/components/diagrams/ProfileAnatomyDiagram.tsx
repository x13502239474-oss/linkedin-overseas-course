import React from 'react';

export const ProfileAnatomyDiagram: React.FC = () => {
  return (
    <div className="my-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#0A66C2]">
          结构示意图 · B2B 落地页式个人档案（Profile）解剖图
        </span>
        <span className="rounded bg-slate-100 px-2 py-0.5 text-[11px] text-slate-600">
          界面位置示意（非实时平台截图）
        </span>
      </div>
      <div className="overflow-x-auto clean-scroll">
        <svg viewBox="0 0 740 420" className="min-w-[600px] w-full h-auto" role="img" aria-label="B2B 落地页式个人档案六大模块结构图">
          {/* Outer Profile Card */}
          <rect x="16" y="14" width="460" height="390" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

          {/* Banner */}
          <rect x="16" y="14" width="460" height="96" rx="12" fill="#0A66C2" />
          <rect x="16" y="88" width="460" height="22" fill="#0A66C2" />
          <text x="150" y="48" fontSize="11" fontWeight="700" fill="#DBEAFE">1584 × 396px 背景横幅 (Banner)</text>
          <text x="150" y="68" fontSize="12" fontWeight="700" fill="#FFFFFF">ISO/IATF 16949 Precision CNC Factory</text>
          <text x="150" y="86" fontSize="10.5" fill="#E0F2FE">30% Cost Reduction | Global DDP | Website &amp; Email</text>

          {/* Avatar */}
          <circle cx="76" cy="108" r="38" fill="#F8FAFC" stroke="#FFFFFF" strokeWidth="4" />
          <circle cx="76" cy="108" r="35" fill="#E2E8F0" />
          <text x="76" y="105" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0F172A">职业头像</text>
          <text x="76" y="120" textAnchor="middle" fontSize="9.5" fill="#475569">纯色半身微笑</text>

          {/* Name + Verified Badge */}
          <text x="36" y="168" fontSize="15" fontWeight="700" fill="#0F172A">Simon Xia</text>
          <rect x="114" y="154" width="78" height="20" rx="10" fill="#EDF3F8" stroke="#0A66C2" />
          <text x="153" y="168" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0A66C2">✓ 蓝盾认证</text>

          {/* Headline */}
          <rect x="34" y="182" width="424" height="46" rx="6" fill="#F8FAFC" stroke="#C5DCF3" />
          <text x="44" y="200" fontSize="10.5" fontWeight="700" fill="#0A66C2">头衔 Headline（220 字符公式）：</text>
          <text x="44" y="218" fontSize="10.5" fill="#1E293B">Helping US &amp; EU OEMs Cut CNC Costs by 25% | 15-Yr ISO9001 Direct Factory</text>

          {/* Featured */}
          <text x="36" y="250" fontSize="11.5" fontWeight="700" fill="#0F172A">精选区 Featured（3 个必挂抓手）</text>
          <rect x="36" y="260" width="134" height="58" rx="6" fill="#EDF3F8" stroke="#93C5FD" />
          <text x="46" y="280" fontSize="10.5" fontWeight="700" fill="#0A66C2">① 2026 PDF 目录</text>
          <text x="46" y="298" fontSize="9.5" fill="#334155">公司实力+产品手册</text>

          <rect x="180" y="260" width="134" height="58" rx="6" fill="#EDF3F8" stroke="#93C5FD" />
          <text x="190" y="280" fontSize="10.5" fontWeight="700" fill="#0A66C2">② 60s 车间视频</text>
          <text x="190" y="298" fontSize="9.5" fill="#334155">产线+质检实拍</text>

          <rect x="324" y="260" width="134" height="58" rx="6" fill="#EDF3F8" stroke="#93C5FD" />
          <text x="334" y="280" fontSize="10.5" fontWeight="700" fill="#0A66C2">③ 独立站报价页</text>
          <text x="334" y="298" fontSize="9.5" fill="#334155">预约验厂直达链接</text>

          {/* About */}
          <rect x="36" y="330" width="422" height="60" rx="6" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="46" y="348" fontSize="11" fontWeight="700" fill="#0F172A">关于我 About 三段式：</text>
          <text x="46" y="365" fontSize="10" fill="#334155">前 3 行讲买家痛点 → 中段 4 个 Bullet 摆产能/公差/MOQ/认证 →</text>
          <text x="46" y="380" fontSize="10" fill="#334155">结尾直留工作邮箱与 WhatsApp</text>

          {/* Right Callout Legend */}
          <rect x="498" y="20" width="226" height="378" rx="10" fill="#F8FAFC" stroke="#E2E8F0" />
          <text x="514" y="46" fontSize="12" fontWeight="700" fill="#0F172A">零基础改造核心检查点</text>

          <text x="514" y="76" fontSize="11" fontWeight="700" fill="#0A66C2">1. Banner 避开左下角</text>
          <text x="514" y="94" fontSize="10" fill="#475569">左下角会被头像遮挡，</text>
          <text x="514" y="109" fontSize="10" fill="#475569">定位标语放右侧最安全。</text>

          <text x="514" y="140" fontSize="11" fontWeight="700" fill="#0A66C2">2. Verify via Persona</text>
          <text x="514" y="158" fontSize="10" fill="#475569">姓名需匹配护照拼音，</text>
          <text x="514" y="173" fontSize="10" fill="#475569">拿蓝盾提升防封与通过率。</text>

          <text x="514" y="204" fontSize="11" fontWeight="700" fill="#0A66C2">3. 禁止求职简历口吻</text>
          <text x="514" y="222" fontSize="10" fill="#475569">别只写 Sales Manager，</text>
          <text x="514" y="237" fontSize="10" fill="#475569">改成帮谁省多少成本/交期。</text>

          <text x="514" y="268" fontSize="11" fontWeight="700" fill="#0A66C2">4. 关联 Company Page</text>
          <text x="514" y="286" fontSize="10" fill="#475569">所有业务员把工作经历绑定</text>
          <text x="514" y="301" fontSize="10" fill="#475569">到官方公司主页形成规模感。</text>

          <text x="514" y="334" fontSize="11" fontWeight="700" fill="#057642">5. SSI 健康度自检</text>
          <text x="514" y="352" fontSize="10" fill="#475569">原手册建议维持 &gt; 70 分</text>
          <text x="514" y="367" fontSize="10" fill="#475569">(现需 SN 权限查看面板)。</text>
        </svg>
      </div>
    </div>
  );
};
