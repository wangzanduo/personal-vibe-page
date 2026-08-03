/**
 * 页脚组件
 * 版权信息和社交链接
 */

import { Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-[hsl(var(--border))]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* 版权信息 */}
          <p className="text-sm text-[hsl(var(--foreground-subtle))] text-center md:text-left">
            © {currentYear} Dorothy Wang 王赞铎. All rights reserved.
          </p>

          {/* 制作信息 */}
          <p className="text-sm text-[hsl(var(--foreground-subtle))] flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> for 2027 届秋招
          </p>
        </div>
      </div>
    </footer>
  );
}
