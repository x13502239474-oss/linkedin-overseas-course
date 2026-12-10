import { Chapter } from '../../types/course';

export const CH06: Chapter = {
  slug: 'ch-06',
  number: 6,
  stageId: 'stage-3',
  title: '第 6 章：Campaign Manager 精准定向、ABM 名单与“防烧钱”三大开关',
  subtitle: '用 Matched Audiences 精准轰炸 300–2,000 家目标大客户，关掉系统默认烧钱陷阱并靠手动竞价省下 30%–50% 费用',
  summary:
    '掌握 ABM 公司名单 CSV 上传、职能+资历+行业+规模组合（避开单一 Job Title 陷阱）及独立站再营销三大定向打法；上线前必关三大默认烧钱开关，用 Manual CPC 下限降 15%–20% 控成本，并完成 Lead Gen Form 防散客配置与 CRM 秒级提醒。',
  readMinutes: 12,
  manualPagesHint: '原手册第 12–14 页',
  objectives: [
    '把单个广告组受众池控在 2 万–15 万人，掌握三大高精准 B2B 定向组合',
    '养成“上线前必查三大开关”的铁血习惯（关扩展、关站外联盟、切手动出价）',
    '配置高含金量 Lead Gen Form 并用 Zapier / Make / HubSpot 打通零延迟线索通知',
  ],
  relatedTemplates: [],
  relatedChecklistIds: ['chk-ads-2', 'chk-ads-3', 'chk-ads-4', 'chk-data-1'],
  sections: [
    {
      id: 'sec-6-1',
      code: '6.1',
      title: '核武器级定向：ABM 公司名单轰炸 + 职能资历组合',
      summary: '用三大核心定向组合替代纯 Job Title 抢词，确保单组受众保持在 2 万–15 万人的黄金体量。',
      blocks: [
        {
          type: 'paragraph',
          text: 'LinkedIn 广告定向精度冠绝全球，B2B 实操最核心的打法如下（建议单广告组受众池保持在 2 万 – 15 万人，太宽易泛、太窄跑不动）：',
        },
        {
          type: 'bulletList',
          ordered: true,
          items: [
            '1. 打法一：ABM 目标大客户精准轰炸（Matched Audiences — 最精准！）\n• 将第 3 章或海关数据整理出的 300 – 2,000 家梦想目标海外大客户公司名与官网域名做成 CSV 表格，上传至 Campaign Manager → 计划 → 受众 → 匹配受众（Company List），系统匹配率通常高达 80%–90%；\n• 再叠加筛选 职能（Job Functions：Operations / Purchasing / Engineering）+ 资历（Seniority：Manager / Director / VP / CXO / Owner）——把你每一美元预算 100% 精准轰炸在这几百家目标大公司的拍板高管屏幕上！',
            '2. 打法二：职能 + 资历 + 行业 + 规模组合（避开单一 Job Title 漏网陷阱！）\n• 核心避坑：新手爱直接填 Job Title = Procurement Manager，但全球企业职位叫法千奇百怪（有人叫 Sourcing Lead、有人叫 Supply Chain Specialist、有人叫 Head of Vendor Management），纯按 Title 选既容易漏掉 60% 精准人，又因为同行都抢同一个词导致 CPC 暴涨！\n• 高手写法：优先用 Job Function（职能：Purchasing / Engineering / Operations）+ Job Seniority（资历：Manager 及以上）+ Company Industry（下游行业）+ Company Size（规模 51–5,000 人），覆盖全且单次点击费往往便宜 20%–30%！',
            '3. 打法三：全网最低门槛高 ROI 组合——独立站访客再营销：利用 Insight Tag 圈选过去 90 天通过 Google/YouTube/Meta 进过你独立站的访客（再叠加排除基层实习生/竞争对手），仅用 $15–$25/天 投 Thought Leader Ads 与客户案例，往往能以极低成本收割高客单犹豫大单！',
          ],
        },
        {
          type: 'ruleUpdate',
          title: '规则更新 · 2025/2026 核实：Company List 最小上传量与 300 会员匹配门槛',
          originalClaim: '原手册建议整理 300–2,000 家公司 CSV 上传（匹配率常见 80%–90%），受众池建议保持 2 万–15 万人。',
          latestRule:
            'LinkedIn 官方技术规定：上传 Company List CSV **至少需包含 300 行公司**；且无论是公司名单还是独立站访客再营销人群，最终成功解析并**匹配到至少 300 名 LinkedIn 会员**才能通过系统底线开始展示广告（官方一般建议准备 1,000+ 家目标公司以确保叠加职能/资历后仍能顺利起量；同时当公司名单叠加高管职能后，实际人群池有时只有 3,000–15,000 人，只要高于 300 人即可跑，仅需注意每日频次防刷屏）。',
          actionAdvice:
            '上传 CSV 时强烈建议同时提供 `companyname` 和 `companywebsite`（官网域名）两列，匹配率远高于只写公司英文简称；如果只有两三百家大客户导致叠加完不足 300 人，可适当放宽同层级相关职能（如同时包含 Operations + Purchasing + Engineering）或补充同类二三线目标客户凑足 500–1,000 家。',
          sourceNote: '核实来源：LinkedIn Matched Audiences Company List 官方格式与最小受众门槛说明。',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-abm-upload',
            title: '实操步骤：制作并上传 ABM 公司名单 CSV，叠加职能与资历',
            purpose: '把《ABM 黄金名单表》里的目标企业变成广告后台可以直接指哪打哪的 Matched Audience。',
            prerequisites: [
              '从第 3.3 节或海关数据整理的至少 300 家目标海外企业名称 + 官网域名',
              'Excel / WPS / Google Sheets（保存时务必选择 UTF-8 CSV 格式）',
            ],
            entryPath: 'Campaign Manager → 左侧 “Plan（计划）” → “Audiences（受众）” → 点击 “Create audience” → “Matched audience” → “Company / Contact list”',
            clickAction: '下载官方 Company List CSV 模板，填入 `companyname` 与 `companywebsite` 两列后上传 → 等待 24–48 小时完成匹配（Status 变为 Ready） → 在创建广告系列 Audience 栏引用该名单，再点击 “Narrow audience further（进一步缩小受众）” 叠加 Job Functions 与 Seniorities',
            settingsGuide: [
              {
                field: 'CSV 列标题格式',
                meaning: '列名拼写错误会导致系统拒绝导入',
                howToSet: '严格按照官方模板保留标准英文列头（如 companyname, companywebsite），公司域名写 apexrobotics.com 即可，不要带 https:// 和尾斜杠',
              },
              {
                field: 'Narrow（缩小叠加）vs Or（或关系）',
                meaning: '新手最容易点成“或”，导致投给全世界非名单企业',
                howToSet: '选好 Company List 后，一定要点 “Narrow audience further（且满足）”，再去选 Job Functions（Purchasing/Operations/Engineering）和 Seniorities（Manager 以上）',
              },
              {
                field: 'Exclude（排除）',
                meaning: '防止员工自己点广告或给实习生花钱',
                howToSet: '排除 Seniority 中的 Unpaid / Training / Entry；也可以把中国地区或自家公司主页排除掉',
              },
            ],
            whyThisWay: '先点名公司（谁有预算），再卡死部门与职级（谁能拍板），彻底杜绝给普通散户和无权职员花冤枉钱。',
            commonErrors: [
              {
                symptom: '上传 CSV 后提示低于 300 行或状态一直显示 Audience too small（受众太小）',
                fix: '确认 CSV 不少于 300 家有效公司（建议 500–1,000 家以上），且叠加完职能和资历后右侧预估人数 Estimated Target Audience Size 必须大于 300。',
              },
              {
                symptom: '没有先点 Narrow 就直接选了 Job Function，右侧人群一下子跳到几百万人',
                fix: '立即删除重新设置，确保 Company List 与 Job Function 之间是 “AND（Narrow）” 的交集关系，而不是 “OR” 的并集关系。',
              },
            ],
            expectedResult: 'Audience 列表中该名单显示 Ready 且右侧预估受众聚焦在精准的几千到数万目标公司决策层之间。',
          },
        },
      ],
    },
    {
      id: 'sec-6-2',
      code: '6.2',
      title: 'Campaign Manager 必关的“三大烧钱默认开关”与手动竞价省钱秘籍',
      summary: '上线前必须亲手关闭受众扩展与站外联盟，切换 Manual CPC 压低 30%–50% 点击成本。',
      blocks: [
        {
          type: 'diagram',
          diagramId: 'campaign-switches',
          caption: '结构示意图：Campaign Manager 上线前必关三大默认烧钱开关 & Manual CPC 48 小时调价法',
        },
        {
          type: 'callout',
          variant: 'danger',
          title: '上线前不关这 3 个默认坑，40%–60% 预算瞬间蒸发！',
          items: [
            '开关 1：务必取消勾选 Enable Audience Expansion（启用受众扩展）！系统默认开启此项，会自动把你的高价预算扩充到完全不匹配的垃圾行业与低级职位中去！',
            '开关 2：务必取消勾选 LinkedIn Audience Network（领英站外联盟）！同 Meta/X 一样，站外第三方 App 广告位充斥大量误触点击，B2B 仅投 LinkedIn 主站信息流！',
            '开关 3：放弃默认 Maximum Delivery（自动最高投放），高手切换 Manual Bidding（手动竞价）！自动出价下 LinkedIn 经常给出 $12–$18 的天价单次点击；切为手动竞价（Manual CPC），出价设为系统建议区间的下限再低 15%–20%（例如系统建议 $8–$14，你先设 $6.5），跑 48 小时看能否花完预算，若曝光太慢再每次微调 +$0.5——这一招实测能直接把单次点击和线索成本打下来 30%–50%！',
          ],
        },
        {
          type: 'dataNotice',
          text: '说明：“40%–60% 预算蒸发”、“$12–$18”及“省 30%–50%”为原手册实操总结的参考区间，不同行业、国家及素材 CTR 下的实际省钱幅度会有所浮动（如案例 B 实测 CPC 为 $5.8，比自动出价参考省 45%）。',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-switches-manual-bid',
            title: '实操步骤：广告上线前的“防烧钱 30 秒终极检查”与手动竞价设置',
            purpose: '在点击 Launch Campaign（发布广告）之前，把所有系统默认引导多花钱的选项全部锁死。',
            prerequisites: [
              '已经创建好广告系列并完成了第 6.1 节的精准受众选择',
            ],
            entryPath: 'Campaign Manager → 广告系列编辑页 → 依次检查 Audience（受众）、Placements（版位）、Budget & Schedule（预算与日程）三个区域',
            clickAction: '在 Audience 最底部取消勾选 “Enable Audience Expansion” → 在 Placements 取消勾选 “LinkedIn Audience Network” → 在 Budget & Schedule 展开 “Show more options” 将竞价策略从 Maximum delivery 切换为 “Manual bidding”',
            settingsGuide: [
              {
                field: 'Enable Audience Expansion',
                meaning: '允许算法擅自往外扩人群',
                howToSet: '必须取消勾选（方框保持为空白未选中状态）',
              },
              {
                field: 'LinkedIn Audience Network',
                meaning: '把广告投放到领英以外的第三方手机 App/网站',
                howToSet: '必须取消勾选，仅保留 LinkedIn Feed（主站信息流）',
              },
              {
                field: 'Manual Bidding（手动 CPC 出价）',
                meaning: '人为锁定单次点击的最高可接受出价上限',
                howToSet: '看右侧/下方提示的 Suggested bid range（例如 $8–$14），把出价设为下限 $8 再降 15%–20%（即 $6.5 左右）；日预算至少 >= $10 USD',
              },
              {
                field: '48 小时调价观察法则',
                meaning: '出价太低会导致广告完全花不出钱，需要微调找到最低起量点',
                howToSet: '跑满 48 小时看每日消耗：如果预算能花掉 80%+ 就保持不动或微降；如果曝光极少几乎没花钱，每次仅向上加 +$0.5 再看 24–48 小时',
              },
            ],
            whyThisWay: 'Maximum Delivery 的核心算法逻辑是“保证帮平台把你设定的日预算全部花完”，当竞价激烈时它会疯狂拉高单价抢曝光；手动出价相当于给系统套上价格上限缰绳。',
            commonErrors: [
              {
                symptom: '找不到 Manual bidding 选项',
                fix: '在 Budget & Schedule 区域中，“Bidding strategy” 下方有一个折叠按钮 “Show more options” 或切换 Optimization goal 为 Clicks（而非 Impressions）后才会出现 Manual CPC 输入框。',
              },
              {
                symptom: '选了 ABM 小名单后，开启 Manual bidding 被系统提示出价低于最低底价（Bid floor）',
                fix: '当受众极窄或竞争极高时，系统会设置一个硬性最低出价红线，此时填略高于系统红线的数字再观察 48 小时消耗即可。',
              },
            ],
            expectedResult: '上线检查界面中扩展开关和站外联盟均为关闭状态，且平均 CPC 显著低于系统自动投放预估区间。',
          },
        },
      ],
    },
    {
      id: 'sec-6-3',
      code: '6.3',
      title: '站内 Lead Gen Forms 防散客配置与 CRM 实时对接',
      summary: '用工作邮箱 + 1 道采购量门槛题挡掉白嫖学生，并用自动化工具把线索毫秒级推给销售经理。',
      blocks: [
        {
          type: 'bulletList',
          title: '原手册 Lead Gen Forms 高含金量配置两原则：',
          items: [
            '• 表单字段黄金配置（4–5 项足矣）：预填字段选 First Name、Last Name、Work Email（务必选工作邮箱而非个人邮箱！）、Company Name、Job Title；另加 1 道自定义单选门槛题（如 Estimated annual sourcing volume 或 Target project timeline），过滤掉只白嫖白皮书不采购的学生与调研员。',
            '• 零延迟同步提醒：LinkedIn 后台默认不会把表单内容直接发你邮箱！必须通过 Zapier / Make 或免费连接 HubSpot CRM，配置一旦有高管提交 Lead Gen Form，毫秒级推送微信/企业邮箱/Slack 提醒业务经理第一时间响应！',
          ],
        },
        {
          type: 'beginnerNote',
          title: '新手补充说明：为什么 Work Email（工作邮箱）比普通 Email 字段强 10 倍？',
          content:
            'LinkedIn 上很多用户注册账号时绑定的是个人 Gmail / Hotmail / Yahoo 邮箱，而他们在档案里或验证过企业邮箱（Work Email）。在建表时勾选 Work Email（如未填则退而手输），不仅能直接拿到对方公司的企业域名后缀（如 @siemens.com）方便核查企业真实性，还能挡掉一大批用个人邮箱混资料的非商业人士。',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-lead-form-crm',
            title: '实操步骤：配置防散客 Lead Gen Form 并打通实时线索提醒',
            purpose: '确保收集到的线索既有真实采购意向、又能让销售在提交后黄金 2 小时内立刻收到通知跟进。',
            prerequisites: [
              '企业独立站上的隐私政策页面链接（Privacy Policy URL，创建领英表单必填项）',
              '一个免费的 HubSpot CRM 账号，或 Zapier / Make 账号（用于接收领英 Webhook 并转发邮件/企微/Slack）',
            ],
            entryPath: 'Campaign Manager → 左侧 “Assets（资产）” → “Lead Gen Forms” → 点击 “Create form”',
            clickAction: '填写 Offer headline（白皮书/报价标题）与 Privacy policy URL → 在 Lead details 勾选 5 个预填字段（确保选 Work email） → 在 Custom questions 添加 1 道单选门槛题 → 保存表单后进入 Campaign Manager → Account assets → Integrations 连接 HubSpot / Zapier',
            settingsGuide: [
              {
                field: 'Form details（表单字段 4–5 项）',
                meaning: '既要自动预填保完成率，又要拿准商业联系方式',
                howToSet: '必选：First name, Last name, Work email, Company name, Job title（切勿再多加需要手动输入的长填空题）',
              },
              {
                field: 'Custom question（1 道单选门槛题）',
                meaning: '过滤没有预算的学生、学者或同行侦察兵',
                howToSet: '设置单选：Estimated annual sourcing volume（如 < $20k / $20k–$100k / $100k+ / Just researching）或 Target project timeline（Immediate 1–3 months / 3–6 months / Future reference）',
              },
              {
                field: 'Thank you page（感谢页）',
                meaning: '提交表单后立马交付承诺的白皮书或引导预约',
                howToSet: '把下载白皮书链接或独立站预约通话日历（Calendly）放进感谢页的 Visit company website 按钮中',
              },
              {
                field: 'CRM / Zapier 实时同步',
                meaning: 'LinkedIn 后台默认不发邮件提醒，手动去导出 CSV 往往会拖过 2–3 天',
                howToSet: '用 Zapier（Trigger: LinkedIn Lead Gen Forms → New Lead Gen Form Response；Action: Send Email / Slack / 企业微信机器人）或免费 HubSpot 官方原生插件同步',
              },
            ],
            whyThisWay: 'B2B 高管填完表后 2 小时内记忆最鲜活，一旦拖到 3 天后再发邮件，对方甚至已经忘了自己下载过什么资料。',
            commonErrors: [
              {
                symptom: '后台显示已经有 5 个 Leads，但公司邮箱里一封通知都没收到',
                fix: '这就是未接通 CRM / Zapier 的典型症状！临时救场先在 Campaign Manager 广告系列层级点击右上角 “Export → Leads” 导出 CSV，当天必须配置好自动化提醒。',
              },
              {
                symptom: '创建的表单想改字段却发现点不了编辑',
                fix: 'LinkedIn 规定一旦表单关联到了已发布的广告中就处于只读锁定状态，需要点 “Duplicate（复制）” 新建一版修改后替换挂载到广告上。',
              },
            ],
            expectedResult: '提交测试表单后 1 分钟内业务员邮箱/CRM 即可收到完整姓名、公司、职位、工作邮箱与采购规模选项。',
          },
        },
      ],
    },
  ],
};
