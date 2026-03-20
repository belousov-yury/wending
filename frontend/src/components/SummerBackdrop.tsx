import ParallaxScene from "./ParallaxScene";

export default function SummerBackdrop() {
  return (
    <ParallaxScene>
      <div className="parallaxLayer backdropLayer--sun" data-parallax-speed="0.03">
        <svg viewBox="0 0 200 200" className="backdropSvg" role="img" aria-hidden="true">
          <defs>
            <radialGradient id="sunG2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFE7A3" />
              <stop offset="55%" stopColor="#FFC86C" />
              <stop offset="100%" stopColor="#FF9F3D" />
            </radialGradient>
          </defs>
          <circle cx="100" cy="100" r="42" fill="url(#sunG2)" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2;
            const x1 = 100 + Math.cos(angle) * 62;
            const y1 = 100 + Math.sin(angle) * 62;
            const x2 = 100 + Math.cos(angle) * 82;
            const y2 = 100 + Math.sin(angle) * 82;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#FFB14C"
                strokeWidth="6"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
      </div>

      <div className="parallaxLayer backdropLayer--leaves" data-parallax-speed="0.015">
        <svg viewBox="0 0 240 160" className="backdropSvg" aria-hidden="true">
          <path
            d="M20 140 C 70 90, 80 35, 125 20 C 80 80, 100 120, 150 140 C 105 160, 70 155, 20 140 Z"
            fill="#6ED28A"
            opacity="0.85"
          />
          <path
            d="M70 135 C 105 95, 110 55, 150 35 C 130 85, 145 115, 190 135 C 150 150, 110 148, 70 135 Z"
            fill="#4BBE7A"
            opacity="0.7"
          />
          <path
            d="M95 120 C 125 90, 128 60, 160 45"
            stroke="#2E7D53"
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.55"
          />
        </svg>
      </div>

      <div className="parallaxLayer backdropLayer--flowers" data-parallax-speed="0.02">
        <svg viewBox="0 0 280 220" className="backdropSvg" aria-hidden="true">
          <g opacity="0.95">
            <circle cx="70" cy="150" r="26" fill="#FFB3D9" />
            <circle cx="90" cy="130" r="18" fill="#FF7FB6" />
            <circle cx="50" cy="130" r="18" fill="#FF7FB6" />
            <circle cx="70" cy="110" r="26" fill="#FFC7E6" />
            <circle cx="70" cy="150" r="10" fill="#FFE58F" />
          </g>
          <g opacity="0.9">
            <circle cx="210" cy="115" r="18" fill="#B9E7FF" />
            <circle cx="235" cy="95" r="12" fill="#77C6FF" />
            <circle cx="195" cy="95" r="12" fill="#77C6FF" />
            <circle cx="210" cy="85" r="18" fill="#D2F1FF" />
            <circle cx="210" cy="115" r="6" fill="#FFE58F" />
          </g>
        </svg>
      </div>
    </ParallaxScene>
  );
}

