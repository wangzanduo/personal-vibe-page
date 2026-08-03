/**
 * 手绘装饰元素组件
 * 为页面背景增添绿色调的手绘装饰，打破寡淡感
 */

export function HandDrawnDecorations() {
  return (
    <>
      {/* 左上角装饰 - 藤蔓枝叶 */}
      <svg
        className="fixed top-0 left-0 w-64 h-64 pointer-events-none opacity-40 z-0"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M-10 80 Q30 60 50 90 T90 100 T130 85"
          stroke="hsl(155 40% 35%)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M20 40 Q40 30 55 50"
          stroke="hsl(155 45% 40%)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="60" cy="45" rx="8" ry="12" fill="hsl(155 35% 45% / 0.6)" transform="rotate(-20 60 45)" />
        <ellipse cx="45" cy="35" rx="6" ry="10" fill="hsl(155 40% 40% / 0.5)" transform="rotate(10 45 35)" />
        <ellipse cx="75" cy="55" rx="7" ry="11" fill="hsl(155 30% 50% / 0.5)" transform="rotate(-30 75 55)" />
        <path
          d="M90 85 Q110 75 120 95"
          stroke="hsl(155 45% 40%)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="115" cy="88" rx="6" ry="9" fill="hsl(155 40% 42% / 0.5)" transform="rotate(15 115 88)" />
        <path
          d="M130 80 Q150 70 160 90"
          stroke="hsl(155 40% 38%)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="155" cy="82" rx="5" ry="8" fill="hsl(155 35% 45% / 0.5)" transform="rotate(-10 155 82)" />
      </svg>

      {/* 右上角装饰 - 散落叶片 */}
      <svg
        className="fixed top-10 right-0 w-48 h-48 pointer-events-none opacity-35 z-0"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="160" cy="40" rx="10" ry="15" fill="hsl(155 40% 38% / 0.4)" transform="rotate(25 160 40)" />
        <ellipse cx="140" cy="70" rx="8" ry="12" fill="hsl(155 35% 42% / 0.35)" transform="rotate(-15 140 70)" />
        <ellipse cx="175" cy="85" rx="9" ry="14" fill="hsl(155 45% 35% / 0.4)" transform="rotate(40 175 85)" />
        <ellipse cx="150" cy="110" rx="7" ry="10" fill="hsl(155 30% 45% / 0.3)" transform="rotate(-25 150 110)" />
        <path
          d="M120 120 Q140 110 155 125"
          stroke="hsl(155 40% 35% / 0.5)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="145" cy="118" rx="5" ry="8" fill="hsl(155 40% 40% / 0.35)" transform="rotate(20 145 118)" />
        <circle cx="130" cy="150" r="4" fill="hsl(155 50% 45% / 0.3)" />
        <circle cx="165" cy="140" r="3" fill="hsl(155 45% 40% / 0.25)" />
      </svg>

      {/* 左中部装饰 - 细长枝叶 */}
      <svg
        className="fixed top-1/3 -left-4 w-32 h-96 pointer-events-none opacity-30 z-0"
        viewBox="0 0 100 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20 0 Q25 50 15 100 T20 200 T10 300"
          stroke="hsl(155 35% 40% / 0.6)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M20 50 Q40 55 45 70"
          stroke="hsl(155 40% 38% / 0.5)"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="42" cy="62" rx="5" ry="8" fill="hsl(155 40% 42% / 0.35)" transform="rotate(30 42 62)" />
        <path
          d="M15 120 Q35 125 40 140"
          stroke="hsl(155 35% 42% / 0.5)"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="38" cy="132" rx="4" ry="7" fill="hsl(155 35% 45% / 0.35)" transform="rotate(-20 38 132)" />
        <path
          d="M18 180 Q38 185 42 200"
          stroke="hsl(155 40% 40% / 0.5)"
          strokeWidth="1"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="40" cy="192" rx="4" ry="6" fill="hsl(155 40% 43% / 0.35)" transform="rotate(25 40 192)" />
      </svg>

      {/* 右中部装饰 - 几何叶片组合 */}
      <svg
        className="fixed top-1/2 right-0 w-40 h-80 pointer-events-none opacity-30 z-0"
        viewBox="0 0 120 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="80" cy="30" rx="8" ry="12" fill="hsl(155 40% 38% / 0.35)" transform="rotate(45 80 30)" />
        <ellipse cx="95" cy="60" rx="6" ry="10" fill="hsl(155 35% 42% / 0.3)" transform="rotate(-20 95 60)" />
        <path
          d="M70 80 Q85 75 95 90"
          stroke="hsl(155 40% 35% / 0.5)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="88" cy="82" rx="5" ry="8" fill="hsl(155 40% 40% / 0.35)" transform="rotate(15 88 82)" />
        <ellipse cx="70" cy="130" rx="7" ry="11" fill="hsl(155 35% 45% / 0.3)" transform="rotate(-35 70 130)" />
        <ellipse cx="90" cy="160" rx="6" ry="9" fill="hsl(155 45% 38% / 0.35)" transform="rotate(30 90 160)" />
        <path
          d="M75 200 Q90 195 100 210"
          stroke="hsl(155 35% 40% / 0.5)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="92" cy="202" rx="5" ry="7" fill="hsl(155 40% 42% / 0.35)" transform="rotate(-10 92 202)" />
        <ellipse cx="85" cy="250" rx="8" ry="12" fill="hsl(155 40% 38% / 0.3)" transform="rotate(40 85 250)" />
      </svg>

      {/* 左下角装饰 - 小叶片群 */}
      <svg
        className="fixed bottom-20 left-0 w-40 h-40 pointer-events-none opacity-35 z-0"
        viewBox="0 0 150 150"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <ellipse cx="30" cy="30" rx="8" ry="12" fill="hsl(155 40% 40% / 0.4)" transform="rotate(-30 30 30)" />
        <ellipse cx="50" cy="50" rx="6" ry="10" fill="hsl(155 35% 45% / 0.35)" transform="rotate(20 50 50)" />
        <ellipse cx="25" cy="70" rx="7" ry="11" fill="hsl(155 45% 38% / 0.4)" transform="rotate(-15 25 70)" />
        <ellipse cx="55" cy="85" rx="5" ry="8" fill="hsl(155 40% 42% / 0.35)" transform="rotate(35 55 85)" />
        <path
          d="M10 100 Q25 95 35 110"
          stroke="hsl(155 40% 35% / 0.5)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="30" cy="102" rx="4" ry="7" fill="hsl(155 35% 48% / 0.35)" transform="rotate(10 30 102)" />
      </svg>

      {/* 右下角装饰 - 藤蔓弧线 */}
      <svg
        className="fixed bottom-0 right-0 w-56 h-56 pointer-events-none opacity-40 z-0"
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M220 150 Q180 140 160 160 T120 170 T80 155"
          stroke="hsl(155 40% 35% / 0.6)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="155" cy="150" rx="8" ry="12" fill="hsl(155 40% 38% / 0.4)" transform="rotate(-25 155 150)" />
        <ellipse cx="125" cy="165" rx="6" ry="10" fill="hsl(155 35% 42% / 0.35)" transform="rotate(15 125 165)" />
        <path
          d="M190 120 Q170 110 160 125"
          stroke="hsl(155 45% 38% / 0.5)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="168" cy="118" rx="5" ry="8" fill="hsl(155 40% 40% / 0.4)" transform="rotate(-10 168 118)" />
        <ellipse cx="140" cy="130" rx="7" ry="11" fill="hsl(155 35% 45% / 0.35)" transform="rotate(30 140 130)" />
        <path
          d="M200 180 Q180 175 170 190"
          stroke="hsl(155 40% 35% / 0.5)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <ellipse cx="178" cy="182" rx="4" ry="7" fill="hsl(155 40% 42% / 0.4)" transform="rotate(20 178 182)" />
      </svg>

      {/* 底部中央装饰 - 小花点缀 */}
      <svg
        className="fixed bottom-10 left-1/2 -translate-x-1/2 w-32 h-20 pointer-events-none opacity-30 z-0"
        viewBox="0 0 150 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="75" cy="40" r="5" fill="hsl(155 50% 45% / 0.4)" />
        <circle cx="65" cy="35" r="4" fill="hsl(155 45% 48% / 0.3)" />
        <circle cx="85" cy="35" r="4" fill="hsl(155 45% 48% / 0.3)" />
        <circle cx="65" cy="48" r="4" fill="hsl(155 40% 50% / 0.3)" />
        <circle cx="85" cy="48" r="4" fill="hsl(155 40% 50% / 0.3)" />
        <path
          d="M75 55 Q70 70 60 80"
          stroke="hsl(155 40% 40% / 0.4)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M75 55 Q80 70 90 75"
          stroke="hsl(155 40% 40% / 0.4)"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
        />
      </svg>
    </>
  );
}
