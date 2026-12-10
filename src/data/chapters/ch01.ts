import { Chapter } from '../../types/course';

export const CH01: Chapter = {
  slug: 'ch-01',
  number: 1,
  stageId: 'stage-1',
  title: '第 1 章：LinkedIn 获客底层逻辑、客单价生死线与双轮模型',
  subtitle: '搞懂为什么高客单 B2B 必须用领英，以及什么体量的订单该免费开发、什么时候才能烧钱投流',
  summary:
    '明确 LinkedIn 与其他娱乐社媒的本质差异，算清欧美 CPC $6–$15、CPL $40–$150 背后的客单价生死线，建立“主动开发 + 付费 ABM”双轮驱动全局观，并掌握多渠道协同收割公式。',
  readMinutes: 8,
  manualPagesHint: '原手册第 1–4 页',
  objectives: [
    '理解 LinkedIn 成为 $20,000+ B2B 大单终极猎场的三大底层原因',
    '根据企业年度客户价值（LTV）或首单客单价，准确选定三档获客策略配比',
    '掌握 Google/YouTube/Meta 引流 + LinkedIn 建联 + Insight Tag 再营销的协同公式',
  ],
  relatedTemplates: [],
  relatedChecklistIds: ['chk-sec-1', 'chk-comp-3'],
  sections: [
    {
      id: 'sec-1-1',
      code: '1.1',
      title: '为什么 LinkedIn 是全球 B2B 大单（$20,000+）的终极猎场？',
      summary: '揭秘全球 10 亿+ 职场决策人数据库如何绕过官网 info@ 黑洞，30 秒建立大客户信任。',
      blocks: [
        {
          type: 'paragraph',
          text: 'LinkedIn（领英）与前面五册的社媒平台本质不同：它不是流量最便宜的地方，却是决策链最透明、单笔订单天花板最高的地方。在 Meta 和 TikTok 上，你只能靠算法“猜”谁是老板；而在 LinkedIn 上，你能清清楚楚看到世界 500 强、欧美区域龙头或大型工程总包商的采购总监（Procurement Director）、供应链副总裁（VP of Supply Chain）和创始人（CEO）的真实姓名、履历和动态。',
        },
        {
          type: 'beginnerNote',
          title: '新手补充说明：为什么说“它不是流量最便宜的地方”？',
          content:
            '在欧美市场做 LinkedIn 付费广告，千次展示成本（CPM）常达到 $50–$120，比 Facebook 或 TikTok 贵出数倍。但贵是有原因的：你可以把每一分钱只展示给“德国员工人数 51–500 人的机械制造企业里的采购总监”，而不是漫无目的地推给普通网民。',
        },
        {
          type: 'bulletList',
          title: '原手册总结的三大底层优势：',
          ordered: true,
          items: [
            '1. 全网唯一公开透明的“企业组织架构图”：打开任何一家欧美目标客户（如大型连锁建材商、汽车一级供应商、医疗器械品牌）的公司主页，点开 People 栏，你就能直接锁定研发总监、采购经理、品质经理和老板，彻底绕开官网 info@ 前台黑洞。',
            '2. 商业采购心态零违和：用户刷 TikTok 和 Instagram 是为了放松娱乐，刷 LinkedIn 是为了找供应商、看行业方案、拓展商业人脉。只要你传递的是专业价值而非垃圾群发，高管们极其乐意在 LinkedIn 上讨论供应链合作。',
            '3. 天然自带“高信任实名背书”：完善的个人履历、清晰的工厂车间内容和真实行业人脉，能让大买家在 30 秒内确认你是一家正规、有技术底蕴的专业制造企业，成交单笔体量往往是社媒零售询盘的 5–20 倍。',
          ],
        },
        {
          type: 'diagram',
          diagramId: 'dual-engine-map',
          caption: '结构示意图：LinkedIn 四阶段“主动开发 + 付费 ABM”双引擎获客地图',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-company-people',
            title: '新手实操：3 分钟免费看穿一家欧美目标大厂的组织架构（People 栏）',
            purpose: '绕过目标客户官网没有具体联系人姓名的 info@ 通用邮箱，直接在 LinkedIn 找出真正的研发、品质与采购负责人。',
            prerequisites: [
              '已注册并登录一个正常的 LinkedIn 个人账号（即使暂未开通付费版也可先看基础版 People 栏）',
              '手头有 1 家你想要开发的海外目标客户英文公司名（例如从海关数据或 Google 搜到的欧美品牌商）',
            ],
            entryPath: '登录 LinkedIn 主站（linkedin.com）→ 顶部搜索框输入目标公司英文全称',
            clickAction: '在搜索结果中点击进入该公司的官方主页（Company Page）→ 点击导航标签栏的 “People”',
            settingsGuide: [
              {
                field: 'Search employees by title / keyword',
                meaning: '按职位或关键词过滤该公司在职员工',
                howToSet: '依次输入 Purchasing、Procurement、Sourcing、Supply Chain 或 Engineering 缩小范围',
              },
              {
                field: 'Where they live',
                meaning: '按员工所在国家/地区过滤',
                howToSet: '如果这是一家跨国大集团，优先勾选你要开发的目标市场总部（如 United States、Germany）',
              },
            ],
            whyThisWay: '相比给官网 info@ 发开发信大海捞针（95% 会被前台过滤掉），直接看 People 栏可以精确知道谁管采购、谁管质量，还能看到他工作了几年、发过什么动态。',
            commonErrors: [
              {
                symptom: '搜公司名出现好几家同名公司，不知道点哪个',
                fix: '核对公司主页上的官网域名（Website）和总部城市是否与目标客户一致，避免找错同名企业。',
              },
              {
                symptom: '免费账号连续看太多人后提示搜索受限',
                fix: 'LinkedIn 对免费账号有每月商业搜索上限，确定长期规模化找人需按第 3 章开通 Sales Navigator。',
              },
            ],
            expectedResult: '你能列出这家公司 2–4 位关键对接人（采购、研发、质量、老板）的真实英文姓名和岗位名称，为后续建联或 ABM 投流做好准备。',
          },
        },
      ],
    },
    {
      id: 'sec-1-2',
      code: '1.2',
      title: '客单价生死线与双轮驱动战略：何时做免费开发？何时投付费广告？',
      summary: '根据企业年度客户价值（LTV）或首单客单价划分三档打法，防止小客单硬投烧光预算。',
      blocks: [
        {
          type: 'paragraph',
          text: '正因为流量极度昂贵（欧美付费广告 CPM 常达 $50–$120），本手册绝不教你盲目砸钱硬投，而是构建一套“低成本 Sales Navigator 精准主动开发 + 高回报 ABM / Thought Leader 付费精准打击”的双轮获客体系。LinkedIn 付费广告的点击单价（CPC）在欧美市场普遍高达 $6 – $15，单条精准表单线索成本（CPL）常在 $40 – $150 之间。算不清客单价就贸然烧钱，90% 会亏得血本无归：',
        },
        {
          type: 'table',
          title: '客单价生死线与 LinkedIn 获客战略配比表',
          dataBadge: 'manual-ref',
          headers: ['企业年度客户价值 (LTV) / 首单客单价', '推荐 LinkedIn 获客战略', '核心执行打法与预算分配'],
          rows: [
            [
              '< $5,000（小额批发/快反）',
              '100% 仅做免费主动开发（严禁盲目开付费冷启动广告！）',
              '花 $99/月开通 Sales Navigator，靠 2–3 名业务员精准加人、发私信、发干货帖获客；付费预算全投 Meta / TikTok / Google。',
            ],
            [
              '$5,000 – $20,000（中客单制造/定制）',
              '80% 主动开发 + 20% 极低预算再营销广告',
              '日常靠 Sales Navigator 主动开发，另设 $15–$25/天 跑 LinkedIn 再营销广告（专门投给访问过你独立站或公司主页的访客，零浪费！）。',
            ],
            [
              '$20,000 – $500,000+（大宗/机械/整厂/能源/精密 OEM/B2B SaaS）',
              '双轮全面引爆：主动开发 + ABM 精准付费投流',
              '上传 300–1,000 家梦想大客户公司名单跑 Thought Leader Ads + Document Ads 反复刷脸建立权威，同时业务员用 Sales Navigator 同步建联逼单，拿下年度大合同！',
            ],
          ],
          footnote:
            '注：上表中的 CPC（$6–$15）、CPL（$40–$150）及 CPM（$50–$120）为原手册针对欧美 B2B 市场的经验参考区间，实际花费因目标国家、竞争强度、创意点击率与手动出价技巧而异。',
        },
        {
          type: 'ruleUpdate',
          title: '规则更新 · 2025/2026 核实：Sales Navigator 定价与广告最低日预算',
          originalClaim: '原手册表格写“花 $99/月开通 Sales Navigator”，未单独说明广告后台最低起投日预算。',
          latestRule:
            '1）2025–2026 年 LinkedIn Sales Navigator Core 官方标准定价已上调至按月约 $119.99/月（不含税），若按年付则为 $1,079.88/年（折合约 $89.99/月，含首月常见试用优惠）；2）LinkedIn Campaign Manager 单广告系列系统最低日预算为 $10 USD（若新系列选总预算最低 $100 USD）。',
          actionAdvice:
            '团队预算核算请按按月 $119.99/月（或年付约 $90/月）估算；中客单再营销按原手册设 $15–$25/天完全符合并高于官方 $10/天 技术下限。',
          sourceNote: '核实来源：LinkedIn Sales Navigator 定价页及 Campaign Manager 官方预算说明。',
        },
        {
          type: 'beginnerNote',
          title: '新手补充说明：为什么 $5,000 以下订单不能投领英冷启动广告？',
          content:
            '假设你卖一单货值 $2,000、毛利 20%（仅赚 $400）。而在领英投冷启动广告，拿到 1 条高管表单可能要花 $100（CPL），再假设 5 条线索才能成交 1 单，光拿到这 1 单的广告费就要花掉 $500——还没算人工和样品成本就已经倒亏了。反之，如果客户首单或全年 LTV 达到 $50,000–$300,000，哪怕花 $1,000 拿到 10 条精准大厂线索并成交 1 家，投产比也极其惊人。',
        },
      ],
    },
    {
      id: 'sec-1-3',
      code: '1.3',
      title: 'LinkedIn 与其他出海渠道的终极协同公式',
      summary: '把 Google / YouTube / Meta 拿到的询盘与独立站访客，通过 LinkedIn 完成信任“临门一脚”。',
      blocks: [
        {
          type: 'paragraph',
          text: '顶级出海团队绝不孤立运营 LinkedIn，而是将其作为大单收割的“信任临门一脚”：当你在 Google、YouTube 或 Meta 上拿到欧美大公司的询盘或网站访客后，第一时间在 LinkedIn 搜出该采购经理并发送一条温和专业的建联请求；同时通过独立站部署的 LinkedIn Insight Tag，让所有看过你独立站的欧美大买家在刷 LinkedIn 时频繁看到你老板出镜的车间实测帖，成交周期可直接缩短 30%–50%。',
        },
        {
          type: 'dataNotice',
          text: '说明：“成交周期缩短 30%–50%”为原手册基于实操经验的参考区间，实际提速幅度取决于独立站流量精准度、老板出镜视频质量以及业务团队多触点跟进速度。',
        },
        {
          type: 'beginnerNote',
          title: '新手补充说明：把“跨平台协同”拆解成日常 3 步动作',
          content: '如果你同时有独立站、Google 广告或邮件询盘，今天就可以按以下闭环运行：',
          bullets: [
            '第 1 步（独立站先埋点）：哪怕暂不在领英花钱投广告，也先按第 2.3 节把 Insight Tag 装进独立站，开始攒独立站访客池（满 300 匹配会员即可解锁免费访客公司透视和再营销人群）。',
            '第 2 步（接到询盘搜真人）：每当独立站或邮件收到一家海外公司询盘，立刻用客户域名或发件人姓名在 LinkedIn 搜出这位采购经理，先发温和建联请求并点赞他最近 1 条帖子。',
            '第 3 步（刷脸建立专业感）：如果你在领英开了低预算再营销（$15–$25/天），这个刚逛过你独立站的买家回到 LinkedIn 刷动态时，就会再次看到你们老板在车间做质检的真实视频，信任度瞬间拉满。',
          ],
        },
      ],
    },
  ],
};
