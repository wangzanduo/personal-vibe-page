/**
 * Hero区域组件
 * 左右分栏布局：左侧介绍文字和CTA，右侧照片展示
 */

import React from 'react';
import { ArrowDown, FileText } from 'lucide-react';

// 使用紫色底生活照片
const photo = {
  id: 1,
  alt: '生活照',
  src: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/491fad94-57d4-4996-b26e-b524be3fd10c/e677a2796c7df39d32160c9567e18d43.jpg'
};
const tags = [{
  emoji: '🐶',
  label: 'ENFJ',
  color: 'from-teal-400 to-emerald-500'
}, {
  emoji: '✨',
  label: '热爱探索生活',
  color: 'from-sky-400 to-cyan-500'
}, {
  emoji: '🎭',
  label: '喜欢文化艺术',
  color: 'from-teal-400 to-sky-500'
}, {
  emoji: '✈️',
  label: '徒步与旅行',
  color: 'from-emerald-400 to-teal-500'
}, {
  emoji: '🩰',
  label: '芭蕾',
  color: 'from-cyan-400 to-teal-500'
}];
export function HeroSection() {
  const handleScrollToExperience = () => {
    const element = document.querySelector('#experience');
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth'
      });
    }
  };
  return <section id="hero" className="min-h-screen flex items-center pt-20 md:pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* 左侧内容 */}
          <div className="order-2 md:order-1 space-y-6">
            {/* 主标题 */}
            <div className="space-y-4 animate-fade-in-up">
              <p className="text-sm md:text-base text-[hsl(var(--accent-green))] font-medium tracking-wide" style={{}}>👋 Hello, I'm Dorothy</p>
              <div className="flex items-center gap-4 flex-wrap">
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
                  <span className="bg-gradient-to-r from-teal-500 via-emerald-500 to-cyan-500 bg-clip-text text-transparent">HI    我是王赞铎</span>
                </h1>
                <span className="text-lg md:text-xl text-[hsl(var(--primary))] italic font-serif tracking-wide opacity-80">生如逆旅，一苇以航</span>
              </div>
              <p className="text-lg md:text-xl text-[hsl(var(--accent-blue))] font-medium" style={{
              fontFamily: "serif"
            }}>非典型ENFJ，有多段实习经历，喜欢体验新的有趣的事情</p>
            </div>

            {/* 详细介绍 */}
            <p className="text-base md:text-lg text-[hsl(var(--foreground-muted))] leading-relaxed max-w-xl animate-fade-in-up delay-200" style={{
            color: "#a855f7",
            fontWeight: "600"
          }}>Looking for 运营/产品相关</p>

            {/* CTA按钮 */}
            <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
              <button onClick={handleScrollToExperience} className="inline-flex items-center gap-2 px-6 py-3 bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))] rounded-full font-medium hover:bg-[hsl(var(--primary-light))] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5">
                查看经历
                <ArrowDown size={18} />
              </button>
              <a href="https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ee322324-7b88-4cab-9f79-adf89ff65ad2/王赞铎-上海财经大学.pdf" download="王赞铎-上海财经大学.pdf" className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[hsl(var(--primary))] text-[hsl(var(--primary))] rounded-full font-medium hover:bg-[hsl(var(--primary))] hover:text-[hsl(var(--primary-foreground))] transition-all duration-300">
                <FileText size={18} />
                下载简历
              </a>
            </div>

            {/* 标签展示 */}
            <div className="flex flex-wrap gap-3 pt-2 animate-fade-in-up delay-400">
              {tags.map((tag, index) => <span key={tag.label} className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r ${tag.color} text-white shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-default`} style={{
              animationDelay: `${400 + index * 100}ms`
            }}>
                  <span>{tag.emoji}</span>
                  <span>{tag.label}</span>
                </span>)}
            </div>
          </div>

          {/* 右侧照片展示 */}
          <div className="order-1 md:order-2 flex justify-center md:justify-end">
            <div className="relative w-72 h-80 md:w-80 md:h-96 lg:w-96 lg:h-[28rem]">
              <div className="absolute inset-0 rounded-2xl overflow-hidden shadow-xl">
                <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" onError={e => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.parentElement?.querySelector('.fallback')?.classList.remove('hidden');
              }} />
                <div className="fallback hidden w-full h-full bg-gradient-to-br from-[hsl(var(--background-warm))] to-[hsl(var(--border))] flex items-center justify-center">
                  <span className="text-[hsl(var(--foreground-subtle))] text-lg">
                    照片加载失败
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
}