/**
 * 联系我区域组件
 * 邮箱、微信二维码、简历下载
 */

import { Mail, MessageCircle, Download, Copy, Check } from 'lucide-react';
import React, { useState } from 'react';
export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = 'wangzanduo0301@163.com';
  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return <section id="contact" className="py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        {/* 标题 */}
        <div className="mb-12 scroll-animate">
          <p className="text-sm text-[hsl(var(--primary))] font-medium tracking-wide uppercase mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--foreground))] mb-4">
            联系我
          </h2>
          <p className="text-[hsl(var(--foreground-muted))] max-w-xl mx-auto">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. 期待与你的交流，无论是工作机会还是简单聊天。
          </p>
        </div>

        {/* 联系方式卡片 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {/* 邮箱 */}
          <div className="group scroll-animate">
            <div className="bg-[hsl(var(--background-card))] rounded-2xl p-6 border border-[hsl(var(--border))] hover:border-[hsl(var(--primary)/0.3)] hover:shadow-lg transition-all duration-300 h-full">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[hsl(var(--primary)/0.1)] flex items-center justify-center group-hover:bg-[hsl(var(--primary)/0.2)] transition-colors">
                <Mail className="w-7 h-7 text-[hsl(var(--primary))]" />
              </div>
              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-2">
                电子邮箱
              </h3>
              <p className="text-sm text-[hsl(var(--foreground-muted))] mb-4 break-all">
                {email}
              </p>
              <button onClick={handleCopyEmail} className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[hsl(var(--primary))] bg-[hsl(var(--primary)/0.1)] rounded-full hover:bg-[hsl(var(--primary)/0.2)] transition-colors">
                {copied ? <>
                    <Check size={16} />
                    已复制
                  </> : <>
                    <Copy size={16} />
                    复制邮箱
                  </>}
              </button>
            </div>
          </div>

          {/* 微信二维码 */}
          <div className="group scroll-animate" style={{
          transitionDelay: '100ms'
        }}>
            <div className="bg-[hsl(var(--background-card))] rounded-2xl p-6 border border-[hsl(var(--border))] hover:border-[hsl(var(--primary)/0.3)] hover:shadow-lg transition-all duration-300 h-full">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[hsl(var(--primary)/0.1)] flex items-center justify-center group-hover:bg-[hsl(var(--primary)/0.2)] transition-colors">
                <MessageCircle className="w-7 h-7 text-[hsl(var(--primary))]" />
              </div>
              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-2">
                微信
              </h3>
              <p className="text-sm text-[hsl(var(--foreground-muted))] mb-1">
                微信号: Vienna_lina
              </p>
              <p className="text-xs text-[hsl(var(--foreground-subtle))] mb-4">
                扫码添加微信
              </p>
              {/* 二维码图片 */}
              <div className="w-28 h-28 mx-auto rounded-xl overflow-hidden border border-[hsl(var(--border))]">
                <img 
                  src="https://cdn-tos-cn.bytedance.net/obj/aipa-tos/00d7c826-3478-49c0-b4e5-a42d227cc2f2/微信二维码.jpg" 
                  alt="微信二维码" 
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    target.parentElement!.innerHTML = '<span class="text-xs text-[hsl(var(--foreground-subtle))] flex items-center justify-center h-full">二维码</span>';
                  }}
                />
              </div>
            </div>
          </div>

          {/* 简历下载 */}
          <div className="group scroll-animate" style={{
          transitionDelay: '200ms'
        }}>
            <div className="bg-[hsl(var(--background-card))] rounded-2xl p-6 border border-[hsl(var(--border))] hover:border-[hsl(var(--primary)/0.3)] hover:shadow-lg transition-all duration-300 h-full">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[hsl(var(--primary)/0.1)] flex items-center justify-center group-hover:bg-[hsl(var(--primary)/0.2)] transition-colors">
                <Download className="w-7 h-7 text-[hsl(var(--primary))]" />
              </div>
              <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-2">
                简历下载
              </h3>
              <p className="text-sm text-[hsl(var(--foreground-muted))] mb-4">
                获取完整简历
              </p>
              <a href="https://cdn-tos-cn.bytedance.net/obj/aipa-tos/ee322324-7b88-4cab-9f79-adf89ff65ad2/王赞铎-上海财经大学.pdf" download="王赞铎-上海财经大学.pdf" className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-[hsl(var(--primary-foreground))] bg-[hsl(var(--primary))] rounded-full hover:bg-[hsl(var(--primary-light))] transition-colors">
                <Download size={16} />
                下载 PDF
              </a>
            </div>
          </div>
        </div>

        {/* 底部提示 */}
        <p className="mt-12 text-sm text-[hsl(var(--foreground-subtle))] scroll-animate" style={{
        transitionDelay: '300ms'
      }}>
          通常会在 24 小时内回复邮件，期待与你的交流 ✨
        </p>
      </div>
    </section>;
}