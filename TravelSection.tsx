/**
 * 旅行足迹板块组件
 * 用手绘风格呈现过往旅行照片，拼合成一张美观的旅行足迹图
 * 支持照片点击放大查看
 */

import React, { useState } from 'react';
import { MapPin, X, Compass, Camera } from 'lucide-react';
interface TravelPhoto {
  id: number;
  location: string;
  province: string;
  image: string;
  size: 'small' | 'medium' | 'large';
  position: {
    top: string;
    left: string;
  };
  rotation: number;
}

// 旅行足迹数据 - 错落有致地分布在整个页面
const travelPhotos: TravelPhoto[] = [{
  id: 1,
  location: '香港',
  province: '中国',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/香港.jpg',
  size: 'medium',
  position: {
    top: '2%',
    left: '8%'
  },
  rotation: -5
}, {
  id: 4,
  location: '深圳',
  province: '广东',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/深圳.jpg',
  size: 'small',
  position: {
    top: '12%',
    left: '28%'
  },
  rotation: 4
}, {
  id: 2,
  location: '上海',
  province: '中国',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/上海.jpg',
  size: 'small',
  position: {
    top: '5%',
    left: '42%'
  },
  rotation: -3
}, {
  id: 3,
  location: '成都',
  province: '四川',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/成都.jpg',
  size: 'large',
  position: {
    top: '0%',
    left: '54%'
  },
  rotation: 2
}, {
  id: 7,
  location: '福州',
  province: '福建',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/福州.jpg',
  size: 'medium',
  position: {
    top: '8%',
    left: '75%'
  },
  rotation: -4
}, {
  id: 5,
  location: '洛阳',
  province: '河南',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/洛阳.jpg',
  size: 'medium',
  position: {
    top: '30%',
    left: '5%'
  },
  rotation: 3
}, {
  id: 6,
  location: '重庆',
  province: '中国',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/重庆.jpg',
  size: 'small',
  position: {
    top: '35%',
    left: '26%'
  },
  rotation: -2
}, {
  id: 8,
  location: '贵阳',
  province: '贵州',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/贵阳.jpg',
  size: 'small',
  position: {
    top: '28%',
    left: '40%'
  },
  rotation: 5
}, {
  id: 10,
  location: '长白山',
  province: '吉林',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/长白山.jpg',
  size: 'medium',
  position: {
    top: '32%',
    left: '56%'
  },
  rotation: -3
}, {
  id: 12,
  location: '厦门',
  province: '福建',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/__MACOSX/旅行足迹/._厦门.jpg',
  size: 'medium',
  position: {
    top: '25%',
    left: '72%'
  },
  rotation: 4
}, {
  id: 9,
  location: '哈尔滨',
  province: '黑龙江',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/哈尔滨.jpg',
  size: 'large',
  position: {
    top: '52%',
    left: '10%'
  },
  rotation: -2
}, {
  id: 11,
  location: '泉州',
  province: '福建',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/旅行足迹/泉州.jpg',
  size: 'small',
  position: {
    top: '58%',
    left: '35%'
  },
  rotation: 3
}, {
  id: 13,
  location: '九寨沟',
  province: '四川',
  image: 'https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ef7813f6-e785-48b2-b770-5ca0f5f334a5/__MACOSX/旅行足迹/._九寨沟.jpg',
  size: 'medium',
  position: {
    top: '55%',
    left: '52%'
  },
  rotation: -4
}];

// 手绘风格装饰线条
const HandDrawnLine = ({
  className
}: {
  className?: string;
}) => <svg className={className} viewBox="0 0 200 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M2 10C20 5 40 15 60 10C80 5 100 15 120 10C140 5 160 15 180 10C190 8 195 12 198 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-[hsl(var(--primary)/0.3)]" />
  </svg>;

// 手绘风格连接线
const ConnectionLines = () => <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{
  zIndex: 0
}}>
    <defs>
      <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
        <stop offset="100%" stopColor="hsl(var(--accent-green))" stopOpacity="0.2" />
      </linearGradient>
    </defs>
    <path d="M 50 40 Q 140 70 260 30 Q 380 10 500 50 Q 630 90 730 40" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="8 6" fill="none" strokeLinecap="round" />
    <path d="M 30 160 Q 110 140 190 180 Q 310 220 440 160 Q 570 100 710 140" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="6 8" fill="none" strokeLinecap="round" />
    <path d="M 70 300 Q 190 270 340 310 Q 490 350 640 290 Q 740 250 790 290" stroke="url(#lineGradient)" strokeWidth="2" strokeDasharray="10 5" fill="none" strokeLinecap="round" />
  </svg>;
