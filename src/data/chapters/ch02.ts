import { Chapter } from '../../types/course';

export const CH02: Chapter = {
  slug: 'ch-02',
  number: 2,
  stageId: 'stage-1',
  title: '第 2 章：防封铁律、高转化个人档案与企业资产基建',
  subtitle: '先守住账号安全底线，再把个人 Profile 改造成“行走的工厂展厅”，并打通公司页与追踪代码',
  summary:
    '掌握中国出海团队防封五大红线与官方实名认证，按公式改造个人档案头像、1584×396 背景横幅、220 字符头衔、精选区与 About，并一步步搭建 Company Page、广告账户与 Insight Tag / CAPI。',
  readMinutes: 12,
  manualPagesHint: '原手册第 4–6 页',
  objectives: [
    '严格执行 5 条防封红线，远离机场切 IP 和自动化群发插件封号风险',
    '把“求职简历式”个人主页彻底改造成高信任、高转化的 B2B 落地页',
    '建好 Company Page、企业广告户并部署 Insight Tag + CAPI 解锁 Website Demographics',
  ],
  relatedTemplates: ['tpl-headline', 'tpl-banner'],
  relatedChecklistIds: [
    'chk-sec-1',
    'chk-sec-2',
    'chk-sec-3',
    'chk-sec-4',
    'chk-sec-5',
    'chk-prof-1',
    'chk-prof-2',
    'chk-prof-3',
    'chk-prof-4',
    'chk-prof-5',
    'chk-comp-1',
    'chk-comp-2',
    'chk-comp-3',
  ],
  sections: [
    {
      id: 'sec-2-1',
      code: '2.1',
      title: '中国出海团队 LinkedIn 防封 / 防受限五大红线（开局必读！）',
      summary: 'LinkedIn 一旦触发永久封号极难申诉，新号养号与日常操作必须死守 5 条红线。',
      blocks: [
        {
          type: 'callout',
          variant: 'danger',
          title: 'LinkedIn 风控极其严格，一旦触发永久封号极难申诉，务必死守 5 条红线！',
          items: [
            '1. 真实身份与强制认证：必须用本人真实姓名（英文名+真实姓氏，如 Simon Xia）与清晰本人职场照注册，并在账号稳定后尽快通过官方身份验证（Verify via Persona 护照认证），获得蓝盾“已验证”徽章——防封权重暴涨且老外通过率提升 35%！',
            '2. 固定干净海外 IP，严禁高频切节点：同 Meta 一样，严禁上午连美国、下午连日本、晚上连香港的公共机场节点，保持固定单个干净独享 IP 登录，同一台电脑严禁反复切换登录 3 个以上不同人的 LinkedIn 账号。',
            '3. 新号 14 天温和养号，绝不第一周狂加人：新号前两周只完善资料、加 10–20 个同行/国内同事互关、点赞评论行业大 V 帖子；满月前每周发送好友邀请严控在 20–30 个以内，成熟老号也严控在每周 100 个以内（每天 15–20 个）。',
            '4. 彻底远离劣质浏览器外挂与暴力群发插件：LinkedIn 能秒级识别绝大多数 Chrome 自动化抓取/暴力群发插件，一旦检测到异常高频请求立刻弹窗限制甚至永封。情愿手工精细化每天加 15 个真大客户，绝不贪图省事用外挂毁掉多年人脉号！',
            '5. 严禁被大量标记“我不认识此人（I don\'t know this person）”：未接受的待处理好友请求（Pending Invitations）一旦积压超过 300–500 条就会触发限流，必须每 2 周清理一次超过 21 天未通过的旧请求！',
          ],
        },
        {
          type: 'ruleUpdate',
          title: '规则更新 · 2025/2026 核实：每周邀请上限与实名验证机制',
          originalClaim: '原手册指出蓝盾认证通过率提升 35%，成熟老号每周严控 100 个以内。',
          latestRule:
            '1）官方未公布硬性公开数值，但行业实测与帮助文档反馈普遍确认标准账户为**滚动 7 天窗口约 100 条邀请**（并非周一零点清零，而是按最早发出的时间满 7×24 小时逐步释放）；2）升级 Sales Navigator **不会提高**每周邀请上限；3）Persona 实名认证（inquiry.withpersona.com）需有效护照与移动端摄像头活体自拍，个人号英文名必须与护照拼音大体一致，否则易自动驳回。',
          actionAdvice:
            '“通过率提升 35%”属于原手册经验参考值；请务必按“每小时最多几条、每天 15–20 条、每周不超过 100 条”的节奏手工发送，并定期清理 Pending 列表。',
          sourceNote: '核实来源：LinkedIn 帮助中心关于每周邀请限制及 Persona 身份验证规范。',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-persona-verify',
            title: '实操步骤：完成 Verify via Persona 护照实名验证 & 定期清理待处理请求',
            purpose: '拿官方蓝盾“已验证”徽章提升账号抗封权重，并保持待处理邀请队列清爽不触及限流红线。',
            prerequisites: [
              '本人有效期内的中华人民共和国护照（或官方支持的所在国身份证件）',
              'LinkedIn 个人档案英文名与护照姓名拼音吻合（如护照为 Xia Ming，可填 Simon Xia 或 Ming Xia，尽量保留真实姓氏与拼音关联）',
              '手机端已安装 LinkedIn 官方 App（Persona 扫护照芯片和人脸自拍通常需调用手机摄像头和 NFC）',
            ],
            entryPath: '验证入口：手机打开 LinkedIn App → 点击左上角头像 → View Profile → 点击姓名旁的 “Verify now” 或 “More → About this profile → Verify”；清理入口：底部导航 My Network → Manage（或 Invitations → See all）→ Sent',
            clickAction: '验证时点击 “Verify with Persona” 按提示拍摄护照首页并完成活体自拍；清理时在 Sent 列表右侧点击 “Withdraw” 撤回旧请求',
            settingsGuide: [
              {
                field: '证件信息与档案姓名匹配',
                meaning: 'Persona 系统会核对证件姓名与 LinkedIn Profile 姓名',
                howToSet: '注册前就用真实姓氏拼音（如 Wei Zhang / David Zhang），切忌用纯假名或公司英文简称做个人姓名',
              },
              {
                field: 'Pending Invitations 清理周期',
                meaning: '对方长期未点 Accept 的发出邀请',
                howToSet: '每 2 周打开一次 Sent 列表，把发出超过 3 weeks（21 天）仍未通过的邀请全部点 Withdraw 撤回',
              },
            ],
            whyThisWay: 'Pending 积压过多向系统释放“大量陌生人不想加你”的负向信号，极易拉低你的每周邀请额度甚至触发风控；提前撤回能保持账户高健康度。',
            commonErrors: [
              {
                symptom: '手机打开 Persona 页面白屏或无法调用相机',
                fix: '在手机系统设置中确保 LinkedIn App 拥有相机权限，关闭悬浮窗/录屏软件后重试，保持网络环境稳定。',
              },
              {
                symptom: '撤回旧邀请后想马上重新加同一人',
                fix: '注意 LinkedIn 机制规定：一旦点 Withdraw 撤回对某人的邀请，通常需等待数周（约 3 周左右）才可再次向同一人发送邀请，因此只撤回超过 21 天的无效旧请求即可。',
              },
            ],
            expectedResult: '个人主页姓名旁出现官方盾牌认证标记（Verified），且 Sent 待处理邀请总数始终控制在 300 条以下。',
          },
        },
      ],
    },
    {
      id: 'sec-2-2',
      code: '2.2',
      title: '把业务员个人档案（Profile）改造成“高转化 B2B 落地页”',
      summary: '从“你是谁的求职简历”彻底改写为“你能帮海外买家解决什么采购难题的 B2B 展厅”。',
      blocks: [
        {
          type: 'paragraph',
          text: '90% 的外贸业务员把 LinkedIn 写成了“求职简历”（如 Sales Manager at XXX Co., Ltd.），海外采购总监看一眼就觉得你是来推销的。高转化 Profile 必须从“你是谁”彻底改写为“你能帮买家解决什么采购难题”：',
        },
        {
          type: 'diagram',
          diagramId: 'profile-anatomy',
          caption: '结构示意图：高转化 B2B 落地页式个人档案（Profile）六大黄金模块拆解',
        },
        {
          type: 'table',
          title: '个人档案（Profile）6 大模块正反写法对照表',
          dataBadge: 'manual-ref',
          headers: ['档案模块', '普通低效写法（反面示范）', '高转化 B2B 落地页写法（直接套用公式）'],
          rows: [
            [
              '头像 (Photo)',
              '模糊生活照、旅游墨镜照、公司 Logo 当头像',
              '明亮简洁纯色背景的高清专业微笑半身职业照（眼神自然，建立真人信任感）',
            ],
            [
              '背景横幅 (Banner)\n1584×396px',
              '留着系统默认灰蓝色空白背景',
              '放现代化工厂产线/旗舰产品图 + 醒目一句定位标语（ISO/IATF 16949 Certified Precision CNC Factory | 30% Cost Reduction | Global DDP）+ 官网与邮箱',
            ],
            [
              '头衔 (Headline)\n（最值钱的 220 字符！）',
              'Sales Manager at Shenzhen XXX Machinery Co., Ltd.',
              '公式：[帮谁] + [解决什么痛点/提供什么硬核价值] + [权威背书]\n例：Helping US & EU OEMs Cut CNC Machining Costs by 25% | 15-Year ISO9001 & IATF16949 Direct Factory | Fast 7-Day Prototyping',
            ],
            [
              '精选区 (Featured)\n（黄金展示橱窗）',
              '空着什么都不放',
              '必挂 3 个高转化抓手：① 2026 公司实力与产品 PDF 电子目录；② 60 秒车间自动化产线+质检实拍视频；③ 独立站免费报价/预约验厂直达链接',
            ],
            [
              '关于我 (About)',
              '大段复制公司成立年份和企业文化口号',
              '前 3 行先讲目标客户的采购痛点 → 中段用 4 个 Bullet 列出工厂核心数据（产能、精度公差、MOQ、认证、交付国）→ 结尾明确留工作邮箱与 WhatsApp',
            ],
            [
              '社交销售指数 (SSI)',
              '从不关注账号健康度',
              '登录 linkedin.com/sales/ssi 查看免费评分（满分 100），通过完善资料、规律发帖与精准互动将 SSI 稳定维持在 70 分以上，账号搜索排名与加人额度显著更高',
            ],
          ],
        },
        {
          type: 'ruleUpdate',
          title: '规则更新 · 2025/2026 核实：SSI（社交销售指数）免费访问权限收紧',
          originalClaim: '原手册写道：“登录 linkedin.com/sales/ssi 查看免费评分（满分 100）”。',
          latestRule:
            '2025–2026 年期间 LinkedIn 推进“From SSI to AI”调整，对大部分普通免费号及常规 Premium 账号关闭了 linkedin.com/sales/ssi 的直接访问入口（页面常提示 Your access to the Social Selling Index has been discontinued），目前该面板主要保留给有效 **Sales Navigator** 订阅用户。',
          actionAdvice:
            '如果你尚未开通 Sales Navigator，无法打开 SSI 页面属于正常平台规则变化，无需惊慌；依然可以严格按照 SSI 的四大核心维度（专业落地页 Profile、精准找对人、发布与评论互动、高通过率建联）自查，一旦开通 Sales Navigator 即可直接查看。',
          sourceNote: '核实来源：LinkedIn Sales Solutions 2025–2026 产品动态与用户实测反馈。',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-headline',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-banner',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-profile-edit',
            title: '手把手教学：15 分钟把个人档案改造成 B2B 工厂展厅',
            purpose: '让每一位收到你邀请或看到你评论的欧美采购总监，在点进你主页 10 秒内看懂你的工厂实力并能直接联系你。',
            prerequisites: [
              '1 张穿衬衫或商务休闲装的高清纯色背景正面微笑半身照',
              '1 张按 1584×396 像素做好的横幅图（可用 Canva 选 LinkedIn Banner 模板，左半边放厂房/产线图，右半边放英文定位语+网址邮箱，避开左下角头像遮挡区）',
              '已准备好的 2026 公司产品 PDF 目录、60 秒产线实拍视频、独立站报价链接',
            ],
            entryPath: 'LinkedIn 主站 → 右上角 “Me（我）” → “View Profile（查看档案）”',
            clickAction: '依次点击右上角铅笔图标修改头像/Banner/Headline；点击 “Add profile section” → “Recommended” → 添加 “Featured（精选）”；下滑找到 “About” 右上角铅笔编辑简介',
            settingsGuide: [
              {
                field: 'Banner 左下角避让区',
                meaning: '桌面端与手机端头像会遮盖横幅左下区域',
                howToSet: '文字、认证标志、邮箱必须排在横幅的中间偏右与右上位置，不要放左下角',
              },
              {
                field: 'Headline（220 字符）',
                meaning: '你在站内搜索结果、评论区、好友邀请弹窗中唯一露出的文字名片',
                howToSet: '套用模板：[帮谁]+[降本/提效数据]+[年份认证直供]+[快反优势]，前 60 个字符最重要（手机端常折叠后面文字）',
              },
              {
                field: 'Featured 精选区（3 个必挂项）',
                meaning: '主页首屏下方的图文轮播橱窗，无需点开就能预览',
                howToSet: '点 “+” 号分别添加 Media（PDF 目录 + 60 秒车间视频）和 Link（独立站 Quote/验厂预约页）',
              },
              {
                field: 'About（前 3 行黄金折叠位）',
                meaning: '访客默认只能看到前 3 行，需要点 See more 才展开全文',
                howToSet: '前 3 行必须直戳采购痛点（交期慢/不良率/中间商加价），中间 4 个 Bullet 写产能、公差、MOQ、认证、出口国，末尾留 Email & WhatsApp',
              },
            ],
            whyThisWay: '海外采购决策人极度缺乏耐心，他们点开你的主页时先看头像和横幅判断像不像真人正规厂，再扫一眼 Headline 和 Featured 视频/PDF 评估实力，最后才看 About 找邮箱。',
            commonErrors: [
              {
                symptom: '刚改完资料发现手机端头像把横幅文字挡住了一半',
                fix: '手机浏览横幅比例更窄，务必用手机端 App 打开自己主页亲自看一遍，把重要文字尽量居中偏右摆放。',
              },
              {
                symptom: 'Featured 区找不到入口',
                fix: '点主页顶部蓝色 “Add profile section” 按钮 → 展开 “Recommended（推荐）” 分类即可看到 “Add featured”。',
              },
            ],
            expectedResult: '用手机和电脑分别打开自己的公开档案预览，首屏干净专业、无遮挡、无求职语气，且不用发消息就能直接下载目录和看车间视频。',
          },
        },
      ],
    },
    {
      id: 'sec-2-3',
      code: '2.3',
      title: '公司主页（Company Page）、企业广告户与 Insight Tag + CAPI 配置',
      summary: '搭好企业官方背书门面，开通代理企业户防风控，并利用 Insight Tag 免费解锁独立站访客企业透视。',
      blocks: [
        {
          type: 'bulletList',
          title: '原手册三大企业基建核心步骤：',
          ordered: true,
          items: [
            '1. 搭建专业公司主页：用满月且过验证的个人号创建 Company Page，填满 Logo、横幅、官网、行业、规模、工厂总部位置，并邀请所有业务员将工作经历关联到该公司主页下，让大买家一眼看到真实的团队规模。',
            '2. 开通 Campaign Manager 广告后台：访问 business.linkedin.com/marketing-solutions 创建公司商务管理平台（Business Manager）与广告账户。中国大陆企业同样建议优先找 LinkedIn 中国区官方代理商开企业户（享对公人民币打款开票、防信用卡风控封户与官方客户经理优化支持）。',
            '3. 部署 LinkedIn Insight Tag 与 Conversions API（CAPI）：在 Campaign Manager → 数据 → 信号源获取 Insight Tag 代码，通过 Google Tag Manager（GTM）部署到独立站全站。隐藏超级福利（即使你不投广告也强烈建议立刻装上！）：只要装了 Insight Tag，独立站一旦积累 300+ 访客，你就能在 LinkedIn 后台免费解锁 Website Demographics（访客画像透视）——清清楚楚看到每天访问你独立站的是哪几家海外具体公司、什么职位、什么行业的高管！',
          ],
        },
        {
          type: 'ruleUpdate',
          title: '规则更新 · 2025/2026 核实：Insight Tag 入口名称与 “300+ 访客”准确含义',
          originalClaim: '原手册表述“独立站一旦积累 300+ 访客，就能免费解锁 Website Demographics”及“数据 → 信号源”。',
          latestRule:
            '1）新版 Campaign Manager 左侧导航已逐步整合为 **Data → Signals Manager**（信号管理器）查看 Insight Tag 与 Conversions API；2）“300+ 访客”的官方准确技术门槛是 **至少 300 名已匹配的 LinkedIn 登录会员（Matched Members）** 而非 300 次普通网页浏览（PV）；3）CAPI 本身向后台发送事件无流量门槛，但若要把 CAPI 数据做成再营销受众包，同样需要累计满 300 名匹配会员。',
          actionAdvice:
            '独立站建站第一天就把 Insight Tag 通过 GTM 全站部署好；若独立站刚上线自然流量较小，可能需要几周时间攒够 300 位真实登录领英的高管访客才会解锁图表。',
          sourceNote: '核实来源：LinkedIn Marketing Solutions 官方 Signals Manager 与 Website Demographics 文档。',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-company-and-tag',
            title: '实操步骤：创建 Company Page + 通过 GTM 安装 Insight Tag',
            purpose: '完成团队官方企业背书页面，并在独立站埋下“免费透视海外采购公司访客”的雷达。',
            prerequisites: [
              '一个已注册满月（或资料完善且已完成 Persona 实名认证）的个人 LinkedIn 账号',
              '企业官网独立站域名、企业官方邮箱、高清方形公司 Logo（推荐 300×300px）及公司横幅（推荐 1128×191px）',
              '独立站已安装 Google Tag Manager（GTM）容器权限',
            ],
            entryPath: '建主页：LinkedIn 顶部导航右侧 “For Business” → 底部 “Create a Company Page”；装 Tag：business.linkedin.com/marketing-solutions → Campaign Manager → 左侧 “Data” → “Signals Manager”',
            clickAction: '创建主页选择 “Company” 并填全字段保存；在 Signals Manager 点击 “Insight Tag” 获取你的 Partner ID（纯数字），再打开 GTM 新建标签选择社区模板或内置 “LinkedIn InsightTag 2.0” 填入 Partner ID 并触发条件选 “All Pages” 发布',
            settingsGuide: [
              {
                field: '员工关联（Company Page 与个人号绑定）',
                meaning: '让大买家点进公司主页 People 栏时能看到你的真实销售与工程团队',
                howToSet: '所有业务员在自己 Profile 的 Experience（工作经历）中搜索并选中刚建好的 Company Page 官方词条（务必看到公司 Logo 图标出现再保存）',
              },
              {
                field: 'Campaign Manager 开户方式',
                meaning: '中国大陆企业自助绑卡容易触发账单/地区风控',
                howToSet: '如有持续付费投流计划，建议联系 LinkedIn 中国区官方认证代理商开立企业户，享人民币对公打款与专票服务',
              },
              {
                field: 'Insight Tag 触发器 & CAPI 配合',
                meaning: '确保所有产品页和询盘感谢页都能追踪到，并防止浏览器拦截漏数据',
                howToSet: 'GTM 中将 Insight Tag 设为 All Pages 触发；条件允许时通过 GTM Server-Side 或 CRM 集成同步配置 Conversions API（CAPI）回传表单提交事件',
              },
            ],
            whyThisWay: '通过 GTM 安装不用每次改网站源代码，且即使暂时零广告预算，Insight Tag 也能持续积累 Website Demographics 数据资产。',
            commonErrors: [
              {
                symptom: '新建 Company Page 提示账号不符合条件或报错',
                fix: 'LinkedIn 限制新注册不满几天、好友数过少或未完成资料/验证的空白小号建公司主页，请先养号满月并完成 Persona 验证。',
              },
              {
                symptom: 'GTM 发布后 Signals Manager 还是显示无信号或看不见 Website Demographics',
                fix: 'Insight Tag 状态变绿（Active）通常需 24 小时以内；但 Website Demographics 报表必须等你的网站真实累计到 300 名匹配领英会员后才会开始展示。',
              },
            ],
            expectedResult: '公司主页正式上线并关联了团队成员；Campaign Manager 中 Insight Tag 状态显示为 Active，静待访客满 300 匹配会员解锁公司画像报告。',
          },
        },
      ],
    },
  ],
};
