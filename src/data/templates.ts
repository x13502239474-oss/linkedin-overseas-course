import { EnglishTemplate } from '../types/course';

export const ENGLISH_TEMPLATES: EnglishTemplate[] = [
  {
    id: 'tpl-headline',
    category: '档案门面',
    title: '个人档案头衔（Headline）高转化公式与范例',
    chapterSlug: 'ch-02',
    sectionId: 'sec-2-2',
    audienceAndScene:
      '用于个人 Profile 顶部最核心的 220 字符位置。适合精密制造/OEM 工厂老板与外贸业务员，替代传统的“Sales Manager at XXX”。',
    englishText:
      'Helping [Target Market & Buyer, e.g., US & EU OEMs] [Core Value / Cost Saving, e.g., Cut CNC Machining Costs by 25%] | [Authority & Proof, e.g., 15-Year ISO9001 & IATF16949 Direct Factory] | [Key Advantage, e.g., Fast 7-Day Prototyping]',
    chineseTranslation:
      '帮助欧美 OEM 客户降低 25% CNC 机加工成本 | 15 年 ISO9001 与 IATF16949 认证源头直供工厂 | 7 天快速打样交付',
    placeholders: [
      { key: '[Target Market & Buyer, e.g., US & EU OEMs]', label: '目标市场与买家类型', example: 'US & EU OEMs' },
      { key: '[Core Value / Cost Saving, e.g., Cut CNC Machining Costs by 25%]', label: '核心降本或提效价值', example: 'Cut CNC Machining Costs by 25%' },
      { key: '[Authority & Proof, e.g., 15-Year ISO9001 & IATF16949 Direct Factory]', label: '资质年份与权威认证', example: '15-Year ISO9001 & IATF16949 Direct Factory' },
      { key: '[Key Advantage, e.g., Fast 7-Day Prototyping]', label: '差异化交付优势', example: 'Fast 7-Day Prototyping' },
    ],
    keyExpressions: [
      { phrase: 'Helping [Buyer] Cut ... Costs by 25%', meaning: '一开口就站在买家视角讲利益，而非自夸“我是某某销售经理”' },
      { phrase: 'Direct Factory', meaning: '向海外采购明确传递“非贸易商、直供源头厂”的信号' },
      { phrase: 'Fast 7-Day Prototyping', meaning: '用具体天数量化打样速度，消除采购对远东交期的顾虑' },
    ],
    usageTip: '原手册原文范例：Helping US & EU OEMs Cut CNC Machining Costs by 25% | 15-Year ISO9001 & IATF16949 Direct Factory | Fast 7-Day Prototyping。严控在 220 字符以内。',
  },
  {
    id: 'tpl-banner',
    category: '档案门面',
    title: '个人档案背景横幅（Banner）英文定位标语',
    chapterSlug: 'ch-02',
    sectionId: 'sec-2-2',
    audienceAndScene:
      '放置在个人主页 1584×396px 顶部横幅图上的核心标语（建议搭配现代化工厂产线/旗舰产品实拍图、官网与工作邮箱）。',
    englishText:
      '[Certifications, e.g., ISO/IATF 16949] Certified [Core Capability, e.g., Precision CNC Factory] | [Quantified Value, e.g., 30% Cost Reduction] | [Delivery Term, e.g., Global DDP]',
    chineseTranslation:
      'ISO/IATF 16949 认证精密 CNC 工厂 | 综合降本 30% | 全球 DDP 完税直达交付',
    placeholders: [
      { key: '[Certifications, e.g., ISO/IATF 16949]', label: '国际认证资质', example: 'ISO/IATF 16949' },
      { key: '[Core Capability, e.g., Precision CNC Factory]', label: '核心制造定位', example: 'Precision CNC Factory' },
      { key: '[Quantified Value, e.g., 30% Cost Reduction]', label: '量化采购收益', example: '30% Cost Reduction' },
      { key: '[Delivery Term, e.g., Global DDP]', label: '贸易交付保障', example: 'Global DDP' },
    ],
    keyExpressions: [
      { phrase: 'Certified ... Factory', meaning: '认证 + 工厂绑定，3 秒打消大买家对小作坊的戒心' },
      { phrase: 'Global DDP', meaning: '支持完税后交货，降低欧美客户清关门槛' },
    ],
  },
  {
    id: 'tpl-boolean',
    category: '布尔搜索',
    title: 'Sales Navigator 采购决策人布尔公式（Current Job Title）',
    chapterSlug: 'ch-03',
    sectionId: 'sec-3-2',
    audienceAndScene:
      '直接粘贴到 Sales Navigator → Lead Filters → Current job title 输入框，一次性锁定手握采购预算的核心负责人并剔除助理、实习生与对方销售员。',
    englishText:
      '("Procurement" OR "Purchasing" OR "Sourcing" OR "Supply Chain" OR "Buyer") NOT ("Assistant" OR "Intern" OR "Recruiter" OR "Sales")',
    chineseTranslation:
      '职位中包含 Procurement（采购）、Purchasing（采买）、Sourcing（寻源）、Supply Chain（供应链）或 Buyer（买手）之一，且排除 Assistant（助理）、Intern（实习生）、Recruiter（招聘）和 Sales（销售）。',
    placeholders: [],
    keyExpressions: [
      { phrase: 'OR / NOT (必须全大写)', meaning: 'LinkedIn 官方仅识别全大写布尔操作符，小写会被当成普通单词' },
      { phrase: '"..." (必须英文直引号)', meaning: '双引号保证多词短语精确匹配，切忌复制中文弯引号 “”' },
      { phrase: 'NOT ("Assistant" OR "Intern"...)', meaning: '一键排除无拍板权的人群，避免浪费每日有限的加人额度' },
    ],
    usageTip: '如果想同时锁定工程技术或老板，可将前括号扩展为 ("Procurement" OR "Purchasing" OR "Sourcing" OR "Supply Chain" OR "Engineering" OR "VP")，再配合第 5 维 Seniority 层级过滤。',
  },
  {
    id: 'tpl-connect-1',
    category: '建联邀请函',
    title: '建联邀请函模板 1：同行交流/不推销无压式（通过率最高）',
    chapterSlug: 'ch-04',
    sectionId: 'sec-4-1',
    audienceAndScene:
      '适用所有欧美中大型企业采购高管，尤其是首次接触、尚未公开近期动态的决策人。明确声明“no pitch（不推销）”，消除戒备心。',
    englishText:
      "Hi [First Name], noticed your work leading sourcing at [Company]. We're a direct precision manufacturing team working with several [Industry] brands in [Country]. Would love to connect and follow your updates here—no pitch!",
    chineseTranslation:
      '你好 [名字]，留意到你在 [公司名] 负责采购寻源工作。我们是一支源头精密制造团队，目前正服务多家 [目标国家] 的 [行业] 品牌。希望能在这里与你建立连接、关注你的行业动态——绝不打扰推销！',
    placeholders: [
      { key: '[First Name]', label: '对方名（只需名，不用全名）', example: 'Marcus' },
      { key: '[Company]', label: '对方公司简称', example: 'Apex Robotics' },
      { key: '[Industry]', label: '对方所属下游行业', example: 'medical device' },
      { key: '[Country]', label: '对方所在国家或地区', example: 'Germany' },
    ],
    keyExpressions: [
      { phrase: 'noticed your work leading sourcing at ...', meaning: '自然肯定对方在采购端的主导角色，礼貌且不显得套近乎' },
      { phrase: 'direct precision manufacturing team', meaning: '点明己方源头工厂身份（如非机加工，可替换为 direct factory / manufacturer）' },
      { phrase: 'no pitch!', meaning: '海外 B2B 高管最吃的一句定心丸：明确表示不是来硬推销的' },
    ],
    usageTip: '注意字符长度控制：免费账号备注上限已收紧为 200 字符且每月约限 3–5 条；Sales Navigator / Premium 账号支持 300 字符且无月度条数限制。也可按 50% 空白邀请 vs 50% 本备注做 A/B 测试。',
  },
  {
    id: 'tpl-connect-2',
    category: '建联邀请函',
    title: '建联邀请函模板 2：基于对方最近动态/帖子共鸣式',
    chapterSlug: 'ch-04',
    sectionId: 'sec-4-1',
    audienceAndScene:
      '专门针对在 Sales Navigator 中勾选了“Posted on LinkedIn in past 30 days”筛选出来的活跃高管，建立真实共鸣。',
    englishText:
      'Hi [First Name], really enjoyed your recent post on [Topic, e.g., supply chain resilience]. As someone running an export factory in [Industry], your point about [Specific Detail] resonated strongly. Happy to connect!',
    chineseTranslation:
      '你好 [名字]，很喜欢你最近关于 [话题，如供应链韧性] 的帖子。作为一名经营 [行业] 出口工厂的从业者，你提到的 [具体观点细节] 让我深有同感。很高兴能与你建立联系！',
    placeholders: [
      { key: '[First Name]', label: '对方名', example: 'Elena' },
      { key: '[Topic, e.g., supply chain resilience]', label: '对方帖子的主题', example: 'supply chain resilience' },
      { key: '[Industry]', label: '对应行业', example: 'industrial enclosures' },
      { key: '[Specific Detail]', label: '帖子中的具体观点（越具体越真）', example: 'local dual-sourcing risks' },
    ],
    keyExpressions: [
      { phrase: 'really enjoyed your recent post on ...', meaning: '证明你真的看过对方主页内容，绝非群发机器人' },
      { phrase: 'resonated strongly', meaning: '专业且地道地表达“深有共鸣”' },
    ],
    usageTip: '切忌把 [Specific Detail] 留空或写得很假；花 30 秒看一眼对方最近 1 条动态就能换来极高通过率。',
  },
  {
    id: 'tpl-connect-3',
    category: '建联邀请函',
    title: '建联邀请函模板 3：共同展会/行业圈子破冰式',
    chapterSlug: 'ch-04',
    sectionId: 'sec-4-1',
    audienceAndScene:
      '适合欧美行业大展（如汉诺威工业展、CES、RE+、慕尼黑电子展等）前后，或季节性采购窗口期前触达经销商与总包商。',
    englishText:
      'Hi [First Name], saw [Company] is active in the [Industry] space ahead of [Exhibition/Season]. I work closely with [US/EU] distributors on custom [Product]. Would be glad to add you to my industry network.',
    chineseTranslation:
      '你好 [名字]，看到 [公司名] 在 [展会名称/采购季] 前夕在 [行业] 领域非常活跃。我长期与 [欧美] 分销商合作定制 [产品]。很高兴能把你加入我的行业人脉圈。',
    placeholders: [
      { key: '[First Name]', label: '对方名', example: 'David' },
      { key: '[Company]', label: '对方公司名', example: 'SunGrid EPC' },
      { key: '[Industry]', label: '行业名称', example: 'commercial solar' },
      { key: '[Exhibition/Season]', label: '具体展会或旺季节点', example: 'RE+ 2026' },
      { key: '[US/EU]', label: '目标市场（如 US / EU / German）', example: 'US' },
      { key: '[Product]', label: '核心定制产品', example: 'BESS cabinets' },
    ],
    keyExpressions: [
      { phrase: 'ahead of [Exhibition/Season]', meaning: '借用时间节点制造天然社交理由，非常自然' },
      { phrase: 'add you to my industry network', meaning: '把动作定位为“扩充行业圈子”而非“拉客户”' },
    ],
  },
  {
    id: 'tpl-dm-1',
    category: 'Give First DM 序列',
    title: '四步 Give First 第 1 步（通过后 24 小时）：感谢 + 轻破冰',
    chapterSlug: 'ch-04',
    sectionId: 'sec-4-2',
    audienceAndScene:
      '好友申请通过后的 24 小时内发送。核心目标：刷好感、确认对方是否是该品类的直接采购负责人，严禁附带报价单或长篇公司介绍（控制 40–60 词）。',
    englishText:
      'Thanks for connecting, [First Name]! Love what [Company] is doing with [Product Line]. Curious—are you currently handling sourcing for [Category] directly, or is that another team member?',
    chineseTranslation:
      '感谢通过好友申请，[名字]！很欣赏 [公司名] 在 [产品线] 上的布局。想顺便请教一下——目前 [采购品类] 的寻源工作是你直接负责，还是团队里其他同事在对接？',
    placeholders: [
      { key: '[First Name]', label: '对方名', example: 'Marcus' },
      { key: '[Company]', label: '对方公司名', example: 'Apex Robotics' },
      { key: '[Product Line]', label: '对方官网主营产品线', example: 'automated warehouse systems' },
      { key: '[Category]', label: '你供应的对应品类', example: 'CNC aluminum housings' },
    ],
    keyExpressions: [
      { phrase: 'Curious—are you currently handling sourcing for ... directly, or is that another team member?', meaning: '高情商软提问：如果对方不是决策人，往往会直接帮你转介绍或告诉你是哪位同事负责' },
    ],
    usageTip: '如果对方已回复这一条，就顺着对话往下聊，无需再机械发送后续第 2–4 步模板。',
  },
  {
    id: 'tpl-dm-2',
    category: 'Give First DM 序列',
    title: '四步 Give First 第 2 步（第 4 天）：给干货 / 样品钩子',
    chapterSlug: 'ch-04',
    sectionId: 'sec-4-2',
    audienceAndScene:
      '第 1 步发出 3–4 天后若对方未回，发送一条“零风险实用资料”钩子，展示源头工厂降本与合规硬实力，先征求同意再发资料（避免直接甩垃圾链接）。',
    englishText:
      'Hey [First Name], quick share—we just put together a 2026 cost & spec comparison sheet for [US/EU] buyers sourcing [Product] directly from ISO factories (shows how clients trim 25% off landed DDP cost). Mind if I drop the PDF link here? No strings attached.',
    chineseTranslation:
      '嗨 [名字]，简短分享一个资料——我们刚整理了一份针对 [欧美] 买家的《2026 [产品] ISO 源头工厂直采成本与规格对比表》（里面拆解了客户如何把 DDP 落地总成本压低 25%）。介意我把 PDF 链接发在这里吗？没有任何附加条件。',
    placeholders: [
      { key: '[First Name]', label: '对方名', example: 'Marcus' },
      { key: '[US/EU]', label: '目标市场', example: 'EU' },
      { key: '[Product]', label: '产品名称', example: 'CNC machined parts' },
    ],
    keyExpressions: [
      { phrase: 'trim 25% off landed DDP cost', meaning: '直击海外采购 KPI：降低完税到岸总成本' },
      { phrase: 'Mind if I drop the PDF link here? No strings attached.', meaning: '先征询许可（Permission-based），且强调无任何捆绑推销条件，回复率大幅提高' },
    ],
  },
  {
    id: 'tpl-dm-3',
    category: 'Give First DM 序列',
    title: '四步 Give First 第 3 步（第 10 天）：具体案例 + 极简提问',
    chapterSlug: 'ch-04',
    sectionId: 'sec-4-2',
    audienceAndScene:
      '第 10 天发送，用同地区/同行业真实出货结果建立社会证明，不要求对方换掉老供应商，而是用“备胎比价（Backup / Benchmark Quote）”切入。',
    englishText:
      "Hi [First Name], we just shipped a 40HQ custom order of [Product] to a distributor in [Nearby State/Country]. Even if you're happy with your current suppliers, many teams keep us as a verified backup for faster lead times. Open to a quick benchmark quote on 1 SKU?",
    chineseTranslation:
      '你好 [名字]，我们刚给 [邻近州/国家] 的一家分销商发出一个 40 尺高柜的定制 [产品] 订单。即便你们目前对现有供应商很满意，很多团队也会把我们保留为经过验证的备选二供以防交期风险。方便拿 1 个 SKU 找我们做一次快速比价核价吗？',
    placeholders: [
      { key: '[First Name]', label: '对方名', example: 'Marcus' },
      { key: '[Product]', label: '定制产品名称', example: 'precision brackets' },
      { key: '[Nearby State/Country]', label: '对方邻近的州或国家（贴近感）', example: 'Bavaria' },
    ],
    keyExpressions: [
      { phrase: '40HQ custom order', meaning: '用实际柜量证明具备规模化稳定供货能力' },
      { phrase: 'verified backup for faster lead times', meaning: '绝不正面否定对方现有供应商，聪明切入“备用供应商”位置' },
      { phrase: 'benchmark quote on 1 SKU', meaning: '把门槛压到最低：只要 1 个型号做参照核价即可，采购极容易答应' },
    ],
  },
  {
    id: 'tpl-dm-4',
    category: 'Give First DM 序列',
    title: '四步 Give First 第 4 步（第 20 天）：优雅收尾留后路',
    chapterSlug: 'ch-04',
    sectionId: 'sec-4-2',
    audienceAndScene:
      '第 20 天收尾消息。体面停手反而常常能触发忙碌高管的一句“抱歉太忙，其实下个月有需求”，同时自然转入靠日常发帖长线培育。',
    englishText:
      "Hey [First Name], I know Q1/Q2 gets packed so I won't keep nudging your inbox. If you ever need a backup factory for [Product] with [Key Certification], feel free to reach out anytime. Wishing [Company] a great quarter!",
    chineseTranslation:
      '嗨 [名字]，知道 Q1/Q2 季度通常非常忙碌，我就不继续打扰你的收件箱了。如果以后需要拥有 [核心认证] 的 [产品] 备选工厂，随时欢迎联系。祝 [公司名] 本季度业务大丰收！',
    placeholders: [
      { key: '[First Name]', label: '对方名', example: 'Marcus' },
      { key: '[Product]', label: '产品名称', example: 'CNC components' },
      { key: '[Key Certification]', label: '核心资质认证（如 ISO/IATF16949/UL9540）', example: 'IATF16949' },
      { key: '[Company]', label: '对方公司名', example: 'Apex Robotics' },
    ],
    keyExpressions: [
      { phrase: "won't keep nudging your inbox", meaning: '展现高情商与分寸感，赢得长线尊重' },
      { phrase: 'Q1/Q2', meaning: '根据当前实际季度灵活改写（如 Q3/Q4）' },
    ],
  },
  {
    id: 'tpl-pdf-cta',
    category: '内容运营',
    title: '周二干货避坑 PDF 轮播帖标题与第 8 页 DM 引流句',
    chapterSlug: 'ch-04',
    sectionId: 'sec-4-3',
    audienceAndScene:
      '用于个人号每周二发布的 6–8 页竖版 PDF（1080×1350）轮播干货帖，避免正文放外链限流，用末尾关键词评论/私信触发自然询盘。',
    englishText:
      "Post Title Example: 7 Hidden Quality Traps When Sourcing CNC Parts from China — And How to Inspect Them\n\nSlide 8 CTA: DM me 'CHECKLIST' for our full factory QC SOP",
    chineseTranslation:
      '帖子标题示例：从中国采购 CNC 零件时最易踩的 7 个隐蔽质量陷阱——以及如何验厂排查\n\n第 8 页行动号召：私信我发送 “CHECKLIST”，领取完整工厂质检 SOP 清单',
    placeholders: [],
    keyExpressions: [
      { phrase: 'Hidden Quality Traps ... And How to Inspect Them', meaning: '痛点数字 + 实操检查法，精准戳中海外采购工程师的焦虑' },
      { phrase: "DM me 'CHECKLIST'", meaning: '不放外链躲开 60%–70% 曝光惩罚，又能把高意向读者筛选进私信池' },
    ],
    usageTip: '注意：如果要把独立站链接给读者，请把链接放在帖子发布后的“第一条评论区（Link in first comment）”，不要直接放在正文里。',
  },
  {
    id: 'tpl-ad-copy',
    category: '付费广告文案',
    title: '高管级 Document Ad / Thought Leader Ad 英文文案模板',
    chapterSlug: 'ch-05',
    sectionId: 'sec-5-2',
    audienceAndScene:
      '用于面向欧美 VP、采购总监投放 Document Ads 白皮书或 Thought Leader Ads 个人干货帖。全程数据化、克制理性，严禁使用 BIG SALE 等电商促销词汇。',
    englishText:
      "Most US & EU [Industry] sourcing teams overlook 3 hidden cost drivers when importing [Product] from Asia.\n\nOver the past 12 months, our engineering team audited 40+ OEM supply chains across North America and Europe. By switching to direct ISO-certified production with DDP consolidation, clients achieved:\n\n- 24% to 32% reduction in total landed unit cost\n- Defect rate held strictly below 0.3% with pre-shipment video QC\n- Lead times cut from 45 days down to 18 days\n\nSwipe through our 8-page 2026 Factory Spec & Cost Breakdown below (or download the full PDF for your team's next RFQ benchmark).",
    chineseTranslation:
      '大多数欧美 [行业] 采购团队在从亚洲进口 [产品] 时，往往忽略了 3 个隐性成本推手。\n\n在过去 12 个月里，我们的工程团队审计了北美和欧洲 40+ 条 OEM 供应链。通过转向具备 ISO 认证的源头直供与 DDP 拼箱整合交付，客户实现了：\n\n- 单件综合到岸落地成本降低 24% 至 32%\n- 借助出货前视频质检，不良率严格控制在 0.3% 以下\n- 交付周期从 45 天缩短至 18 天\n\n下方左右滑动浏览我们的 8 页《2026 工厂规格与成本拆解报告》（或下载完整 PDF，作为贵司下次 RFQ 核价基准）。',
    placeholders: [
      { key: '[Industry]', label: '下游采购行业', example: 'industrial machinery' },
      { key: '[Product]', label: '核心出口产品', example: 'custom aluminum castings' },
    ],
    keyExpressions: [
      { phrase: '3 hidden cost drivers', meaning: '用“隐性成本驱动因素”切入，契合高管降本思维' },
      { phrase: 'audited 40+ OEM supply chains', meaning: '用工程审计数量背书专业可信度（请务必替换为本厂真实数据）' },
      { phrase: "for your team's next RFQ benchmark", meaning: '把下载白皮书定义成“下次比价基准工具”，无推销压迫感' },
    ],
    usageTip: '注意替换成你工厂真实可验证的审计数、降本幅度、不良率和交期数据，切勿夸大无法兑现的指标。',
  },
  {
    id: 'tpl-rfq-hooks',
    category: '大厂 RFQ 切入',
    title: '欧美大厂“合格供应商白名单”三大无风险切入话术钩子',
    chapterSlug: 'ch-07',
    sectionId: 'sec-7-2',
    audienceAndScene:
      '用于拿到线索后黄金 2 小时内的技术邮件、LinkedIn 私信及首次通话邀约。绝不说“请把订单全给我”，而是先以“二供/对比核价/15 分钟工程沟通”进门。',
    englishText:
      '1) Backup Supplier Angle:\n"We don\'t expect you to switch overnight—many EU/US teams start by qualifying us as a verified Backup Supplier for peak-season capacity."\n\n2) Free Benchmark Quote:\n"Send over 1 non-critical drawing or SKU and let our engineers prepare a Free Benchmark Quote (FOB & DDP) so you have a fresh cost reference."\n\n3) 15-Min Engineering Call:\n"Open to a 15-Min Engineering Call this week to walk through tolerance specs and our CMM inspection report?"',
    chineseTranslation:
      '1）备选二供切入：\n“我们不指望您一夜之间更换供应商——许多欧美团队都是先将我们认证为旺季产能的备选二供（Backup Supplier）。”\n\n2）免费核价对比：\n“可以发 1 张非核心图纸或 SKU 给我们，让工程师为您出一份免费核价对比单（含 FOB 与 DDP），供您手头留一份最新成本参照。”\n\n3）15 分钟工艺对接：\n“本周方便安排一次 15 分钟的工程师工艺对接会，过一下公差要求和我们的三坐标（CMM）检测报告吗？”',
    placeholders: [],
    keyExpressions: [
      { phrase: 'Backup Supplier', meaning: '二供/备选供应商——大厂采购风险控制最需要的角色' },
      { phrase: 'Free Benchmark Quote', meaning: '免费核价对比——采购无需承诺下单就能白拿成本参照' },
      { phrase: '15-Min Engineering Call', meaning: '15 分钟短会——比“谈谈合作”具体得多，容易推进技术侧认可' },
    ],
  },
];
