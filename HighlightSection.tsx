/**
 * 精彩瞬间板块组件
 * 展示大学生涯中的重要活动和荣誉时刻
 * 支持点击查看详细感受
 */

import { useState } from 'react';
import { X, Trophy, Mic, Flag, Award, Users, Sparkles, Calendar, MapPin, Theater } from 'lucide-react';
interface Highlight {
  id: number;
  date: string;
  title: string;
  subtitle: string;
  description: string;
  images: string[];
  icon: React.ReactNode;
  feeling?: string;
}
const highlights: Highlight[] = [{
  id: 6,
  date: '2024年',
  title: '剧场时刻',
  subtitle: '在戏梦人生中体验别样精彩',
  description: '在一次次幕启幕落的舞台瞬间里、在多样的戏梦人生中体验到别样的精彩。',
  images: ['https://cdn-tos-cn.bytedance.net/obj/aipa-tos/c0b257e9-b39e-418d-898f-48cac9bd73c7/音乐剧1.jpg', 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/72b0c19a-2688-44e5-b07a-99e20c5a076e/音乐剧3.jpg'],
  icon: <Theater className="w-5 h-5" />,
  feeling: ''
}, {
  id: 1,
  date: '2023年5月',
  title: '大学生安全知识竞赛总决赛',
  subtitle: '知识铸就安全防线',
  description: '代表学校参加大学生安全知识竞赛总决赛，在激烈角逐中展现扎实的安全知识储备。',
  images: ['https://cdn-tos-cn.bytedance.net/obj/aipa-tos/d0242c60-5286-4602-82c8-64f448f7fbef/精彩瞬间/大学生安全知识竞赛.jpg', 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/c0ceccf4-6c3c-463f-ab8f-6c3335a2d464/安全知识竞赛2.jpg', 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/6cd3431f-4176-4ea7-9730-0c7a44c97301/安全知识竞赛3.jpg'],
  icon: <Award className="w-5 h-5" />,
  feeling: '这次比赛筹备期间我学到了许多安全知识，并且第一次尝试使用灭火器。通过与小伙伴们的有序分工协作，我们最终获得三等奖的好成绩。'
}, {
  id: 2,
  date: '2021年10月',
  title: '第一次参加辩论赛',
  subtitle: '思维的交锋，言语的较量',
  description: '初次踏上辩论赛场，凭借充分的准备和敏捷的思维，在激烈的对决中获得了胜利。',
  images: ['https://cdn-tos-cn.bytedance.net/obj/aipa-tos/503d4793-e76b-47c9-b3b5-109b33161c35/辩论赛-新.jpg'],
  icon: <Sparkles className="w-5 h-5" />,
  feeling: '辩论赛场上唇枪舌剑的背后是许多个夜晚与小伙伴们准备材料、磨练攻防。辩论让我体会到文字的魅力，也让我享受思辨的交锋。'
}, {
  id: 3,
  date: '2024年7月',
  title: '重走长征路',
  subtitle: '追寻红色足迹，传承革命精神',
  description: '参加"重走长征路"活动，来到红军长征起点江西赣州，切身感受长征精神的伟大力量。',
  images: ['https://cdn-tos-cn.bytedance.net/obj/aipa-tos/d0242c60-5286-4602-82c8-64f448f7fbef/精彩瞬间/重走长征路-赣州2.jpg', 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/d0242c60-5286-4602-82c8-64f448f7fbef/精彩瞬间/重走长征路-赣州1.jpg', 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/d0242c60-5286-4602-82c8-64f448f7fbef/精彩瞬间/重走长征路-赣州3.jpg'],
  icon: <Flag className="w-5 h-5" />,
  feeling: '在炎炎夏日重走上一段长征小道，让我由衷对革命先烈感到敬佩。他们以坚韧不拔的毅力、舍己为民的精神为中华民族的解放奉献生命。'
}, {
  id: 4,
  date: '2024年11月',
  title: '第七届进博会志愿者',
  subtitle: '"小叶子"的志愿服务之旅',
  description: '担任第七届进博会志愿者"小叶子"，以驻馆身份负责2.1号汽车馆各个展区的导引、联络与讲解工作。',
  images: ['https://cdn-tos-cn.bytedance.net/obj/aipa-tos/7b9bd54a-e4a1-488f-a1a1-00de89d2dcf1/进博会-新2.jpg', 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/6138ef51-460e-4883-a8c0-c60f65557b4e/进博会-新1.jpg', 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/6e0e9c00-048f-4f46-9d05-fd73bbeb7d7e/进博会-新3.jpg'],
  icon: <Users className="w-5 h-5" />,
  feeling: '在进博会的场馆里，我见证了到前沿科技，也拥抱了多元兼容。志愿者的服务工作虽然辛苦，却让我收获到快乐与友谊，也目睹了中国的强大，在场馆里服务的点点滴滴构筑起美好的回忆。'
}, {
  id: 5,
  date: '2024年10月',
  title: '上海市大学生演讲比赛总决赛',
  subtitle: '"魅力新秀"奖获得者',
  description: '参与上海市大学生演讲比赛总决赛，凭借出色的演讲表现荣获"魅力新秀"奖。',
  images: ['https://cdn-tos-cn.bytedance.net/obj/aipa-tos/d0242c60-5286-4602-82c8-64f448f7fbef/精彩瞬间/上海市大学生演讲比赛总决赛1.jpg', 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/d0242c60-5286-4602-82c8-64f448f7fbef/精彩瞬间/上海市大学生演讲比赛总决赛2.jpg', 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/d0242c60-5286-4602-82c8-64f448f7fbef/精彩瞬间/上海市大学生演讲比赛总决赛3.jpg'],
  icon: <Mic className="w-5 h-5" />,
  feeling: '这次演讲比赛给予了我展示的平台，也让我认识了来自上海各个高校的优秀同学，收获很多成长。'
}];
export function HighlightSection() {
  const [selectedHighlight, setSelectedHighlight] = useState<Highlight | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [imageErrors, setImageErrors] = useState<Set<string>>(new Set());
  const handleImageError = (imageUrl: string) => {
    setImageErrors(prev => new Set(prev).add(imageUrl));
  };
  const openModal = (highlight: Highlight) => {
    setSelectedHighlight(highlight);
    setCurrentImageIndex(0);
  };
  const closeModal = () => {
    setSelectedHighlight(null);
    setCurrentImageIndex(0);
  };
  const nextImage = () => {
    if (selectedHighlight) {
      setCurrentImageIndex(prev => (prev + 1) % selectedHighlight.images.length);
    }
  };
  const prevImage = () => {
    if (selectedHighlight) {
      setCurrentImageIndex(prev => prev === 0 ? selectedHighlight.images.length - 1 : prev - 1);
    }
  };
  return <section id="highlights" className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-[hsl(var(--background))] relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 right-20 w-48 h-48 rounded-full bg-[hsl(var(--primary)/0.03)] blur-3xl" />
        <div className="absolute bottom-20 left-20 w-56 h-56 rounded-full bg-[hsl(var(--accent-green)/0.05)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* 标题区域 */}
        <div className="text-center mb-12 scroll-animate">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[hsl(var(--primary)/0.08)] rounded-full mb-4">
            <Trophy className="w-4 h-4 text-[hsl(var(--primary))]" />
            <span className="text-sm font-medium text-[hsl(var(--primary))]">Highlights</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[hsl(var(--foreground))] mb-3">
            精彩瞬间
          </h2>
          <p className="text-[hsl(var(--foreground-muted))] max-w-lg mx-auto text-sm leading-relaxed" style={{}}>无名之草也能锦绣如花。</p>
        </div>

        {/* 精彩瞬间卡片网格 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((highlight, index) => <div key={highlight.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 cursor-pointer scroll-animate" style={{
          animationDelay: `${index * 100}ms`
        }} onClick={() => openModal(highlight)}>
              {/* 图片区域 */}
              <div className="relative h-48 overflow-hidden bg-[hsl(var(--background-warm))]">
                {!imageErrors.has(highlight.images[0]) ? <img src={highlight.images[0]} alt={highlight.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onError={() => handleImageError(highlight.images[0])} /> : <div className="w-full h-full flex items-center justify-center text-[hsl(var(--foreground-muted))]">
                    {highlight.icon}
                  </div>}
                
                {/* 日期标签 */}
                <div className="absolute top-3 left-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3 h-3 text-[hsl(var(--primary))]" />
                    <span className="text-xs font-medium text-[hsl(var(--foreground))]">
                      {highlight.date}
                    </span>
                  </div>
                </div>

                {/* 图片数量指示器 */}
                {highlight.images.length > 1 && <div className="absolute top-3 right-3 px-2 py-1 bg-black/50 backdrop-blur-sm rounded-full">
                    <span className="text-xs text-white font-medium">
                      {highlight.images.length} 张
                    </span>
                  </div>}
              </div>

              {/* 内容区域 */}
              <div className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 bg-[hsl(var(--primary)/0.08)] rounded-xl">
                    <div className="text-[hsl(var(--primary))]">
                      {highlight.icon}
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-[hsl(var(--foreground))] mb-1 line-clamp-1">
                      {highlight.title}
                    </h3>
                    <p className="text-xs text-[hsl(var(--primary))] font-medium">
                      {highlight.subtitle}
                    </p>
                  </div>
                </div>
                
                <p className="text-sm text-[hsl(var(--foreground-muted))] leading-relaxed line-clamp-2">
                  {highlight.description}
                </p>

                {/* 点击查看提示 */}
                <div className="mt-4 pt-4 border-t border-[hsl(var(--border))]">
                  <span className="text-xs text-[hsl(var(--foreground-subtle))] flex items-center gap-1.5 group-hover:text-[hsl(var(--primary))] transition-colors">
                    <Sparkles className="w-3 h-3" />
                    点击查看我的感受与收获
                  </span>
                </div>
              </div>
            </div>)}
        </div>
      </div>

      {/* 详情弹窗 */}
      {selectedHighlight && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={closeModal}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          
          <div className="relative max-w-2xl w-full max-h-[90vh] bg-white rounded-2xl overflow-hidden animate-scale-in flex flex-col" onClick={e => e.stopPropagation()}>
            {/* 关闭按钮 */}
            <button onClick={closeModal} className="absolute top-4 right-4 z-10 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-md hover:bg-[hsl(var(--background-warm))] transition-colors">
              <X size={18} className="text-[hsl(var(--foreground-muted))]" />
            </button>

            {/* 图片轮播区域 */}
            <div className="relative h-64 md:h-80 bg-[hsl(var(--background-warm))] flex-shrink-0">
              {!imageErrors.has(selectedHighlight.images[currentImageIndex]) ? <img src={selectedHighlight.images[currentImageIndex]} alt={selectedHighlight.title} className="w-full h-full object-cover" onError={() => handleImageError(selectedHighlight.images[currentImageIndex])} /> : <div className="w-full h-full flex items-center justify-center text-[hsl(var(--foreground-muted))]">
                  <div className="text-center">
                    {selectedHighlight.icon}
                    <p className="mt-2 text-sm">{selectedHighlight.title}</p>
                  </div>
                </div>}

              {/* 图片切换按钮 */}
              {selectedHighlight.images.length > 1 && <>
                  <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-colors">
                    <svg className="w-5 h-5 text-[hsl(var(--foreground))]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-md hover:bg-white transition-colors">
                    <svg className="w-5 h-5 text-[hsl(var(--foreground))]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {/* 图片指示器 */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {selectedHighlight.images.map((_, idx) => <button key={idx} onClick={() => setCurrentImageIndex(idx)} className={`w-2 h-2 rounded-full transition-colors ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50 hover:bg-white/70'}`} />)}
                  </div>
                </>}

              {/* 日期标签 */}
              <div className="absolute top-4 left-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full">
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
                  <span className="text-sm font-medium text-[hsl(var(--foreground))]">
                    {selectedHighlight.date}
                  </span>
                </div>
              </div>
            </div>

            {/* 内容区域 */}
            <div className="p-6 overflow-y-auto flex-1">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-[hsl(var(--primary)/0.08)] rounded-xl">
                  <div className="text-[hsl(var(--primary))]">
                    {selectedHighlight.icon}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[hsl(var(--foreground))] mb-1">
                    {selectedHighlight.title}
                  </h3>
                  <p className="text-sm text-[hsl(var(--primary))] font-medium" style={{}}>通过团队协作获得三等奖{selectedHighlight.subtitle}通过团队协作获得三等奖</p>
                </div>
              </div>

              <p className="text-[hsl(var(--foreground-muted))] leading-relaxed mb-6">
                {selectedHighlight.description}
              </p>

              {/* 感受与收获区域 */}
              <div className="bg-[hsl(var(--background-warm))] rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-4 h-4 text-[hsl(var(--primary))]" />
                  <h4 className="text-sm font-bold text-[hsl(var(--foreground))]">
                    感受与收获
                  </h4>
                </div>
                {selectedHighlight.feeling ? <p className="text-sm text-[hsl(var(--foreground-muted))] leading-relaxed">
                    {selectedHighlight.feeling}
                  </p> : <p className="text-sm text-[hsl(var(--foreground-subtle))] italic" style={{}}>我想借用音乐剧《粉丝来信》中的一句词：“如你所写的，你写的一切，最终都会实现”。我不想定义我应该在什么时间做到什么事情，因为当我在这些年走过雪山与草原，看过黄河与长江后，我更加清楚地认识到，人生没有定义也没有界限，我唯一可以做的，就是像《道林格雷的画像》里的西比尔一般，“我乘晚风向天空飞远，我不怕危险，不知疲倦”。</p>}
              </div>
            </div>
          </div>
        </div>}
    </section>;
}