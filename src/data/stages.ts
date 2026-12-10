import { StageMeta } from '../types/course';

export const STAGES: StageMeta[] = [
  {
    id: 'stage-1',
    order: 1,
    label: '第一阶段',
    title: '底层逻辑、账号矩阵与门面基建',
    subtitle: '先守住防封底线、把业务员主页改造成“行走的工厂展厅”，再谈精准触达大客户',
    deliverySummary:
      '明确客单价生死线与“自然+付费”配比；掌握中国团队防封/防限流铁律；将老板/业务员个人 Profile 改造成高转化 B2B 落地页；完成 Company Page 与 Insight Tag/CAPI 埋点。',
    chapterSlugs: ['ch-01', 'ch-02'],
  },
  {
    id: 'stage-2',
    order: 2,
    label: '第二阶段',
    title: '免费主动开发引擎——Sales Navigator 拓客与非推销破冰',
    subtitle: '零广告费也能精准撬动世界 500 强与欧美区域龙头，把每天 1 小时变成稳定大单来源',
    deliverySummary:
      '用布尔逻辑与 6 维筛选直锁欧美真拍板人并构建 ABM 客户表；掌握高通过率邀请函与 4 步非推销 DM 序列；落地每周 3 帖 PDF 轮播干货内容吸引决策人主动询盘。',
    chapterSlugs: ['ch-03', 'ch-04'],
  },
  {
    id: 'stage-3',
    order: 3,
    label: '第三阶段',
    title: '精准付费投放——LinkedIn Ads ABM 实战',
    subtitle: '避开传统单图烧钱陷阱，用 Thought Leader Ads + 公司名单轰炸 + 手动竞价把每分钱花在刀刃上',
    deliverySummary:
      '抛弃低效传统单图，主攻 Thought Leader Ads（个人帖加热）与 Document Ads（白皮书留资）；上传目标公司名单 ABM 轰炸；关闭三大默认烧钱开关并用手动出价省 30%–50% 费用。',
    chapterSlugs: ['ch-05', 'ch-06'],
  },
  {
    id: 'stage-4',
    order: 4,
    label: '第四阶段',
    title: '数据诊断、大厂 RFQ 逼单与 90 天双实盘复盘',
    subtitle: '看透访客与点击者的真实职位，用多触点专业跟进把高管线索变成几十万美金年度大单',
    deliverySummary:
      '盯紧 SSI 评分、回复率与广告职位分布报告及时止损；打通“领英+邮件+独立站”多触点切入欧美大厂白名单；完整复盘精密 CNC 厂（$32 万框架协议）与商用储能厂（30.8x ROAS）实盘。',
    chapterSlugs: ['ch-07', 'ch-08'],
  },
];
