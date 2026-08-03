/**
 * 教育背景板块组件
 * 展示学历信息并突出在校期间的学生工作经历
 */

import React from 'react';
import { GraduationCap, Calendar, Award, Users, Star, Trophy, BookOpen, Mic, Flag } from 'lucide-react';
interface StudentWork {
  id: number;
  role: string;
  organization: string;
  period: string;
  description: string;
  achievements: string[];
  icon: React.ReactNode;
}
interface EducationInfo {
  school: string;
  degree: string;
  major: string;
  period: string;
  gpa: string;
  honors: string[];
  courses: string;
}
const educations: EducationInfo[] = [{
  school: '上海财经大学',
  degree: '硕士',
  major: '传播学（学硕）',
  period: '2025.09 - 2027.06',
  gpa: '3.9/4.0',
  honors: ['综测成绩全系第二名保研'],
  courses: '网络数据挖掘、品牌传播学、广告营销、数据可视化'
}, {
  school: '上海财经大学',
  degree: '本科',
  major: '数据新闻',
  period: '2021.09 - 2025.06',
  gpa: '3.8',
  honors: ['班级绩点第一名', '人民奖学金', '优秀学生干部', '优秀团员', '雅思7.5', '六级608', '四级623'],
  courses: '新闻学、数据挖掘、Python、R语言、数据可视化'
}];
const studentWorks: StudentWork[] = [{
  id: 1,
  role: '本科四年班长',
  organization: '上海财经大学人文学院',
  period: '2021.09 - 2025.06',
  description: '负责与学院老师对接，组织安排班级事务，关心同学，组织班级活动',
  achievements: ['连续四年担任班长，服务班级同学', '组织班级活动，增进同学情感', '负责与学院老师对接，协调班级事务'],
  icon: <Users className="w-5 h-5" />
}, {
  id: 2,
  role: '第22届学生会主席',
  organization: '上海财经大学人文学院学生会',
  period: '2023.06 - 2024.06',
  description: '统筹协调学院八个职能部门分工协作，举办学院特色活动，承办校级赛事活动',
  achievements: ['统筹协调八个职能部门分工协作', '一学年举办30+次活动，覆盖全院师生', '承办校级赛事活动，提升学院影响力'],
  icon: <Star className="w-5 h-5" />
}, {
  id: 3,
  role: '党支部副书记',
  organization: '上海财经大学人文学院党支部',
  period: '2025.09 - 2026.09',
  description: '协助书记开展党支部日常工作，落实党建工作任务',
  achievements: ['根据校党委安排定期开展党支部学习', '组织红色基地实践参观活动', '积极吸纳新党员同学，壮大学生党员队伍'],
  icon: <Flag className="w-5 h-5" />
}];
export function EducationSection() {
  return <section id="education" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[hsl(var(--background))]">
      <div className="max-w-6xl mx-auto">
        {/* 艺术化标题 */}
        <div className="text-center mb-16 scroll-animate">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-[hsl(var(--primary))]" />
            <p className="text-sm text-[hsl(var(--primary))] font-medium tracking-[0.2em] uppercase">
              Education
            </p>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-[hsl(var(--primary))]" />
          </div>
          <h2 className="text-3xl md:text-5xl font-bold bg-gradient-to-r from-[hsl(var(--foreground))] to-[hsl(var(--foreground-subtle))] bg-clip-text text-transparent mb-4">
            教育背景
          </h2>
          <p className="text-[hsl(var(--foreground-muted))] max-w-2xl mx-auto leading-relaxed" style={{}}>自能成羽翼，何必仰云梯</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* 左侧：学历信息卡片 */}
          <div className="lg:col-span-5 space-y-6">
            {educations.map((edu, index) => <div key={edu.degree} className="scroll-animate bg-[hsl(var(--background-card))] rounded-2xl border border-[hsl(var(--border))] p-8 relative overflow-hidden group hover:border-[hsl(var(--primary)/0.4)] hover:shadow-xl transition-all duration-500" style={{
            transitionDelay: `${index * 100}ms`
          }}>
                {/* 装饰背景 */}
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-[hsl(var(--primary)/0.1)] to-transparent rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
                
                {/* 顶部渐变条 */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[hsl(var(--primary)/0.8)] via-[hsl(var(--primary))] to-[hsl(var(--primary)/0.8)]" />
                
                <div className="relative">
                  {/* 学校 Logo 区域 */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[hsl(var(--primary)/0.15)] to-[hsl(var(--primary)/0.05)] flex items-center justify-center border border-[hsl(var(--primary)/0.2)]">
                      <GraduationCap className="w-8 h-8 text-[hsl(var(--primary))]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[hsl(var(--foreground))]">
                        {edu.school}
                      </h3>
                      <p className="text-[hsl(var(--primary))] font-medium">
                        {edu.degree} · {edu.major}
                      </p>
                    </div>
                  </div>

                  {/* 基本信息 */}
                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 text-[hsl(var(--foreground-muted))]">
                      <Calendar className="w-4 h-4 text-[hsl(var(--primary))]" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-3 text-[hsl(var(--foreground-muted))]">
                      <BookOpen className="w-4 h-4 text-[hsl(var(--primary))]" />
                      <span>GPA: <span className="font-semibold text-[hsl(var(--foreground))]">{edu.gpa}</span></span>
                    </div>
                  </div>

                  {/* 荣誉标签 */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-3">
                      <Award className="w-4 h-4 text-[hsl(var(--primary))]" />
                      <span className="text-sm font-semibold text-[hsl(var(--foreground))]">在校荣誉</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {edu.honors.map(honor => <span key={honor} className="px-3 py-1.5 text-sm font-medium bg-gradient-to-r from-[hsl(var(--primary)/0.12)] to-[hsl(var(--primary)/0.06)] text-[hsl(var(--primary))] rounded-full border border-[hsl(var(--primary)/0.2)]">
                          {honor}
                        </span>)}
                    </div>
                  </div>

                  {/* 主修课程 */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <BookOpen className="w-4 h-4 text-[hsl(var(--primary))]" />
                      <span className="text-sm font-semibold text-[hsl(var(--foreground))]">主修课程</span>
                    </div>
                    <p className="text-sm text-[hsl(var(--foreground-muted))] leading-relaxed">
                      {edu.courses}
                    </p>
                  </div>
                </div>
              </div>)}
          </div>

          {/* 右侧：学生工作经历 */}
          <div className="lg:col-span-7 space-y-6">
            {/* 学生工作标题 */}
            <div className="flex items-center gap-3 mb-6 scroll-animate">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[hsl(var(--primary)/0.15)] to-[hsl(var(--primary)/0.05)] flex items-center justify-center">
                <Star className="w-5 h-5 text-[hsl(var(--primary))]" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[hsl(var(--foreground))]">学生工作经历</h3>
                <p className="text-sm text-[hsl(var(--foreground-muted))]">在校期间积极投身学生组织与实践活动</p>
              </div>
            </div>

            {/* 学生工作卡片列表 */}
            {studentWorks.map((work, index) => <div key={work.id} className="scroll-animate bg-[hsl(var(--background-card))] rounded-xl border border-[hsl(var(--border))] p-6 hover:border-[hsl(var(--primary)/0.4)] hover:shadow-lg transition-all duration-300 group" style={{
            transitionDelay: `${index * 100}ms`
          }}>
                <div className="flex items-start gap-4">
                  {/* 图标 */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[hsl(var(--primary)/0.15)] to-[hsl(var(--primary)/0.05)] flex items-center justify-center border border-[hsl(var(--primary)/0.2)] flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <div className="text-[hsl(var(--primary))]">
                      {work.icon}
                    </div>
                  </div>

                  {/* 内容 */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h4 className="text-lg font-bold text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
                        {work.role}
                      </h4>
                      <span className="text-sm text-[hsl(var(--foreground-subtle))] font-medium">
                        {work.period}
                      </span>
                    </div>
                    <p className="text-sm text-[hsl(var(--primary))] font-medium mb-2">
                      {work.organization}
                    </p>
                    <p className="text-sm text-[hsl(var(--foreground-muted))] mb-4">
                      {work.description}
                    </p>

                    {/* 成果列表 */}
                    <div className="bg-gradient-to-r from-[hsl(var(--primary)/0.08)] to-transparent rounded-lg p-4 border-l-2 border-[hsl(var(--primary))]">
                      <ul className="space-y-2">
                        {work.achievements.map((achievement, idx) => <li key={idx} className="flex items-start gap-2 text-sm text-[hsl(var(--foreground))]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--primary))] mt-1.5 flex-shrink-0" />
                            <span>{achievement}</span>
                          </li>)}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>)}
          </div>
        </div>
      </div>
    </section>;
}