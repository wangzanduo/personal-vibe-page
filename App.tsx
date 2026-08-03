/**
 * 应用入口组件
 * 个人作品集单页网站 - 2027届秋招投递
 * 色调：米白背景 + 深绿点缀，简洁克制，学术感
 */

import { useEffect } from 'react';
import './global.css';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
// ProjectsSection 已删除
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { TravelSection } from './components/TravelSection';
import { HighlightSection } from './components/HighlightSection';
import { Footer } from './components/Footer';
import { HandDrawnDecorations } from './components/HandDrawnDecorations';

// Tailwind 配置扩展
if (typeof window !== 'undefined') {
  // @ts-ignore
  window.tailwind = window.tailwind || {};
  // @ts-ignore
  window.tailwind.config = {
    // @ts-ignore
    ...window.tailwind.config,
    theme: {
      extend: {
        colors: {
          primary: {
            DEFAULT: 'hsl(155 60% 22%)',
            light: 'hsl(155 40% 35%)',
            dark: 'hsl(155 70% 15%)',
          },
          background: {
            DEFAULT: 'hsl(48 33% 97%)',
            warm: 'hsl(45 25% 94%)',
            card: 'hsl(48 30% 98%)',
          },
          foreground: {
            DEFAULT: 'hsl(30 10% 12%)',
            muted: 'hsl(30 8% 40%)',
            subtle: 'hsl(30 6% 55%)',
          },
        },
        fontFamily: {
          sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'Noto Sans SC', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        },
      },
    },
  };
}

function App() {
  // 滚动动画观察器
  useEffect(() => {
    const observerCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    });

    const elements = document.querySelectorAll('.scroll-animate');
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      <HandDrawnDecorations />
      <Navbar />
      <main>
        <HeroSection />
        <EducationSection />
        <ExperienceSection />
        <TravelSection />
        <HighlightSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
