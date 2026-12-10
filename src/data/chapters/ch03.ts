import { Chapter } from '../../types/course';

export const CH03: Chapter = {
  slug: 'ch-03',
  number: 3,
  stageId: 'stage-2',
  title: '第 3 章：Sales Navigator 核武器级精准找决策者 SOP',
  subtitle: '绕开免费版搜索锁死，用布尔逻辑与 6 维筛选直锁定手握预算的欧美真拍板人并建好 ABM 名单',
  summary:
    '理解为什么必须用 Sales Navigator 突破免费账号商业搜索限制，掌握全大写布尔语法（AND/OR/NOT）与 6 维筛选（含踢除 70% 僵尸号的 30 天发帖信号），并整合邮箱校验工具沉淀《ABM 黄金名单表》。',
  readMinutes: 10,
  manualPagesHint: '原手册第 7–8 页',
  objectives: [
    '掌握 Sales Navigator Core 的核心价值与官方权限边界（不会增加加人上限）',
    '熟练配置 6 维 Lead Filters 组合与采购决策人布尔公式',
    '完成官网核实、邮箱校验与《ABM 黄金名单表》双线沉淀',
  ],
  relatedTemplates: ['tpl-boolean'],
  relatedChecklistIds: ['chk-sn-1', 'chk-sn-2', 'chk-sn-3', 'chk-sn-4'],
  sections: [
    {
      id: 'sec-3-1',
      code: '3.1',
      title: '为什么专业外贸 / B2B 团队必须开通 Sales Navigator？',
      summary: '突破普通免费版 Commercial Use Limit 商业搜索上限，拥有实时更新的全球决策人数据库。',
      blocks: [
        {
          type: 'paragraph',
          text: '普通免费版 LinkedIn 每个月仅允许有限次商业搜索（极快触发 Commercial Use Limit 锁死），且只能搜粗略的地区与公司。开通 Sales Navigator Core（约 $99/月，首月常有免费试用）后，你相当于拥有了全球最精准、实时更新的商业决策人数据库：无限次精准筛选、30+ 维度企业/职位过滤、每月 50 条直达非好友的 InMail、实时追踪大客户换工作/融资/扩招动态。',
        },
        {
          type: 'ruleUpdate',
          title: '规则更新 · 2025/2026 核实：Sales Navigator Core 定价、AI 功能与加人额度边界',
          originalClaim: '原手册标注“Sales Navigator Core（约 $99/月，首月常有免费试用）”。',
          latestRule:
            '1）官方最新价格：Sales Navigator Core 按月计费约为 **$119.99/月**（不含税），按年付费为 **$1,079.88/年**（折合 **$89.99/月**）；2）Core 版现已提供 50+ 筛选条件、**Account IQ 与 Lead IQ**（AI 公司与线索背景洞察）、关系图谱（Relationship Map）以及单次搜索最多查看 **2,500 条结果（100 页）**；3）**极其重要的常见误区**：购买 Sales Navigator **不会提高**你每周发送好友邀请的上限（仍为滚动 7 天约 100 条左右）。',
          actionAdvice:
            '如果单次搜索结果超过 2,500 人，请通过拆分国家（如把 US 和 Germany 分开搜）或拆分企业规模区间来逐批保存，不要遗漏潜在客户；同时继续严格守住每天 15–20 条的加人节奏。',
          sourceNote: '核实来源：LinkedIn Sales Navigator 官方功能与定价说明（2025–2026）。',
        },
        {
          type: 'beginnerNote',
          title: '新手补充说明：什么时候才需要花钱开 Sales Navigator？',
          content:
            '新号前 14 天还在养号和改 Profile 时先不要开，白白浪费试用期。等你的个人档案全部改好、安全稳定了，准备正式开始建《ABM 黄金名单表》的那天再开通首月试用或按月订阅。记住：它是“找人筛选和跟进动态的数据库”，你甚至可以集中用 1 个月建立好几百家公司和上千名高管名单，长期持续慢慢加人。',
        },
      ],
    },
    {
      id: 'sec-3-2',
      code: '3.2',
      title: '锁定“真正拍板人”的布尔语法与 6 维精准筛选法',
      summary: '一套 6 维筛选组合拳直接剔除同行、实习生、助理与半年不登领英的僵尸号。',
      blocks: [
        {
          type: 'paragraph',
          text: '打开 Sales Navigator → 选择 Lead Filters（潜在客户筛选），严格按以下 6 维组合精准捞出真正手握预算的采购决策者，拒绝把时间浪费在基层实习生身上：',
        },
        {
          type: 'diagram',
          diagramId: 'boolean-filter',
          caption: '结构示意图：Sales Navigator 6 维筛选漏斗与布尔搜索语法逻辑拆解',
        },
        {
          type: 'table',
          title: 'Sales Navigator 6 维精准找决策人筛选设定表',
          dataBadge: 'manual-ref',
          headers: ['筛选维度', '推荐实操设定（以出口欧美工业品/定制供应链为例）', '精准提纯逻辑'],
          rows: [
            [
              '1. 地理区域\n(Geography)',
              '锁定核心目标国（如 United States, Germany, United Kingdom, Australia）',
              '按语言与时区分组保存搜索，方便后期分批跟进',
            ],
            [
              '2. 公司规模\n(Company Headcount)',
              '• 中小工厂首选：11–50 / 51–200 / 201–500 人（决策链短、老板或总监可直接拍板）\n• 实力大厂攻大单：501–1,000 / 1,001–5,000 人',
              '避开 1–10 人的皮包微商与 10,000+ 人极难切入的超级巨头（除非有极强认证资质）',
            ],
            [
              '3. 目标行业\n(Industry)',
              '精准勾选你的下游采购行业（如 Machinery Manufacturing、Construction、Wholesale Building Materials、Cosmetics）',
              '千万别选你自己的行业（选自己行业搜出来的全是中国同行！）',
            ],
            [
              '4. 职位与布尔语法\n(Current Job Title)',
              '善用全大写 AND / OR / NOT 与英文双引号精确匹配：\n("Procurement" OR "Purchasing" OR "Sourcing" OR "Supply Chain" OR "Buyer") NOT ("Assistant" OR "Intern" OR "Recruiter" OR "Sales")',
              '一套布尔公式直接剔除助理、实习生与对方销售员，100% 锁定手握采购权的核心负责人！',
            ],
            [
              '5. 职位层级\n(Seniority Level)',
              '勾选 Owner、Partner、CXO、VP、Director、Manager',
              '与第 4 项联动双保险，确保直达决策层',
            ],
            [
              '6. 超级提效信号\n(Spotlights)',
              '务必勾选 Posted on LinkedIn in past 30 days（过去 30 天发过帖的活跃用户）！',
              '踢掉 70% 半年不登一次领英的僵尸号！活跃高管的加人通过率与回复率比僵尸号高 3–4 倍！',
            ],
          ],
          footnote: '注：“踢掉 70% 僵尸号”与“高 3–4 倍”为原手册实操经验总结，不同行业领英活跃度略有差异（例如软件/新能源行业高管活跃度普遍高于传统重工）。',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-boolean',
        },
        {
          type: 'ruleUpdate',
          title: '规则更新 · 2025/2026 核实：LinkedIn 布尔搜索官方语法铁律（防止公式失效）',
          originalClaim: '原手册给出布尔示例 ("Procurement" OR "Purchasing"...) NOT ("Assistant"...)。',
          latestRule:
            'LinkedIn 官方帮助文档明确规定 5 条布尔执行规则：1）AND / OR / NOT **必须全大写**，小写会被当普通词；2）只认**英文半角直引号 ""**，从微信/Word 复制带中文弯引号 “” 会导致搜索出错；3）**不支持 `*` 通配符**（不能写 `Purchas*`）也不支持 `+`/`-` 号与方/花括号；4）运算优先级固定为 `""` > `()` > `NOT` > `AND` > `OR`；5）仅 Keywords、Current job title、Company 文本输入框支持布尔语法，下拉筛选不支持。',
          actionAdvice:
            '直接点击上方模板的“一键复制”按钮即可确保引号和大小写 100% 合法，不要在微信聊天框中转粘贴导致引号变弯。',
          sourceNote: '核实来源：LinkedIn Sales Navigator 官方 Boolean Search 帮助中心规则。',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-sn-6dim',
            title: '手把手教学：在 Sales Navigator 跑通 6 维筛选并保存搜索',
            purpose: '在 10 分钟内从全网 10 亿+用户中精准捞出一批真实在岗、活跃发帖的欧美采购总监。',
            prerequisites: [
              '已开通 Sales Navigator Core（或试用）',
              '列出了你产品的 2–3 个下游真实买家行业英文名称（注意：不是你工厂自己属于什么行业，而是“谁会买你的东西”）',
            ],
            entryPath: '登录 LinkedIn → 右上角点击 “Sales Navigator” → 顶部导航点击 “Lead filters”',
            clickAction: '依次展开 Company、Role、Personal 等筛选组填入 6 维条件 → 最后点击右上角 “Save search” 保存搜索以便每周自动接收新增人员提醒',
            settingsGuide: [
              {
                field: 'Geography（地理区域）',
                meaning: '限制决策人所在国家',
                howToSet: '先挑 1–2 个主力英语/高毛利国家（例如 United States 或 Germany），不同国家建不同 Saved Search',
              },
              {
                field: 'Company headcount（员工规模）',
                meaning: '过滤掉太小的个体户和太庞大的跨国巨无霸',
                howToSet: '新手工厂建议先勾 11-50, 51-200, 201-500；有强认证大厂可勾 501-1,000 和 1,001-5,000',
              },
              {
                field: 'Company Industry（公司行业）',
                meaning: '限定下游买方行业',
                howToSet: '例：做精密机加工件不要搜“Metal Processing”，而要选下游客户如 Medical Equipment Manufacturing、Industrial Machinery Manufacturing、Robotics',
              },
              {
                field: 'Current job title（当前职位 + 布尔公式）',
                meaning: '最关键的精准提纯栏',
                howToSet: '粘贴全大写布尔公式：("Procurement" OR "Purchasing" OR "Sourcing" OR "Supply Chain" OR "Buyer") NOT ("Assistant" OR "Intern" OR "Recruiter" OR "Sales") 并按回车',
              },
              {
                field: 'Seniority level（职位层级）',
                meaning: '锁定决策权力层',
                howToSet: '勾选 Owner, Partner, CXO, VP, Director, Manager',
              },
              {
                field: 'Spotlights（活跃度信号）',
                meaning: '优先筛出最近真正在用领英的活人',
                howToSet: '在结果页顶部的 Spotlights 标签栏点击勾选 “Posted on LinkedIn in past 30 days”（如结果数量仍过少，可先保全部再单独对这批活跃人士优先建联）',
              },
            ],
            whyThisWay: '这是“公司买得起（行业+规模）× 个人拍得了板（布尔职位+资历）× 账号有人看（30天发帖活跃）”的三重交集，极大抬高后续加人与私信回报率。',
            commonErrors: [
              {
                symptom: '勾选完 30 天发帖后，结果瞬间从 3,000 人掉到只有 30 人',
                fix: '传统制造行业高管发帖率本就低于互联网行业，可同时再建一个不勾“30天发帖”但勾了 “Changed jobs in past 90 days（近90天新上任高管）” 的搜索做补充（新官上任极易重新评估供应链）。',
              },
              {
                symptom: '搜出来的全是中国同行外贸业务员',
                fix: '检查两处：① Geography 必须选海外目标国而不能留全球；② Industry 必须选下游采购应用行业而不是自己的制造业。',
              },
            ],
            expectedResult: '右侧列表出现 200–2,000 位高度匹配的海外采购/供应链决策人，你可以逐个核实公司并存入专属 Lead List。',
          },
        },
      ],
    },
    {
      id: 'sec-3-3',
      code: '3.3',
      title: '挖掘决策人企业邮箱与建立《目标大客户 ABM 黄金名单》',
      summary: '把 Sales Navigator 结果核实官网、校验工作邮箱，沉淀成一套“既能 1 对 1 开发又能直接传进广告后台”的黄金资产。',
      blocks: [
        {
          type: 'paragraph',
          text: '不要把所有鸡蛋都押在 LinkedIn 私信里——领英建联 + 企业邮箱开发信双线协同，回复率立翻一倍：',
        },
        {
          type: 'bulletList',
          ordered: true,
          items: [
            '1. 在 Sales Navigator 将筛出的高匹配采购人保存到专属列表（如 US_Packaging_Buyers_2026Q1），同时点击其公司名核实对方官网主营产品是否真正需要你的供应链。',
            '2. 配合合规邮箱查找工具（如 Apollo.io、Hunter.io、Snov.io、Lusha）提取该决策人的验证工作邮箱（务必经 ZeroBounce/NeverBounce 校验为 Valid 防退信毁域名信誉）。',
            '3. 整理成《ABM 黄金名单表》（字段：公司名、官网域名、国家、决策人姓名、职位、LinkedIn 链接、验证邮箱、最近一条领英动态、触达状态）——这份名单不仅用于业务员 1 对 1 开发，还可以直接上传到第 6 章的 LinkedIn Ads 后台进行精准 ABM 广告轰炸！',
          ],
        },
        {
          type: 'beginnerNote',
          title: '新手补充说明：为什么一定要先把邮箱用 ZeroBounce / NeverBounce 验一遍？',
          content:
            '很多海外决策人早就离职或换了邮箱后缀。如果你直接往未经校验的邮箱批量发开发信，硬退信率（Hard Bounce）一旦超过 3%–5%，你们公司自己的企业邮箱域名就会被 Gmail / Outlook 标记成垃圾邮件发送源，导致以后连老客户的正常报价单都会掉进垃圾箱！先校验出 Valid 再发信，能完美保住企业邮箱信誉。',
        },
        {
          type: 'table',
          title: '《目标大客户 ABM 黄金名单表》标准字段结构',
          dataBadge: 'manual-ref',
          headers: ['字段名称', '填写示例', '后续用途'],
          rows: [
            ['公司名 & 官网域名', 'Apex Robotics Inc. / apexrobotics.com', '上传 LinkedIn Company List CSV 必用字段（官网域名能大幅提高广告后台匹配率）'],
            ['国家 / 城市', 'United States (Austin, TX)', '匹配时区发送开发信与视频会议邀约'],
            ['决策人姓名 & 职位', 'Marcus Vance / VP of Supply Chain', '个性化邀请函 [First Name] 与称呼'],
            ['LinkedIn 个人链接', 'linkedin.com/in/marcus-vance-...', '业务员每日定量手工建联、点赞评论直达入口'],
            ['验证工作邮箱', 'm.vance@apexrobotics.com (Valid)', '邮件开发信、收到领英留资后 2 小时发技术手册'],
            ['最近一条领英动态', '2周前发帖讨论北美供应商交期延误', '用于邀请函模板 2 共鸣破冰或首次聊天切入点'],
            ['触达状态', '已建联 / DM第2步 / 已报价RFQ / 广告覆盖中', '防团队撞单重复骚扰，量化漏斗推进进度'],
          ],
        },
      ],
    },
  ],
};
