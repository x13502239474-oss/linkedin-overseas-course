import { Chapter } from '../../types/course';

export const CH04: Chapter = {
  slug: 'ch-04',
  number: 4,
  stageId: 'stage-2',
  title: '第 4 章：高通过率建联、四步“非推销”破冰与内容吸粉 SOP',
  subtitle: '控制每日安全加人节奏，用 3 套实测 35%–50% 通过率邀请函、20 天四步 Give First 私信序列和每周 3 帖公式让大买家主动询盘',
  summary:
    '告别一上来就发 500 字推销信的自杀式开发法。掌握 3 套高情商建联邀请模板（及 50/50 空白邀请 A/B 测试）、第 1/4/10/20 天非推销跟进节奏，以及周二避坑 PDF 轮播 + 周四车间实拍 + 周五案例的内容运营防限流法则。',
  readMinutes: 12,
  manualPagesHint: '原手册第 8–10 页',
  objectives: [
    '把控每日 15–20 条安全加人节奏，灵活应用 3 套高通过率建联模板与最新免费号字符规则',
    '严格执行 40–60 词、间隔 3–7 天的四步 Give First 非推销跟进序列',
    '落地每周 3 帖 PDF 轮播+车间实拍公式，规避外链限流 60%–70% 坑并做好首小时互动',
  ],
  relatedTemplates: ['tpl-connect-1', 'tpl-connect-2', 'tpl-connect-3', 'tpl-dm-1', 'tpl-dm-2', 'tpl-dm-3', 'tpl-dm-4', 'tpl-pdf-cta'],
  relatedChecklistIds: ['chk-dm-1', 'chk-dm-2', 'chk-dm-3', 'chk-cont-1', 'chk-cont-2', 'chk-cont-3'],
  sections: [
    {
      id: 'sec-4-1',
      code: '4.1',
      title: '每日安全节奏与实测通过率 40%+ 的邀请函模板',
      summary: '严控每日 15–20 条加人上限，用 3 套“零压感”短备注并配合空白邀请做 A/B 测试。',
      blocks: [
        {
          type: 'paragraph',
          text: '控制每日发送 15–20 个精准建联请求（每周不超过 100 个），切忌在邀请函（300 字符上限）里一上来就报价、发网址或求订单！以下 3 套短小自然的模板经过大量欧美 B2B 实测，通过率稳居 35%–50%：',
        },
        {
          type: 'ruleUpdate',
          title: '规则更新 · 2025/2026 核实：免费账户与付费账户邀请备注（Note）的重大差异！',
          originalClaim: '原手册提到邀请函上限为 300 字符。',
          latestRule:
            'LinkedIn 官方现对**免费基础账户（Free Basic）**实施严格限制：每月仅允许发送约 **3–5 条**带个性化备注的邀请，且单条字符上限收紧为 **200 字符**（含空格与标点）；用完当月额度后只能发不带文字的空白邀请（Blank Connection Request）。而 **Premium / Sales Navigator 付费账户**保留无限条数备注及 **300 字符**上限。',
          actionAdvice:
            '1）如果你正在用免费账号，请直接采用原手册注明的“空白邀请（不写备注直接点 Connect）”，把每月仅有的 3–5 条备注留给最重磅的大厂 VP；2）如果你已开通 Sales Navigator（如第 3 章建议），即可正常按 50% 空白邀请 vs 50% 下方定制短备注做 A/B 测试！',
          sourceNote: '核实来源：LinkedIn 帮助中心关于 Personalized Connection Invitation 限制规则（2025–2026）。',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-connect-1',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-connect-2',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-connect-3',
        },
        {
          type: 'callout',
          variant: 'info',
          title: '原手册关键实测备注：空白邀请 vs 定制短备注 A/B 测试',
          items: [
            '实测中，“不写任何备注直接点 Connect（空白邀请）”在头像+头衔极度专业的前提下，有时通过率甚至高于带有推销感的备注，建议按 50% 空白邀请 vs 50% 定制短备注做 A/B 测试。',
          ],
        },
      ],
    },
    {
      id: 'sec-4-2',
      code: '4.2',
      title: '严禁“一通过就发 500 字广告”！四步“Give First”非推销 DM 序列',
      summary: '用第 1/4/10/20 天、每次仅 40–60 词的轻节奏递进建立信任，让回复率提升 5 倍。',
      blocks: [
        {
          type: 'paragraph',
          text: '欧美采购总监最痛恨刚点完 Accept，3 秒钟后就收到一坨 500 字复制粘贴的 Dear Sir/Madam, we are a leading manufacturer... 垃圾推销信，99% 会直接删除甚至拉黑。采用四步温和价值跟进序列（间隔 3–7 天），转化率可提升 5 倍：',
        },
        {
          type: 'diagram',
          diagramId: 'give-first-timeline',
          caption: '结构示意图：20 天四步“Give First”非推销 DM 序列 & 周更 3 帖内容运营节奏',
        },
        {
          type: 'table',
          title: '四步“Give First”非推销 DM 跟进序列总览表',
          dataBadge: 'manual-ref',
          headers: ['跟进节点', '核心目标', '高情商短平快英文话术模板（严控 40–60 词！）'],
          rows: [
            [
              '第 1 步（通过后 24h）\n感谢 + 轻破冰',
              '刷好感、确认活人，绝不硬推销',
              'Thanks for connecting, [First Name]! Love what [Company] is doing with [Product Line]. Curious—are you currently handling sourcing for [Category] directly, or is that another team member?',
            ],
            [
              '第 2 步（第 4 天）\n给干货/样品钩子 (Give First)',
              '先给零风险实用价值，展示硬实力',
              'Hey [First Name], quick share—we just put together a 2026 cost & spec comparison sheet for [US/EU] buyers sourcing [Product] directly from ISO factories (shows how clients trim 25% off landed DDP cost). Mind if I drop the PDF link here? No strings attached.',
            ],
            [
              '第 3 步（第 10 天）\n具体案例 + 极简提问',
              '用同行业真实成果触发比价备胎需求',
              "Hi [First Name], we just shipped a 40HQ custom order of [Product] to a distributor in [Nearby State/Country]. Even if you're happy with your current suppliers, many teams keep us as a verified backup for faster lead times. Open to a quick benchmark quote on 1 SKU?",
            ],
            [
              '第 4 步（第 20 天）\n优雅收尾留后路',
              '激发回复或体面转入长线内容培育',
              "Hey [First Name], I know Q1/Q2 gets packed so I won't keep nudging your inbox. If you ever need a backup factory for [Product] with [Key Certification], feel free to reach out anytime. Wishing [Company] a great quarter!",
            ],
          ],
        },
        {
          type: 'templateRef',
          templateId: 'tpl-dm-1',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-dm-2',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-dm-3',
        },
        {
          type: 'templateRef',
          templateId: 'tpl-dm-4',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-give-first-dm',
            title: '实操步骤：管理并执行不撞车、高回复的 20 天 DM 跟进流水线',
            purpose: '用极简、无压的 4 步英文沟通，让通过好友的欧美采购总监愿意回你第一句话或接收你的成本对比 PDF。',
            prerequisites: [
              '提前准备好 1 份真正有价值的《2026 成本与规格对比 PDF》（第 2 步使用，如材质对比、合规标准清单、包装/模具省钱点，不能是干瘪的产品画册）',
              '《ABM 黄金名单表》或表格工具用于记录每位联系人的当前步数与下次跟进日期',
            ],
            entryPath: 'LinkedIn 顶部 “Messaging（消息）” 或 Sales Navigator 收件箱',
            clickAction: '每天固定抽 30 分钟查看昨日新通过的好友（My Network → Connections 按 Recently added 排序），逐个点击 Message 发送对应节点话术',
            settingsGuide: [
              {
                field: '单条消息长度红线',
                meaning: '决定海外高管在手机通知栏扫一眼是否愿意点开回复',
                howToSet: '严格控制在 40–60 个英文单词之内，手机屏幕一屏能看完、不用上下滑动',
              },
              {
                field: '第 2 步发 PDF 原则',
                meaning: 'Permission-based（先问再发）保护发件好感',
                howToSet: '第 4 天先问 “Mind if I drop the PDF link here?”，等对方回 Sure / Yes 后再发资料；绝对不要不问直接甩 PDF 和网址',
              },
              {
                field: '中途回复处理',
                meaning: '四步序列不是机器连发',
                howToSet: '只要对方在任何一步回复了（哪怕只说一句“目前暂时不需要”或“请联系同事 John”），立即终止模板序列并转入真人人工对话',
              },
            ],
            whyThisWay: '高管在手机上看 LinkedIn 消息平均只停留 3–5 秒。500 字长信直接触发垃圾广告本能屏蔽；40 词短提问+先给实用行业对标资料，能把回复率拉到 15%–30%。',
            commonErrors: [
              {
                symptom: '第 1 步发出去没回复，第 4 天心里急就发一大段公司介绍追问',
                fix: '忍住别推销！对方没回通常只是太忙没空理闲聊，第 4 天正好靠“免费对标表格”提供实用价值，绝不可变成抱怨式催促。',
              },
              {
                symptom: '忘记自己之前给谁发到第几步，重发了同一段话',
                fix: '必须在《ABM 黄金名单表》里更新“最近触达日期”与“当前节点（DM1/DM2/DM3/DM4）”，严禁靠脑子记。',
              },
            ],
            expectedResult: '每批 100 位新增好友中稳定获得 15–30 次真实回复对话，其中部分直接转入索取 PDF 或拿 1 个 SKU 核价的 RFQ 阶段。',
          },
        },
      ],
    },
    {
      id: 'sec-4-3',
      code: '4.3',
      title: '个人 IP 与高转化内容运营：让决策人主动找你询盘（周更 3 帖公式）',
      summary: '用 1080×1350 竖版 PDF 轮播帖 + 45 秒车间实拍 + 脱敏案例，免费触达已加的 1,000+ 精准采购总监。',
      blocks: [
        {
          type: 'paragraph',
          text: '当你加了 1,000+ 位精准采购总监为好友后，发原生干货帖相当于零成本每天向这 1,000 位老板免费打广告！当前 LinkedIn 算法流量倾斜最大、B2B 留资最猛的内容格式是 PDF 滑屏文档帖（Document / Carousel Post，1080×1350 竖版 PDF 导出上传）与车间真人实拍短视频：',
        },
        {
          type: 'bulletList',
          title: '每周固定发布 3 篇高价值内容（黄金发布时段：目标国周二至周四上午 8:30–10:30）：',
          items: [
            "• 周二（干货避坑 PDF 轮播，6–8 页）：拆解买家采购痛点（例：7 Hidden Quality Traps When Sourcing CNC Parts from China — And How to Inspect Them），末尾第 8 页自然留一句 DM me 'CHECKLIST' for our full factory QC SOP；",
            '• 周四（车间实景+硬核测试 45 秒视频）：老板或工程师手持手机实拍设备加工精度、原材料检测、欧美装柜实况，展示真实源头厂底气；',
            '• 周五（客户落地案例复盘帖）：用“痛点 → 解决方案 → 量化结果（省了多少成本/缩短几天交期）”结构讲一个真实脱敏客户故事。',
          ],
        },
        {
          type: 'templateRef',
          templateId: 'tpl-pdf-cta',
        },
        {
          type: 'callout',
          variant: 'danger',
          title: 'LinkedIn 发帖防限流核心技巧',
          items: [
            '1. 严禁在正文里直接放外部独立站链接！LinkedIn 极度讨厌把用户引流站外，带外链的帖子自然曝光会直接暴跌 60%–70%。正确做法是把链接放在第一条评论区（Link in first comment），或让感兴趣的买家评论关键词再私信发送；',
            '2. 黄金首小时互动：发帖后 60 分钟内尽快回复每一条评论，并每天花 15 分钟在 5 位目标大客户高管的帖子下方留下有深度的专业评论（不少于 15 个英文词）——这是让陌生大老板主动点开你主页的最快免费捷径！',
          ],
        },
        {
          type: 'dataNotice',
          text: '说明：LinkedIn 官方并未公开披露“外链曝光跌 60%–70%”等具体算法百分比参数；该比例与“1080×1350 竖版 PDF/黄金首小时”属于行业创作者广泛实测及原手册经验总结。核心原则“正文尽量不硬放外链、用优质原生文档留住用户停留时长”在实战中尤为稳妥。',
        },
        {
          type: 'stepTutorial',
          tutorial: {
            id: 'tut-pdf-carousel',
            title: '实操步骤：零基础制作并发布 1080×1350 高转化 PDF 轮播干货帖',
            purpose: '在个人号发布高停留时长、高收藏率的图文滑屏帖，用专业干货让已经加上的欧美买家主动评论或私信询盘。',
            prerequisites: [
              '提炼 1 个买家真正头疼的采购问题（如质检坑、模具公差、海运包装破损、UL/CE 合规差异）',
              '设计工具（Canva / PPT / Figma）新建画布尺寸设为宽 1080px × 高 1350px（4:5 竖屏比例在手机信息流占屏最大）',
            ],
            entryPath: 'LinkedIn 首页顶部发帖栏 “Start a post” → 点击右下角 “More（...）” → 选择 “Add a document（添加文档）”',
            clickAction: '上传导出的 6–8 页 PDF 文件 → 填写英文文档标题（Document title 会直接显示在轮播图上方） → 写好无外链的正文 → 点击 Post 发布',
            settingsGuide: [
              {
                field: '第 1 页（封面页）',
                meaning: '决定买家滑过信息流时是否停下来点下一页',
                howToSet: '大字号粗体写痛点标题（如 7 Hidden Quality Traps...），字数少于 12 个英文词，配 1 张车间或零件高清图',
              },
              {
                field: '第 2–7 页（核心干货页）',
                meaning: '每页只讲 1 个坑 + 1 个检验方法，手机端看才不累',
                howToSet: '每页文字控制在 30–50 词以内，配实拍对比图（错误 vs 合格）或简单数据图表',
              },
              {
                field: '第 8 页（行动号召页）',
                meaning: '把看完全文的读者引导进私信聊业务',
                howToSet: "放一张你的头像与一句清晰引导：DM me 'CHECKLIST' for our full factory QC SOP",
              },
              {
                field: '正文与评论区外链处理',
                meaning: '避免正文直接贴官网网址影响分发，也别忘了准备后置链接',
                howToSet: '正文里不放 https://... 链接；发帖后如果需要给参考网址，立刻在自己帖子的第一条评论区留言附上网址',
              },
            ],
            whyThisWay: 'LinkedIn 算法非常看重“Dwell Time（用户在你帖子前停留和翻页的时间）”。每一页滑过去都在向系统汇报“这篇内容很硬核”，从而自动把帖子推给更多一度、二度人脉。',
            commonErrors: [
              {
                symptom: '把传统 16:9 横版公司产品画册（密密麻麻 40 页）直接上传当 PDF 帖',
                fix: '横版文字在手机上小如蚂蚁，高管 1 秒划走！必须专为手机竖屏重排成 1080×1350、每页只有 1 个重点的 6–8 页轻量精华 PDF。',
              },
              {
                symptom: '发完帖子就关掉网页去忙别的，没人管评论区',
                fix: '务必选在目标国工作日上午 8:30–10:30（如美东/欧洲上午，可用 LinkedIn 自带定时发布功能 Schedule post 避开国内半夜熬夜），并在发布后首小时及时回复互动。',
              },
            ],
            expectedResult: '你的个人主页浏览量（Profile Views）明显上升，开始陆续出现陌生二度人脉点进你主页，以及一度采购好友在评论区或私信索要完整版 CHECKLIST。',
          },
        },
      ],
    },
  ],
};
