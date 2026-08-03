/**
 * About Me 区域组件
 * 个人自述和兴趣爱好展示
 */

import React from 'react';
import { BookOpen, Coffee, Camera, Plane, Music, Palette } from 'lucide-react';
const hobbies = [{
  icon: BookOpen,
  name: '阅读',
  desc: 'Lorem ipsum'
}, {
  icon: Coffee,
  name: '咖啡',
  desc: 'Dolor sit amet'
}, {
  icon: Camera,
  name: '摄影',
  desc: 'Consectetur'
}, {
  icon: Plane,
  name: '旅行',
  desc: 'Adipiscing elit'
}, {
  icon: Music,
  name: '音乐',
  desc: 'Sed do eiusmod'
}, {
  icon: Palette,
  name: '艺术',
  desc: 'Tempor incididunt'
}];
export function AboutSection() {
  return <section id="about" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8 bg-[hsl(var(--background-warm))]">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* 左侧 - 自述 */}
          <div className="scroll-animate">
            <p className="text-sm text-[hsl(var(--primary))] font-medium tracking-wide uppercase mb-3">
              About Me
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mb-6">
              关于我
            </h2>
            <div className="space-y-4 text-[hsl(var(--foreground-muted))] leading-relaxed">
              
              <p>Hi，你好，我是王赞铎，来自河北邯郸，目前base上海～</p>
              <p>这个个人网站的呈现是我拥抱新兴科技的一次尝试，让我意识到科技的快速进步与个人学海之路的漫漫。</p>
              <p>我热爱生活，喜欢阅读、写作、音乐剧、跳舞，也喜欢徒步、旅行、健身、摄影，最近也开始爱上攀岩，希望能认识更多小伙伴一起交流学习～</p>
              <p>无论我们是否相逢，都祝福大家今天安好。</p>
              <p>干杯吧我的朋友🍻 忘掉一切烦忧，无论在路上，还是在路口，都能记得今夜的酒。</p>
              
            </div>

            {/* 个人标签 */}
            <div className="flex flex-wrap gap-3 mt-8">
              {['非典型ENFJ', '终身学习者', '细节控', '团队协作者', '创意爱好者'].map(tag => <span key={tag} className="px-4 py-2 text-sm font-medium bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))] rounded-full border border-[hsl(var(--primary)/0.2)]">
                  {tag}
                </span>)}
            </div>
          </div>

          {/* 右侧 - 兴趣爱好 */}
          <div className="scroll-animate" style={{
          transitionDelay: '200ms'
        }}>
            <h3 className="text-xl font-semibold text-[hsl(var(--foreground))] mb-6">
              兴趣爱好
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {hobbies.map((hobby, index) => <div key={hobby.name} className="group p-4 bg-[hsl(var(--background-card))] rounded-xl border border-[hsl(var(--border))] hover:border-[hsl(var(--primary)/0.3)] hover:shadow-md transition-all duration-300 text-center" style={{
              animationDelay: `${index * 100}ms`
            }}>
                  <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-[hsl(var(--primary)/0.1)] flex items-center justify-center group-hover:bg-[hsl(var(--primary)/0.2)] transition-colors">
                    <hobby.icon className="w-6 h-6 text-[hsl(var(--primary))]" />
                  </div>
                  <h4 className="font-medium text-[hsl(var(--foreground))] mb-1">
                    {hobby.name}
                  </h4>
                  <p className="text-xs text-[hsl(var(--foreground-subtle))]">
                    {hobby.desc}
                  </p>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
}