/**
 * 实习经历区域组件
 * 艺术化横向卡片布局展示实习经历
 * 左侧：公司Logo/时间/公司/职位，中间：工作内容，右侧：核心成果
 */

import React, { useState } from 'react';
import { Calendar, MapPin, Sparkles, Target, ArrowUpRight, Briefcase } from 'lucide-react';
interface Experience {
  id: number;
  company: string;
  period: string;
  role: string;
  location: string;
  tags: string[];
  highlights: string[];
  results: string[];
}
const experiences: Experience[] = [{
  id: 1,
  company: '字节跳动',
  period: '2026.06 - 2026.08',
  role: '国际电商-美国策略运营实习生',
  location: '上海',
  tags: ['价格运营', '产品协同', '数据分析'],
  highlights: ['以降低高价率为目标，通过下发议价任务、解决比价问题、优化比价规则、给予优价品补贴等，推动商家改价', '主导价格豁免工作，与DS团队协同对Q2 48万价格豁免全量商品进行数据分析，根据商家大促表现进行Q3分层清退与继承管理', '与产品、研发协同，优化议价任务自动下发、比价包时效优化、价格豁免自动入池等功能实现'],
  results: ['议价成功率 +10pp', 'Q2供应价GMV高价率 -5pp', 'DFYD大促高价率目标达成 132.4%', '验证价格豁免对GMV的正向收益']
}, {
  id: 2,
  company: '字节跳动',
  period: '2025.12 - 2026.05',
  role: '抖音电商-价格策略产品实习生',
  location: '上海',
  tags: ['规则优化', 'AI产品', '增长策略'],
  highlights: ['负责全量比价业务规则，协同研发，针对高报错与行业提需对比价大模型进行规则迭代优化', '从0到1搭建线上AI比价链路，满足抖音站内独家专供品比价需求，实现全流程比价闭环', '对店店关系优化并提升覆盖率稳定性，协同cqc团队完成站内外同店采集'],
  results: ['推动20+条业务规则上线', '降低行业比价报错 30%+', '618大促满足1w+独家品比价需求', '带来1000w+ GMV增长', 'S4+品牌店铺覆盖率提升至 97%+']
}, {
  id: 3,
  company: '小红书',
  period: '2025.02 - 2025.11',
  role: '耐消-新势力-商业化运营实习生',
  location: '上海',
  tags: ['广告投放', '线索广告', '一方分析'],
  highlights: ['服务鸿蒙智行、小鹏汽车等KA，深度参与站内广告投放全链路，包括投放前预算分配、投放中指标观测、投放后复盘优化', '从0到1独立负责鸿蒙智行月度表单广告投放复盘，输出表单复盘月报6篇', '回传鸿蒙智行全品牌一方人群数据，建立人群资产贡献、种草效率、用户行为链路等分析报告'],
  results: ['小鹏Mona3实现3000w+曝光', '增加1000+留资', '投放账户CPL下降 30%+', '一方人群重合度达 80%+', '链路平均决策周期下降 5天']
}, {
  id: 4,
  company: 'Moka',
  period: '2024.06 - 2024.09',
  role: '产品运营实习生',
  location: '上海',
  tags: ['产品迭代', '数据分析', '客户运营'],
  highlights: ['服务Moka客户进行招聘与人事管理系统产品迭代优化，与研发沟通客户需求', '围绕招聘漏斗自主搭建招聘数据看板，帮助客户招聘数据可视化', '新功能上线后内部同步客户成功部门运营团队，并针对客户进行精准培训'],
  results: ['OA审批流平均耗时缩短 1.3天', '简历处理时间平均缩短 2.5小时', '使用NPS问卷获得平均 9.3分好评']
}, {
  id: 5,
  company: '万博宣伟',
  period: '2024.02 - 2024.06',
  role: 'PR Intern Healthcare Team',
  location: '上海',
  tags: ['公关传播', '项目管理', '数据监测'],
  highlights: ['深度参与肿瘤宣传周、世界高血压日、特应性皮炎宣传等项目传播', '项目前期进行市场调研，制定活动方案；传播中进行实时数据监测', '传播结束后对传播整体情况进行总结，分析原发稿件、转载稿件、曝光量等数据'],
  results: ['推动全媒体100w+曝光量项目全程落地']
}];
export function ExperienceSection() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  return <section id="experience" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[hsl(var(--background-warm))]">
      <div className="max-w-6xl mx-auto">
        {/* 艺术化标题 */}
        <div className="text-center mb-16 scroll-animate">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[hsl(var(--primary))]" />
            <p className="text-sm text-[hsl(var(--primary))] font-medium tracking-[0.2em] uppercase">
              Experience
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[hsl(var(--primary))]" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-[hsl(var(--foreground))] to-[hsl(var(--foreground-subtle))] bg-clip-text text-transparent mb-4">
            实习经历
          </h2>
          <p className="text-[hsl(var(--foreground-muted))] max-w-2xl mx-auto leading-relaxed" style={{}}>会当凌绝顶，一览众山小</p>
        </div>

        {/* 经历列表 - 垂直时间线 */}
        <div className="relative">
          {/* 中央时间线 */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[hsl(var(--primary)/0.3)] via-[hsl(var(--primary)/0.5)] to-[hsl(var(--primary)/0.3)]" />
          
          <div className="space-y-10">
            {experiences.map((exp, index) => <div key={exp.id} className="scroll-animate relative pl-12 md:pl-20" style={{
            transitionDelay: `${index * 100}ms`
          }} onMouseEnter={() => setHoveredId(exp.id)} onMouseLeave={() => setHoveredId(null)}>
                {/* 时间节点 */}
                <div className="absolute left-0 md:left-4 top-0 transform translate-x-1.5 md:translate-x-1.5">
                  <div className={`w-5 h-5 rounded-full border-2 border-[hsl(var(--primary))] bg-[hsl(var(--background))] flex items-center justify-center transition-all duration-300 ${hoveredId === exp.id ? 'scale-125 bg-[hsl(var(--primary))]' : ''}`}>
                    <div className={`w-2 h-2 rounded-full transition-colors ${hoveredId === exp.id ? 'bg-white' : 'bg-[hsl(var(--primary))]'}`} />
                  </div>
                </div>

                {/* 经历卡片 */}
                <div className="group bg-[hsl(var(--background-card))] rounded-2xl border border-[hsl(var(--border))] hover:border-[hsl(var(--primary)/0.4)] hover:shadow-xl transition-all duration-500 overflow-hidden hover:-translate-y-1">
                  {/* 顶部渐变条 */}
                  <div className="h-1 bg-gradient-to-r from-[hsl(var(--primary)/0.8)] via-[hsl(var(--primary))] to-[hsl(var(--primary)/0.8)]" />
                  
                  <div className="p-6 md:p-8">
                    {/* 头部：公司信息 */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-[hsl(var(--border))]">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Briefcase className="w-5 h-5 text-[hsl(var(--primary))]" />
                          <h3 className="text-xl md:text-2xl font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                            {exp.company}
                          </h3>
                        </div>
                        <p className="text-[hsl(var(--primary))] font-medium text-base">
                          {exp.role}
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-[hsl(var(--foreground-subtle))]">
                        <div className="flex items-center gap-1.5">
                          <Calendar size={14} className="text-[hsl(var(--primary))]" />
                          <span className="font-medium">{exp.period}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <MapPin size={14} className="text-[hsl(var(--primary))]" />
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    {/* 标签 */}
                    <div className="flex flex-wrap gap-2 mb-6">
                      {exp.tags.map(tag => <span key={tag} className="px-3 py-1.5 text-xs font-medium bg-gradient-to-r from-[hsl(var(--primary)/0.12)] to-[hsl(var(--primary)/0.06)] text-[hsl(var(--primary))] rounded-full border border-[hsl(var(--primary)/0.2)] hover:border-[hsl(var(--primary)/0.4)] transition-colors">
                          {tag}
                        </span>)}
                    </div>

                    {/* 工作内容 */}
                    <div className="mb-6">
                      <div className="flex items-center gap-2 mb-4">
                        <Sparkles className="w-4 h-4 text-[hsl(var(--primary))]" />
                        <h4 className="text-sm font-semibold text-[hsl(var(--foreground))] uppercase tracking-wider">
                          工作内容
                        </h4>
                      </div>
                      <ul className="space-y-3">
                        {exp.highlights.map((item, idx) => <li key={idx} className="flex items-start gap-3 text-sm text-[hsl(var(--foreground-muted))] leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))] mt-2 flex-shrink-0" />
                            <span className="group-hover:text-[hsl(var(--foreground))] transition-colors">{item}</span>
                          </li>)}
                      </ul>
                    </div>

                    {/* 核心成果 */}
                    <div className="bg-gradient-to-br from-[hsl(var(--primary)/0.1)] via-[hsl(var(--primary)/0.05)] to-transparent rounded-xl p-5 border border-[hsl(var(--primary)/0.15)]">
                      <div className="flex items-center gap-2 mb-4">
                        <Target className="w-4 h-4 text-[hsl(var(--primary))]" />
                        <h4 className="text-sm font-semibold text-[hsl(var(--foreground))] uppercase tracking-wider">
                          核心成果
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {exp.results.map((result, idx) => <div key={idx} className="flex items-center gap-2 text-sm">
                            <ArrowUpRight className="w-4 h-4 text-[hsl(var(--primary))] flex-shrink-0" />
                            <span className="text-[hsl(var(--foreground))] font-medium">{result}</span>
                          </div>)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </div>
    </section>;
}