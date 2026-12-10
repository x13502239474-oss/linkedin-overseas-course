import { Chapter } from '../../types/course';

export const CH05: Chapter = {
  slug: 'ch-05',
  number: 5,
  stageId: 'stage-3',
  title: '第 5 章：LinkedIn 广告五大王牌形式与高管级素材创作',
  subtitle: '为什么 80% 新手投传统蓝色单图必亏？主攻 Thought Leader Ads 与 Document Ads 打造零促销感高管文案',
  summary:
    '拆解打破高管“广告盲视”的四大高原生感广告形态（Thought Leader Ads、Document Ads、Lead Gen Form Ads、Conversation Ads），核实欧盟停投规则与 TLA 权限边界，并提供高管级数据化英文文案框架。',
  readMinutes: 10,
  manualPagesHint: '原手册第 11–12 页',
  objectives: [
    '理解为什么传统企业单图广告易产生“广告盲视”，转而采用高原生感广告组合',
    '掌握 Thought Leader Ads 与 Document Ads 的授权限制、搭配打法及最新规则',
    '按“降本 / 减风险 / 提效率”数据化逻辑撰写高管级英文广告文案',
  ],
  relatedTemplates: ['tpl-ad-copy'],
  relatedChecklistIds: ['chk-ads-1'],
  sections: [
    {
      id: 'sec-5-1',
      code: '5.1',
      title: '为什么 80% 新手投 LinkedIn 传统单图会亏钱？高 ROI 王牌广告格式详解',
      summary: '用真人动态形态的 Thought Leader Ads 和站内翻页留资的 Document Ads 替代僵硬企业图。',
      blocks: [
        {
          type: 'paragraph',
          text: '欧美企业高管每天在信息流里看到无数冰冷呆板的蓝色企业单图广告，早已产生严重的“广告盲视”。2026 年在 LinkedIn 上真正跑出高 ROI 的是以下高原生感王牌格式：',
        },
        {
          type: 'beginnerNote',
          title: '新手补充说明：为什么章标题写“五大”，表里列了 4 个高原生感王牌格式？',
          content:
            '第 5.1 节把“传统公司号单图/视频广告”作为反面参照（即新手最常踩坑的那类），再在下方表格中重点展开了 4 大高回报实战广告形式：Thought Leader Ads、Document Ads、Lead Gen Form Ads（单图/视频+站内预填表单）、Conversation Ads。实际投放中，应把这 4 大高回报形式按漏斗阶段配合使用。',
        },
        {
          type: 'table',
          title: 'LinkedIn B2B 高回报王牌广告格式对比表',
          dataBadge: 'manual-ref',
          headers: ['王牌广告格式', '底层原理与数据表现优势', 'B2B 实战应用场景与操作法'],
          rows: [
            [
              '1. Thought Leader Ads\n（思想领袖广告 — ROI 第一王牌！）',
              '直接付费加热公司老板、技术总监或资深业务员的个人领英干货帖！外观 100% 像真人分享动态，平均 CTR 是普通公司号广告的 2–3 倍，单次点击成本直降 35%–50%！',
              '先让老板/工程师在个人号发一条硬核实测视频、装柜实景或成本拆解干货帖，再在 Campaign Manager 选择 Browse existing content → Employee 绑定定向推给目标采购总监！',
            ],
            [
              '2. Document Ads\n（文档轮播留资广告 — 拿大单线索首选！）',
              '直接把一份 6–10 页的专业 PDF 报告/选型白皮书/价格拆解表投放到信息流，高管无需跳出领英即可左右滑动试读前 2–3 页，滑到第 3 页自动弹出预填表单（Gated），填表即可解锁全文下载！',
              '制作《2026 [行业] 源头工厂采购成本与认证选型指南》，实测单条精准高管表单成本比直接导独立站低 40%–60%！',
            ],
            [
              '3. Lead Gen Form Ads\n（单图/视频 + 站内预填表单）',
              '点击 CTA 按钮瞬间弹出 LinkedIn 官方表单，自动抓取用户实名姓名、公司名、真实职位与邮箱，手机端零输入阻力，表单完成率常达 10%–18%（是外部网页的 3 倍）。',
              '适合已有明确需求痛点或再营销人群，主打 Get Custom Factory Quote 或 Request Free Sample Kit。',
            ],
            [
              '4. Conversation Ads\n（交互式对话私信广告）',
              '直接以老板/经理名义将一条带多个分支选项按钮的精准消息送进目标高管收件箱（仅在用户在线活跃时触发，防刷屏）。',
              '仅限面向极精准的 ABM 名单或再营销暖池，用于邀约参加行业展会面谈、线上试机演示或申请免费样品。',
            ],
          ],
          footnote:
            '注：表中 CTR 倍数（2–3 倍）、点击降本（35%–50%）、表单降本（40%–60%）及表单完成率（10%–18%）为原手册实践经验参考值，具体表现取决于内容专业度与受众精准度。',
        },
        {
          type: 'ruleUpdate',
          title: '规则更新 · 2025/2026 核实：Thought Leader Ads 权限扩展与格式局限、Conversation Ads 欧盟禁区',
          originalClaim: '原手册写通过 Browse existing content → Employee 加热员工个人帖，并推荐使用 Conversation Ads 触达收件箱。',
          latestRule:
            '1）**Thought Leader Ads 最新能力与限制**：除本公司员工外，现已支持赞助**非员工**（如客户、行业专家、合作伙伴）发布的公开动态（均需原作者点击授权确认）；但需注意：**标准单图/视频 Thought Leader Ads 仅支持 Brand Awareness 与 Engagement 目标，不支持直接挂载传统 CTA 按钮或 Lead Gen Form**，且暂不支持加热 PDF 文档帖或投票帖，广告主也无法修改原帖文字（仅原生个人文章/Newsletter 格式的 TLA 可绑定解锁文章表单）。\n2）**Conversation Ads 区域限制**：受 GDPR 与 ePrivacy 法规约束，LinkedIn 官方已**停止向欧盟（EU）、欧洲经济区（EEA）及瑞士用户投放 Sponsored Messaging（含 Message Ads 与 Conversation Ads）**。',
          actionAdvice:
            '1）把 Thought Leader Ads 当成“上层建信+暖池蓄水引擎”（先用老板个人实测视频加热刷脸），再配合 Document Ads 或 Lead Gen Form Ads 对互动过和访问过网站的高管收割表单；\n2）做德国、瑞典、法国等欧盟市场时，**不要创建 Conversation Ads**，全力用 TLA + Document Ads + 业务员人工私信。',
          sourceNote: '核实来源：LinkedIn Marketing Solutions 官方 Thought Leader Ads 与 Sponsored Messaging 区域政策。',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-tla-doc-ads',
            title: '实操步骤：创建一条 Thought Leader Ad（加热个人帖）与一条 Document Ad（白皮书留资）',
            purpose: '在 Campaign Manager 正确选对广告目标与格式，避免因选错目标导致找不到 Browse existing content 或无法挂载表单。',
            prerequisites: [
              '已在 Campaign Manager 创建企业广告账户，且至少有 1 篇老板/工程师在个人号发布的公开单图或实测视频帖（针对 TLA）',
              '准备好 1 份 6–10 页专业行业白皮书/成本对比 PDF（针对 Document Ad，官方支持 PDF/DOCX/PPTX，最大 100MB / 300 页）',
              '已按第 6.3 节建立好包含 Work Email 的 Lead Gen Form（针对 Document Ad）',
            ],
            entryPath: 'Campaign Manager → 进入目标广告账户 → 点击右上角 “Create” → “Campaign”',
            clickAction: '跑 TLA：Objective 选 Brand awareness 或 Engagement → Ad format 选 Single image ad 或 Video ad → 进入 Ads 阶段点击 “Browse existing content” 搜索作者姓名并勾选该帖发送授权请求；跑 Document Ad：Objective 选 Lead generation → Ad format 选 Document ad → 上传 PDF 并设置 Gated 解锁页数',
            settingsGuide: [
              {
                field: 'TLA 广告目标选择',
                meaning: '标准个人图文/视频帖选错目标将搜不到 Thought Leader 内容',
                howToSet: '单图/视频个人帖选择 Brand awareness 或 Engagement；若为个人长文章（Article）才可选 Lead generation',
              },
              {
                field: 'TLA 作者授权动作',
                meaning: '为了保护个人隐私，未授权的帖子无法起跑',
                howToSet: '点击 Request approval 后，通知老板/工程师登录自己 LinkedIn 主站右上角通知（Notifications）或 Settings 点击同意赞助',
              },
              {
                field: 'Document Ad 试读门槛（Gate at page）',
                meaning: '决定用户免费看几页后弹出 Lead Gen Form',
                howToSet: '按第 5.1 节与案例 B 做法，前 2–3 页做精华封面与目录痛点预览，设置在第 3 页之后弹出预填表单解锁全文下载',
              },
            ],
            whyThisWay: 'TLA 负责用“真人专业感”把点击率拉到传统广告的 2–3 倍；Document Ad 负责在站内无摩擦收集高管真实工作邮箱，两者构成“信任种草 + 高意留资”黄金搭档。',
            commonErrors: [
              {
                symptom: '在 Browse existing content 里搜不到老板那条带 PDF 的帖子',
                fix: '标准 Thought Leader Ads 目前不支持加热个人发的 PDF 文档帖或投票帖；如果想推广 PDF，请直接建 Lead Generation 系列的 Document Ad 上传该 PDF。',
              },
              {
                symptom: 'TLA 广告提交审核后一直不花钱，状态显示 Pending member approval',
                fix: '原作者本人还没有点同意授权！提醒发帖人去自己领英消息通知里点 Approve 即可立即进入审核投放。',
              },
            ],
            expectedResult: 'TLA 在信息流中以“老板个人头像+姓名”自然露出（仅下方小字标 Promoted by 公司名）；Document Ad 可在信息流左右翻页并在第 3 页流畅弹出预填表单。',
          },
        },
      ],
    },
    {
      id: 'sec-5-2',
      code: '5.2',
      title: '高管级专业英文文案框架与素材红线',
      summary: '克制、理性、数据化，直奔 ROI / 降本 / 减风险 / 提效率，彻底告别廉价电商促销口吻。',
      blocks: [
        {
          type: 'paragraph',
          text: '给欧美 VP、采购总监看的内容，必须克制、理性、数据化、直奔商业回报（ROI / 降本 / 减风险 / 提效率），彻底摒弃电商廉价促销口吻（如 BIG SALE!! HURRY UP!!）：',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-ad-copy',
        },
        {
          type: 'beginnerNote',
          title: '新手补充说明：为什么欧美采购高管极其反感感叹号和促销词？',
          content:
            'B2B 大宗采购和日常消费买衣服完全不同：采购总监一旦选错便宜但质量不稳的供应商，轻则整条产线停工，重则被公司追责甚至丢掉饭碗。因此，他们潜意识里把“BIG SALE / CHEAPEST / HURRY UP!!”等同于“低端小作坊或骗子”。相反，冷静列出审计数据、预出货视频 QC 不良率控制（<0.3%）以及具体交期缩短天数，才会让他们觉得你和他们处于同一个专业工程对话频道。',
        },
      ],
    },
  ],
};