const sizeClasses = {
  small: 'w-20 h-24 md:w-24 md:h-28 lg:w-28 lg:h-32',
  medium: 'w-24 h-28 md:w-28 md:h-32 lg:w-32 lg:h-36',
  large: 'w-28 h-32 md:w-32 md:h-36 lg:w-36 lg:h-40'
};
export function TravelSection() {
  const [selectedPhoto, setSelectedPhoto] = useState<TravelPhoto | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const handleImageError = (photoId: number) => {
    setImageErrors(prev => new Set(prev).add(photoId));
  };
  return <section id="travel" className="py-10 md:py-14 px-4 sm:px-6 lg:px-8 bg-[hsl(var(--background-warm))] relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-5 left-10 w-32 h-32 rounded-full bg-[hsl(var(--primary)/0.03)] blur-3xl" />
        <div className="absolute bottom-5 right-10 w-40 h-40 rounded-full bg-[hsl(var(--accent-green)/0.05)] blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* 标题区域 */}
        <div className="text-center mb-8 scroll-animate">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[hsl(var(--primary)/0.08)] rounded-full mb-3">
            <Compass className="w-3.5 h-3.5 text-[hsl(var(--primary))]" />
            <span className="text-xs font-medium text-[hsl(var(--primary))]">Travel Footprints</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-[hsl(var(--foreground))] mb-2" style={{}}>部分旅行足迹</h2>
          <HandDrawnLine className="w-32 mx-auto mb-2" />
          <p className="text-[hsl(var(--foreground-muted))] max-w-md mx-auto text-xs leading-relaxed" style={{}}>异日图将好景，归去凤池夸</p>
        </div>

        {/* 手绘风格照片墙 - 错落有致版 */}
        <div className="relative h-[480px] md:h-[520px] scroll-animate w-full">
          <ConnectionLines />
          {travelPhotos.map(photo => <div key={photo.id} className={`absolute ${sizeClasses[photo.size]} cursor-pointer group`} style={{
          top: photo.position.top,
          left: photo.position.left,
          transform: `rotate(${photo.rotation}deg) ${hoveredId === photo.id ? 'scale(1.08)' : 'scale(1)'}`,
          transition: 'all 0.3s ease-out',
          zIndex: hoveredId === photo.id ? 20 : 10
        }} onMouseEnter={() => setHoveredId(photo.id)} onMouseLeave={() => setHoveredId(null)} onClick={() => setSelectedPhoto(photo)}>
              {/* 手绘风格相框 */}
              <div className="w-full h-full bg-white p-1.5 shadow-md hover:shadow-xl transition-shadow duration-300" style={{
            borderRadius: '14px 5px 14px 5px / 5px 14px 5px 14px',
            boxShadow: hoveredId === photo.id ? '3px 3px 0 hsl(var(--primary) / 0.2), 0 8px 16px rgba(0,0,0,0.12)' : '2px 2px 0 hsl(var(--primary) / 0.1), 0 4px 10px rgba(0,0,0,0.08)'
          }}>
                {/* 照片区域 */}
                <div className="w-full h-full overflow-hidden bg-[hsl(var(--background-warm))]" style={{
              borderRadius: '10px 3px 10px 3px / 3px 10px 3px 10px'
            }}>
                  {!imageErrors.has(photo.id) ? <img src={photo.image} alt={photo.location} className="w-full h-full object-cover" onError={() => handleImageError(photo.id)} /> : <div className="w-full h-full flex flex-col items-center justify-center text-[hsl(var(--foreground-subtle))]">
                      <Camera className="w-4 h-4 mb-0.5 opacity-50" />
                      <span className="text-[9px] font-medium">{photo.location}</span>
                    </div>}
                </div>

                {/* 胶带装饰 */}
                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-5 h-2.5 bg-[hsl(var(--primary)/0.15)]" style={{
              clipPath: 'polygon(0 0, 100% 0, 95% 100%, 5% 100%)',
              transform: `translateX(-50%) rotate(${Math.random() * 4 - 2}deg)`
            }} />
              </div>

              {/* 地点标签 */}
              <div className={`
                  absolute -bottom-4 left-1/2 -translate-x-1/2
                  px-1.5 py-0.5 bg-white/90 backdrop-blur-sm
                  border border-[hsl(var(--primary)/0.2)]
                  whitespace-nowrap
                  transition-all duration-200 z-30
                  ${hoveredId === photo.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-1 pointer-events-none'}
                `} style={{
            borderRadius: '8px 2px 8px 2px / 2px 8px 2px 8px'
          }}>
                <div className="flex items-center gap-0.5">
                  <MapPin className="w-2 h-2 text-[hsl(var(--primary))]" />
                  <span className="text-[9px] font-medium text-[hsl(var(--foreground))]">{photo.location}</span>
                </div>
              </div>
            </div>)}
        </div>

        {/* 地点统计 */}
        <div className="mt-6 flex items-center justify-center text-xs text-[hsl(var(--foreground-muted))]">
          <span className="text-[hsl(var(--foreground-muted))]">未完待续...</span>
        </div>
      </div>

      {/* 照片详情弹窗 */}
      {selectedPhoto && <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={() => setSelectedPhoto(null)}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          
          <div className="relative max-w-xs w-full bg-white p-3 animate-scale-in" onClick={e => e.stopPropagation()} style={{
        borderRadius: '16px 5px 16px 5px / 5px 16px 5px 16px'
      }}>
            <button onClick={() => setSelectedPhoto(null)} className="absolute top-2 right-2 z-10 p-1 bg-white/90 rounded-full shadow-md hover:bg-[hsl(var(--background-warm))] transition-colors">
              <X size={14} className="text-[hsl(var(--foreground-muted))]" />
            </button>

            <div className="aspect-[4/3] bg-[hsl(var(--background-warm))] mb-2 overflow-hidden flex items-center justify-center" style={{
          borderRadius: '10px 3px 10px 3px / 3px 10px 3px 10px'
        }}>
              {!imageErrors.has(selectedPhoto.id) ? <img src={selectedPhoto.image} alt={selectedPhoto.location} className="w-full h-full object-cover" onError={() => handleImageError(selectedPhoto.id)} /> : <div className="flex flex-col items-center justify-center text-[hsl(var(--foreground-muted))]">
                  <Camera className="w-6 h-6 mb-0.5 opacity-40" />
                  <span className="text-xs font-medium">{selectedPhoto.location}</span>
                </div>}
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center gap-1.5 mb-0.5">
                <MapPin className="w-3 h-3 text-[hsl(var(--primary))]" />
                <h3 className="text-base font-bold text-[hsl(var(--foreground))]">
                  {selectedPhoto.location}
                </h3>
              </div>
              <p className="text-[10px] text-[hsl(var(--foreground-muted))]">
                {selectedPhoto.province}
              </p>
            </div>
          </div>
        </div>}
    </section>;
}