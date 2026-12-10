import { CaseStudy } from '../types/course';

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-a',
    code: '实战案例 A',
    title: '苏州精密 CNC 机加工 / 汽车零部件工厂（主动开发 + 低预算再营销）',
    modeTag: '低成本主动开发 + $20/天再营销',
    background:
      '苏州某拥有 IATF16949 与 ISO9001 认证的精密 CNC 机加工源头厂（专注铝合金/不锈钢精密结构件，单客户年采购潜力 $80,000–$500,000），老板亲自带 2 名英语技术型业务，计划用极低预算在 90 天内打入德国、瑞典与英国中大型设备商及汽车二级供应链。',
    targetAudience: '德国、瑞典、英国 51–1,000 人工业设备商与汽车二级供应链企业（600 家公司的 900 位采购/工程总监）',
    totalDays: 90,
    totalBudget: '$2,900（90 天工具 + 再营销广告总投入）',
    headlineOutcome: '正式进入 2 家德国与瑞典设备大厂 AVL，签署首年框架协议 $320,000',
    headlineRoasOrRoi: '投产比超 110 倍（原手册个案结果）',
    dataDisclaimer:
      '以上全部数字均源自原手册第 8.1 节真实案例拆解，属于具备 IATF16949 认证、英语技术型团队及明确欧洲大厂交付能力背景下的个案成果，仅供学习流程与结构参考，不可视为所有工厂的普遍保证。',
    phases: [
      {
        phaseTitle: '第 1–15 天：基建与建表',
        days: 'Day 1 – Day 15',
        costAndSetup: '3 个 Sales Navigator 账号（~$300/月）+ 邮箱工具（$99/月）',
        keyActions: [
          '① 老板与 2 名业务员完成护照实名验证、重装“落地页式”个人 Profile；',
          '② 用布尔语法筛出欧洲 600 家 51–1,000 人工业设备商的 900 位采购/工程总监；',
          '③ 独立站部署免费 LinkedIn Insight Tag。',
        ],
        resultsAndReview: '3 个账号 SSI 指数 2 周内均突破 72 分；产出 600 家高精准欧洲大客户 ABM 名单表。',
        metricsSnapshot: [
          { label: '账号 SSI', value: '> 72 分' },
          { label: 'ABM 公司池', value: '600 家' },
          { label: '锁定决策人', value: '900 位' },
        ],
      },
      {
        phaseTitle: '第 16–45 天：精细破冰 + 内容',
        days: 'Day 16 – Day 45',
        costAndSetup: '主动开发 $0 广告费 + 启动 $20/天 独立站/互动暖池 Thought Leader Ads 再营销（首月耗 $600）',
        keyActions: [
          '① 每人每天严守发 15 条无推销短备注建联 + 四步 Give First 私信序列；',
          '② 老板号每周二发 1 篇《欧洲客户 CNC 精密加工公差与降本 6 页 PDF》+ 周四发 40 秒五轴加工与三坐标检测视频；',
          '③ 用 $20/天把老板高互动视频反复推给名单内大厂高管。',
        ],
        resultsAndReview:
          '30 天累计成功建联 412 位欧洲采购与工程决策人（通过率 44%），获 98 次深度私信对话（回复率 23.8%）；发出 27 份图纸核价报价单（RFQ），推进 11 次 Teams 技术视频验厂！',
        metricsSnapshot: [
          { label: '建联通过', value: '412 位 (44%)' },
          { label: '深度 DM 对话', value: '98 次 (23.8%)' },
          { label: 'RFQ 核价单', value: '27 份' },
          { label: 'Teams 视频验厂', value: '11 次' },
        ],
      },
      {
        phaseTitle: '第 46–90 天：打样与签约',
        days: 'Day 46 – Day 90',
        costAndSetup: '90 天总工具 + 再营销广告总投入仅 $2,900',
        keyActions: [
          '针对 11 家高意向客户执行“免费/成本价 7 天极速 CNC 打样 + 附全套 CMM 三坐标检测报告”；',
          '同步建联对方品质经理加速审核（多线程跟进）。',
        ],
        resultsAndReview:
          '成功寄出 9 批精密样件，8 批一次通过检测！第 90 天内正式进入 2 家德国与瑞典设备大厂的合格供应商名录并签署首年框架协议（合计首年订单额 $320,000），投产比超 110 倍！',
        metricsSnapshot: [
          { label: '寄出精密样件', value: '9 批' },
          { label: '一次检测通过', value: '8 批' },
          { label: '进 AVL 大厂', value: '2 家' },
          { label: '首年框架协议', value: '$320,000' },
        ],
      },
    ],
    funnelData: [
      { stage: 'ABM 锁定决策人', count: 900, unit: '人', note: '600 家欧洲设备商' },
      { stage: '成功建联好友', count: 412, unit: '人', note: '通过率 44%' },
      { stage: '深度私信对话', count: 98, unit: '次', note: '回复率 23.8%' },
      { stage: '发出 RFQ 核价单', count: 27, unit: '份', note: '图纸报价' },
      { stage: 'Teams 视频验厂', count: 11, unit: '次', note: '高意向客户' },
      { stage: '寄出精密样件', count: 9, unit: '批', note: '8 批一次通过' },
      { stage: '录入 AVL 并签约', count: 2, unit: '家', note: '首年协议 $320,000' },
    ],
    budgetData: [
      { label: '3 个 Sales Navigator（3 个月）', amountUsd: 900, sharePct: 31 },
      { label: '邮箱查找与校验工具', amountUsd: 300, sharePct: 10 },
      { label: 'Thought Leader 再营销广告', amountUsd: 1700, sharePct: 59 },
    ],
    breakdown12: [
      {
        index: 1,
        question: '企业当时面临什么获客问题？',
        answer:
          '具备强认证（IATF16949/ISO9001）和高单客年采购潜力（$80k–$500k），但需要以极低预算在 90 天内直接打入欧洲德国、瑞典、英国中大型设备商和汽车二级供应链，传统渠道很难绕开大厂前台找到工程和采购决策人。',
      },
      {
        index: 2,
        question: '为什么选择 LinkedIn？',
        answer:
          '因为目标客户年采购潜力高且决策链专业透明，LinkedIn 能直接锁定欧洲工业设备商的采购总监与工程总监，配合工厂实拍视频与认证展示能在短时间建立重资产制造业的信任感。',
      },
      {
        index: 3,
        question: '目标客户是谁？',
        answer: '德国、瑞典、英国 51–1,000 人工业设备商与汽车二级供应链企业的采购总监与工程总监。',
      },
      {
        index: 4,
        question: '如何建立客户名单？',
        answer: '用 3 个 Sales Navigator 账号配合第 3.2 节布尔搜索语法，在第 1–15 天筛出欧洲 600 家目标企业的 900 位采购/工程总监，形成 ABM 名单表并搭配邮箱工具。',
      },
      {
        index: 5,
        question: '如何安排主动开发？',
        answer: '老板带 2 名英语技术型业务，每人每天严守发送 15 条无推销短备注建联请求（控量防封），通过后执行四步 Give First 私信序列。',
      },
      {
        index: 6,
        question: '广告预算如何分配？',
        answer:
          '90 天工具与再营销合计仅 $2,900：3 个 Sales Navigator 约 $300/月 + 邮箱工具约 $99/月；主动开发期广告费 $0，从第 16 天起用 $20/天（首月 $600）把老板视频精准再营销给暖池与独立站访客。',
      },
      {
        index: 7,
        question: '广告与内容素材如何制作？',
        answer:
          '老板个人号每周二发《欧洲客户 CNC 精密加工公差与降本 6 页 PDF》，每周四发 40 秒五轴加工与 CMM 三坐标检测实拍视频，并用 Thought Leader Ads 加热高互动视频给名单大厂高管看。',
      },
      {
        index: 8,
        question: '如何跟进客户？',
        answer:
          '拿到对话后推进图纸核价（RFQ）和 Teams 技术视频验厂；对 11 家高意向客户启动 7 天极速 CNC 打样并附全套 CMM 检测报告，同时通过多线程同步建联对方品质经理加速审核。',
      },
      {
        index: 9,
        question: '每个阶段取得了什么结果？',
        answer:
          '前 15 天 3 个账号 SSI 均破 72 分并建好 600 家名单；第 16–45 天建联 412 位决策人（44%）、获 98 次对话（23.8%）、发 27 份 RFQ、推进 11 次视频验厂；第 46–90 天寄样 9 批、8 批一次过检。',
      },
      {
        index: 10,
        question: '最终成交结果是什么？',
        answer: '第 90 天内正式进入 2 家德国与瑞典设备大厂的合格供应商名录（AVL），签署首年框架协议合计 $320,000（总投入 $2,900，投产比超 110 倍）。',
      },
      {
        index: 11,
        question: '哪些做法值得借鉴？',
        answer:
          '① 先花 15 天把护照认证、落地页 Profile、SSI 和 Insight Tag 打牢；② 老板亲自发车间检测专业内容并只用 $20/天做精准再营销；③ 主动建联品质经理多线程破局；④ 用 7 天极速打样+CMM 报告打消大厂顾虑。',
      },
      {
        index: 12,
        question: '哪些结果不能直接复制？',
        answer:
          '该厂本身已具备 IATF16949/ISO9001 硬核认证、五轴加工与三坐标检测设备、7 天极速打样交付力以及英语技术型业务团队，且首年框架协议 $320,000 属于特定工业大厂订单；若工厂缺乏认证或打样慢，单纯照搬话术无法达到同等转化率。',
      },
    ],
    chapterSlug: 'ch-08',
    sectionId: 'sec-8-1',
  },
  {
    id: 'case-b',
    code: '实战案例 B',
    title: '深圳工商业光伏与储能系统厂商（纯付费 ABM 精准轰炸）',
    modeTag: '纯付费 ABM 轰炸 · $6,000 预算',
    background:
      '深圳某具备 UL9540 / CE 全套认证的工商业储能柜与光伏逆变器源头厂商（单项目货值 $80,000–$350,000），希望在 90 天内快速切入美国德州、加州与澳大利亚工商业 EPC 工程总包商（Solar EPC Contractors），批准 90 天测试预算 $6,000。',
    targetAudience: '美国德州、加州与澳大利亚 850 家工商业光伏 EPC 工程总包商（VP / Director / Owner 级别高管）',
    totalDays: 90,
    totalBudget: '$6,000（90 天测试广告总消耗）',
    headlineOutcome: '获 89 条美澳 EPC 决策人线索（有效高管率 78.6%），第 82 天签约德州首笔采购合同 $185,000',
    headlineRoasOrRoi: 'ROAS 30.8 倍（另有 3 个超 $20 万项目入终审，原手册个案结果）',
    dataDisclaimer:
      '以上全部数字均源自原手册第 8.2 节真实案例拆解，依赖企业已持有 UL9540/CE 全套认证、本地代理现场技术协同能力以及单项目 $80k–$350k 高货值特征，属于真实个案复盘，不构成任何账户的固定回报承诺。',
    phases: [
      {
        phaseTitle: '第 1–20 天：ABM 冷启动',
        days: 'Day 1 – Day 20',
        costAndSetup: '日预算 $65（耗 $1,300），新建 2 个独立系列：系列 1 上传 850 家美澳 Solar EPC 公司名单 + 叠加 VP/Director/Owner；系列 2 行业+职能资历精准组',
        keyActions: [
          '① 彻底关闭 Audience Expansion 与站外联盟，全线用手动出价（Manual CPC 设 $6.2）；',
          '② 投出 1 份 9 页 Document Ad《2026 美澳工商业储能项目 ROI 与 UL 合规选型白皮书》（第 3 页弹出工作邮箱 Lead Gen Form）+ 1 条技术总监实测 Thought Leader Ad。',
        ],
        resultsAndReview:
          '手动出价实测实际 CPC 仅 $5.8（比自动出价省 45%！）；Document Ad 表单完成率达 14.2%，前 20 天获 18 条真实 EPC 高管表单（CPL $72.2）。查看 Demographics 排除了 2 个无关咨询顾问职位。',
        metricsSnapshot: [
          { label: '阶段消耗', value: '$1,300' },
          { label: '实际 CPC', value: '$5.8' },
          { label: '表单完成率', value: '14.2%' },
          { label: '高管表单', value: '18 条 (CPL $72.2)' },
        ],
      },
      {
        phaseTitle: '第 21–60 天：精准放量 + 再营销',
        days: 'Day 21 – Day 60',
        costAndSetup: '日预算稳定在 $70（40 天耗 $2,800），拆分 $20/天专门对前 20 天下载过白皮书与访问官网的高管跑再营销',
        keyActions: [
          '再营销广告放美国加州实景工商业储能并网案例视频 + 邀约预约 15 分钟技术方案评估；',
          '业务员同步在 LinkedIn 建联填表高管 + 发定制电价收益测算表。',
        ],
        resultsAndReview:
          '40 天再斩获 44 条精准 EPC 决策人线索（平均 CPL 压低至 $63.6），累计推进 16 家美澳工程总包商进入项目技术选型与商务报价阶段。',
        metricsSnapshot: [
          { label: '阶段消耗', value: '$2,800' },
          { label: '新增线索', value: '44 条' },
          { label: '平均 CPL', value: '$63.6' },
          { label: '进入报价', value: '16 家 EPC' },
        ],
      },
      {
        phaseTitle: '第 61–90 天：多触点逼单成交',
        days: 'Day 61 – Day 90',
        costAndSetup: '最后 30 天耗 $1,900（90 天总消耗 $6,000），聚焦对进入报价阶段的目标公司全员决策链持续投放装柜发货与质保背书广告',
        keyActions: ['工程团队联合海外本地代理完成现场技术答疑与 UL 认证核验，推动首单样板项目落地。'],
        resultsAndReview:
          '90 天总计：共获 89 条高含金量美澳 EPC 决策人线索（有效高管率 78.6%），第 82 天成功签约美国德州一家中型 EPC 工程商首笔工商业储能采购合同 $185,000（ROAS 高达 30.8 倍），另有 3 个超 $20 万项目进入终审流程！',
        metricsSnapshot: [
          { label: '90 天总线索', value: '89 条' },
          { label: '有效高管率', value: '78.6%' },
          { label: '第 82 天签约', value: '$185,000' },
          { label: '整体 ROAS', value: '30.8x' },
        ],
      },
    ],
    funnelData: [
      { stage: 'ABM 目标 EPC 公司', count: 850, unit: '家', note: '美澳工商业总包商' },
      { stage: '90 天总线索表单', count: 89, unit: '条', note: '有效高管率 78.6%' },
      { stage: '推进技术选型与报价', count: 16, unit: '家', note: '第 21–60 天阶段成果' },
      { stage: '超 $20 万终审项目', count: 3, unit: '个', note: '第 90 天跟进中' },
      { stage: '首单正式签约落地', count: 1, unit: '家', note: '德州 EPC $185,000' },
    ],
    budgetData: [
      { label: '第 1–20 天 ABM 冷启动（$65/天）', amountUsd: 1300, sharePct: 22 },
      { label: '第 21–60 天放量+再营销（$70/天）', amountUsd: 2800, sharePct: 47 },
      { label: '第 61–90 天报价池全链背书（~$63/天）', amountUsd: 1900, sharePct: 31 },
    ],
    breakdown12: [
      {
        index: 1,
        question: '企业当时面临什么获客问题？',
        answer:
          '工商业储能项目单值高达 $80,000–$350,000，企业需要在 90 天试错期内用 $6,000 预算快速触达美国德州、加州与澳大利亚的工商业光伏 EPC 工程总包商决策层。',
      },
      {
        index: 2,
        question: '为什么选择 LinkedIn？',
        answer:
          '单项目高客单完全覆盖 LinkedIn 获客成本；且通过 Matched Audiences 可以直接把 850 家美澳 Solar EPC 公司名单传进去只打 VP/Director/Owner，避免预算浪费到普通光伏安装工或散户上。',
      },
      {
        index: 3,
        question: '目标客户是谁？',
        answer: '美国德州、加州和澳大利亚 850 家工商业光伏 EPC 工程总包商的企业老板、副总裁和总监。',
      },
      {
        index: 4,
        question: '如何建立客户名单？',
        answer: '事先整理 850 家美澳 Solar EPC 公司列表上传至 LinkedIn Matched Audiences，同时建一条“行业 + 职能资历”系列做增量对照。',
      },
      {
        index: 5,
        question: '如何安排主动开发与人工配合？',
        answer:
          '付费广告抓回高管表单后，业务员并非等死客户，而是同步在 LinkedIn 主动建联填表高管，并发送定制电价收益测算表推进技术评估。',
      },
      {
        index: 6,
        question: '广告预算如何分配？',
        answer:
          '总计 $6,000 拆三段节奏：前 20 天 $65/天（耗 $1,300）冷启动测试；第 21–60 天 $70/天（耗 $2,800），其中拆出 $20/天专项再营销；第 61–90 天耗 $1,900 持续背书报价池。',
      },
      {
        index: 7,
        question: '广告素材如何制作？',
        answer:
          '冷启动用 9 页《2026 美澳工商业储能项目 ROI 与 UL 合规选型白皮书》Document Ad（第 3 页弹工作邮箱表单）+ 技术总监实测 Thought Leader Ad；再营销用加州实景并网案例视频；冲刺期用装柜发货与质保背书素材。',
      },
      {
        index: 8,
        question: '如何跟进客户？',
        answer:
          '第 2 阶段业务员发定制收益测算并邀约 15 分钟技术方案评估；第 3 阶段工程团队联合海外本地代理完成现场技术答疑与 UL 认证核验，加速德州客户拍板。',
      },
      {
        index: 9,
        question: '每个阶段取得了什么结果？',
        answer:
          '前 20 天：CPC $5.8、表单完成率 14.2%、18 条表单（CPL $72.2），且据 Demographics 排除 2 个咨询职位；第 21–60 天：新增 44 条线索、CPL 降至 $63.6、16 家进选型报价；第 61–90 天累计 89 条线索、78.6% 有效高管率。',
      },
      {
        index: 10,
        question: '最终成交结果是什么？',
        answer: '第 82 天签约美国德州中型 EPC 工程商首单 $185,000（ROAS 30.8 倍），另有 3 个超 $20 万项目进入终审流程。',
      },
      {
        index: 11,
        question: '哪些做法值得借鉴？',
        answer:
          '① 全线关闭 Audience Expansion 与站外联盟、Manual CPC 控在 $6.2 压出 $5.8 实际点击成本；② Document Ad 第 3 页弹出工作邮箱表单兼顾留资率与质量；③ 看 Demographics 及时排除咨询顾问；④ 报价期持续对决策链做装柜与质保背书投放。',
      },
      {
        index: 12,
        question: '哪些结果不能直接复制？',
        answer:
          '该项目具备 UL9540 / CE 全套高门槛合规认证、海外本地代理现场支持以及 $80k–$350k 的大工程体量，这些决定了第 82 天能够签约落地；低认证壁垒或无线下工程交付支撑的品类切忌盲目按 $6,000 套算 30.8 倍 ROAS。',
      },
    ],
    chapterSlug: 'ch-08',
    sectionId: 'sec-8-2',
  },
];
