import { Chapter } from '../../types/course';

export const CH07: Chapter = {
  slug: 'ch-07',
  number: 7,
  stageId: 'stage-4',
  title: '第 7 章：全漏斗数据诊断与欧美大厂 RFQ 成交闭环',
  subtitle: '对照双维度诊断矩阵及时止损，用黄金 2 小时多触点、低门槛钩子与多线程围点打援拿下大厂 AVL 白名单',
  summary:
    '建立主动开发（建联接受率、DM 回复率）与付费广告（CTR、表单完成率、Demographics 职位透视）的周复盘诊断习惯；拆解欧美大厂从破冰建信到录入合格供应商名录（AVL）及签年度框架单的五步长周期逼单 SOP。',
  readMinutes: 10,
  manualPagesHint: '原手册第 14–16 页',
  objectives: [
    '熟练使用双维度数据诊断矩阵，快速定位低通过率、低回复率、低 CTR 与垃圾点击病根',
    '养成每周检查 Demographics 报告并排除无关职位的习惯，守住决策层 > 70% 底线',
    '落地黄金 2 小时多通道触达、Backup Supplier 低门槛钩子与 Multithreading 多角色协同',
  ],
  relatedTemplates: ['tpl-rfq-hooks'],
  relatedChecklistIds: ['chk-data-2', 'chk-data-3', 'chk-rfq-1', 'chk-rfq-2', 'chk-rfq-3'],
  sections: [
    {
      id: 'sec-7-1',
      code: '7.1',
      title: '主动开发与付费广告双维度数据诊断矩阵',
      summary: '5 大核心健康参考基准与异常病根即时修复动作，每周排查不让预算和人脉额度白白流失。',
      blocks: [
        {
          type: 'table',
          title: 'LinkedIn 全漏斗双维度数据诊断矩阵',
          dataBadge: 'manual-ref',
          headers: ['渠道与核心指标', 'B2B 健康参考基准', '异常病根定位与立即可执行的修复动作'],
          rows: [
            [
              '主动开发 · 建联接受率\n(Acceptance Rate)',
              '30% – 50%',
              '低于 20% = 头像/Headline 太像低级推销员、目标人群多为僵尸号（忘勾 30 天发帖活跃过滤）或邀请函带有明显推销词。',
            ],
            [
              '主动开发 · 私信回复率\n(DM Reply Rate)',
              '15% – 30%',
              '接受率高但没人回复 = 第一条消息字数太长太硬！大刀阔斧砍成 40 词内极简提问，先给行业干货 PDF 再谈业务。',
            ],
            [
              '付费广告 · 点击率\n(CTR)',
              '• 普通单图：0.45% – 0.8%\n• Thought Leader Ads：1.5% – 3.5%+',
              '普通单图低于 0.35% = 视觉太僵硬像传统广告！立刻切换老板/工程师实拍个人帖跑 Thought Leader Ads 或换数据对比图。',
            ],
            [
              '付费广告 · 表单完成率\n(Lead Form Completion Rate)',
              '10% – 18%',
              '点击高但提交率低于 7% = 表单必填项太多或诱饵价值不够硬，精简至 4 个自动预填字段 + 1 道选择题，强化 PDF/报价诱饵。',
            ],
            [
              '付费广告 · 受众职位透视\n(Demographics 报告)',
              '点击者中决策层占比 > 70%',
              '每周必查！点开后台 Demographics 按职位/公司/资历核查是谁点了你的广告——若发现大量不相干职位，立刻加进 Exclude（排除）列表！',
            ],
          ],
          footnote:
            '注：上述健康参考基准属于原手册 B2B 运营与投放经验范围，并非 LinkedIn 官方统一考核线；请结合自身行业淡旺季与受众体量灵活对标，并可前往【指标诊断】专题页交互使用本矩阵。',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-demographics-audit',
            title: '实操步骤：每周检查 Campaign Manager 的 Demographics 职位透视并剔除垃圾点击',
            purpose: '在花掉更多广告费之前，第一时间抓出把你高价预算点光的不相干职位或无关公司，直接拉进 Exclude 列表。',
            prerequisites: [
              '广告系列已连续运行至少 5–7 天并积累一定曝光与点击',
            ],
            entryPath: 'Campaign Manager → 勾选要检查的广告系列 → 点击顶部报表栏右侧的 “Demographics” 按钮',
            clickAction: '切换下拉维度：依次查看 Job Title（职位名称）、Job Function（职能）、Job Seniority（资历）、Company（公司名称） → 记下占比异常高的非目标职位（如 Consultant、Student、HR、Sales） → 回到广告组 Edit → Audience → Exclude 添加排除',
            settingsGuide: [
              {
                field: 'Job Title 透视图',
                meaning: '最容易暴露意外混入的“咨询顾问/销售/学术人员”',
                howToSet: '按 Clicks（点击数）或 Leads 降序排列，如看到大量 Freelancer、Student、Account Executive（对方销售）点击，立即记录下来',
              },
              {
                field: 'Exclude（排除条件）配置',
                meaning: '以后不再给这批不相干人群展示广告',
                howToSet: '在广告组 Audience 界面点 “Exclude”，把这些无关职位（Job Titles）或低资历（Unpaid / Training / Entry）精确排除',
              },
              {
                field: 'Company 透视图',
                meaning: '检查是否引来了大量印度/东南亚非目标市场小贸易商或竞争对手点着玩',
                howToSet: '如发现同行竞争对手公司频繁点击，直接把对方 Company Name 加进 Exclude 排除名单',
              },
            ],
            whyThisWay: '再严密的职能+资历组合也可能因为用户个人简历填写模糊而混入少数边缘岗位；每周看一次 Demographics 就像给漏斗堵漏洞，越跑越纯（如案例 B 在前 20 天就借此排除了 2 个无关咨询顾问职位）。',
            commonErrors: [
              {
                symptom: '点开 Demographics 提示 Not enough data（数据不足）',
                fix: 'LinkedIn 隐私保护要求单一维度必须达到最低曝光/点击阈值才解锁图表，将时间范围拉长至 Last 30 days 或合并看整个 Campaign Group 即可看到。',
              },
            ],
            expectedResult: '点击与填表人群中 Manager / Director / VP / CXO / Owner 等核心决策层稳定占到 70% 以上。',
          },
        },
      ],
    },
    {
      id: 'sec-7-2',
      code: '7.2',
      title: '大公司长周期成交闭环：如何切入欧美大厂“合格供应商白名单”？',
      summary: '走通“破冰建信 → 技术评估与打样 → 小批试产/验厂 → 录入 AVL → 长期年度框架单”五步长单流程。',
      blocks: [
        {
          type: 'paragraph',
          text: '在 LinkedIn 拿到的往往是年采购额百万美金以上的大中型企业，他们不会像小批发商一样聊两天就打全款，常规要走 “破冰建信 → 技术评估与打样 → 小批试产/验厂 → 录入 AVL（Approved Vendor List 合格供应商名录）→ 长期年度框架单” 五步流程。业务团队必须执行三线多触点跟进 SOP：',
        },
        {
          type: 'diagram',
          diagramId: 'avl-funnel',
          caption: '结构示意图：欧美大厂 AVL 合格供应商五步闭环 & Multithreading 三角色围点打援模型',
        },
        {
          type: 'bulletList',
          ordered: true,
          items: [
            '1. 黄金 2 小时多通道首次触达：收到 Lead Gen Form 或私信回复后，2 小时内发出一封高管级精简技术邮件（附带专属 PDF 能力手册与认证清单），同时在 LinkedIn 发一条简短私信确认邮件已达并顺手点赞对方近期动态。',
            '2. 用“无风险低门槛钩子”推进首次技术会议：大厂采购极少上来就换掉主供应商，切入话术不要说“请把订单全给我”，而要切入 “Backup Supplier（备选二供） / Free Benchmark Quote（免费核价对比） / 15-Min Engineering Call（15 分钟工程师工艺对接会）”，极易获得对方同意！',
            '3. 多角色围点打援（Multithreading）：不要只死磕该公司里的 1 个采购员！通过 Sales Navigator 同步温和建联该公司的 质量经理（Quality Manager）与研发/工艺工程师（R&D Engineer），用工厂实拍检测报告和公差能力在技术侧赢得认可，成交率直接翻倍。',
          ],
        },
        {
          type: 'templateRef',
          templateId: 'tpl-rfq-hooks',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-rfq-multithreading',
            title: '实操步骤：收到高意向线索后，如何用“黄金 2 小时 + 多角色围点打援”推进到打样与 AVL',
            purpose: '把一个孤立的表单或私信回复，升级成这家大厂采购、质量、研发三方共同推动的正式 RFQ 与打样项目。',
            prerequisites: [
              '客户已提交 Lead Gen Form（含 Work Email）或在 LinkedIn 私信表达了对核价/样品的兴趣',
              '备好带认证资质清单（ISO/IATF/UL/CE 等）和主要设备清单的专属英文技术简介 PDF',
            ],
            entryPath: '企业邮箱 + LinkedIn 私信 + Sales Navigator 目标公司 Account Page',
            clickAction: '收到线索 2 小时内用企业邮箱发技术邮件，同时去 LinkedIn 发短消息提醒查收；随即打开 Sales Navigator 搜这家公司，再温和建联同公司的 Quality Manager 与 R&D Engineer',
            settingsGuide: [
              {
                field: '黄金 2 小时技术邮件（精简结构）',
                meaning: '大厂高管没空看 1,000 字自我吹嘘，需要一目了然的能力背书',
                howToSet: '主题行写：[Company Name] x [Your Factory]: PDF Guide + 1-SKU Benchmark Option；正文 3 段：感谢下载/对接 → 附 3 条核心资质公差交期数据 + PDF → 提出 15 分钟工程通话或 1 个非核心 SKU 免费核价',
              },
              {
                field: '切入定位（二供心态）',
                meaning: '尊重现有主供应商，极大降低采购拍板阻力',
                howToSet: '主动用 Backup Supplier（旺季/产能备选二供）和 Free Benchmark Quote（免费核价参考）开路',
              },
              {
                field: 'Multithreading 建联切入点',
                meaning: '避免仅靠 1 个太忙的采购员卡住整个流程',
                howToSet: '给同公司质量经理和研发工程师发短请求，内容聚焦“想向您请教贵司对这类零件的公差/CMM 检测标准”或展示同等检测报告',
              },
            ],
            whyThisWay: '大厂供应链决策本质是“风险分摊与多部门会签”。采购想省钱但怕背锅，只要研发和品控团队先看了你的 CMM 报告与实拍视频点头认可质量，采购录入 AVL 就水到渠成。',
            commonErrors: [
              {
                symptom: '客户回了一句“目前主供应商很稳定，暂不换人”，业务员就彻底放弃了',
                fix: '这正是大厂标准礼貌回复！立刻切到 Backup Supplier（只做旺季或急单二供）+ 免费先报 1 个非核心零件参考价，先建档录入系统再等机会。',
              },
              {
                symptom: '寄出样品时只寄产品，没附检测报告和包装细节',
                fix: '参考案例 A 成功经验：寄出精密样件必须随箱及邮件附上全套 CMM 三坐标（或对应实验室）检测报告，证明工艺稳定度，力争一次性过检。',
              },
            ],
            expectedResult: '成功从“加了好友”推进到“拿到具体图纸出 RFQ → 视频验厂 → 极速打样过检 → 录入客户 AVL 合格供应商名录”。',
          },
        },
      ],
    },
  ],
};
