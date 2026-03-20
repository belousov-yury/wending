import { Link } from "react-router-dom";
import ParallaxScene from "./ParallaxScene";

type InvitationTemplateProps = {
  coupleTitle: string;
  heroTagline: string;
  heroText: string;
  dateText: string;
  locationText: string;
  dressCodeText: string;
};

export default function InvitationTemplate(props: InvitationTemplateProps) {
  const { coupleTitle, heroTagline, heroText, dateText, locationText, dressCodeText } =
    props;

  return (
    <header className="hero">
      <div className="heroInner">
        <ParallaxScene>
          <div className="parallaxLayer parallaxLayer--sun" data-parallax-speed="0.03">
            <svg viewBox="0 0 200 200" className="artSvg artSvg--sun" role="img" aria-hidden="true">
              <defs>
                <radialGradient id="sunG" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#FFE7A3" />
                  <stop offset="55%" stopColor="#FFC86C" />
                  <stop offset="100%" stopColor="#FF9F3D" />
                </radialGradient>
              </defs>
              <circle cx="100" cy="100" r="42" fill="url(#sunG)" />
              {Array.from({ length: 12 }).map((_, i) => {
                const angle = (i / 12) * Math.PI * 2;
                const x1 = 100 + Math.cos(angle) * 62;
                const y1 = 100 + Math.sin(angle) * 62;
                const x2 = 100 + Math.cos(angle) * 82;
                const y2 = 100 + Math.sin(angle) * 82;
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FFB14C" strokeWidth="6" strokeLinecap="round" />;
              })}
            </svg>
          </div>

          <div className="parallaxLayer parallaxLayer--leaves1" data-parallax-speed="0.015">
            <svg viewBox="0 0 240 160" className="artSvg" aria-hidden="true">
              <path
                d="M20 140 C 70 90, 80 35, 125 20 C 80 80, 100 120, 150 140 C 105 160, 70 155, 20 140 Z"
                fill="#6ED28A"
                opacity="0.9"
              />
              <path
                d="M70 135 C 105 95, 110 55, 150 35 C 130 85, 145 115, 190 135 C 150 150, 110 148, 70 135 Z"
                fill="#4BBE7A"
                opacity="0.75"
              />
              <path d="M95 120 C 125 90, 128 60, 160 45" stroke="#2E7D53" strokeWidth="5" strokeLinecap="round" opacity="0.55" />
            </svg>
          </div>

          <div className="parallaxLayer parallaxLayer--flowers1" data-parallax-speed="0.02">
            <svg viewBox="0 0 280 220" className="artSvg" aria-hidden="true">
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
              <path d="M40 190 C 95 155, 140 160, 250 200" fill="none" stroke="#6ED28A" strokeWidth="6" strokeLinecap="round" opacity="0.35" />
            </svg>
          </div>
        </ParallaxScene>

        <div className="heroGrid">
          <div className="heroText">
            <div className="heroTag">{heroTagline}</div>
            <h1 className="heroTitle">{coupleTitle}</h1>
            <p className="heroLead">{heroText}</p>

            <div className="heroMeta" role="list" aria-label="Детали события">
              <div className="metaRow" role="listitem">
                <div className="metaLabel">Дата</div>
                <div className="metaValue">{dateText}</div>
              </div>
              <div className="metaRow" role="listitem">
                <div className="metaLabel">Место</div>
                <div className="metaValue">{locationText}</div>
              </div>
              <div className="metaRow" role="listitem">
                <div className="metaLabel">Стиль</div>
                <div className="metaValue">{dressCodeText}</div>
              </div>
            </div>

            <Link className="button button--primary" to="/rsvp">
              Заполнить анкету
            </Link>
          </div>

          <div className="heroArtWrap" aria-hidden="true">
            <svg viewBox="0 0 520 560" className="artFrame" preserveAspectRatio="xMidYMid meet">
              <defs>
                <linearGradient id="frameG" x1="0%" x2="100%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#fff" stopOpacity="0.75" />
                  <stop offset="55%" stopColor="#ffffff" stopOpacity="0.52" />
                  <stop offset="100%" stopColor="#B28A6B" stopOpacity="0.18" />
                </linearGradient>
                <linearGradient id="leafG" x1="0%" x2="0%" y1="0%" y2="100%">
                  <stop offset="0%" stopColor="#6ED28A" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#4BBE7A" stopOpacity="0.35" />
                </linearGradient>
              </defs>

              <rect x="46" y="42" width="428" height="476" rx="34" fill="url(#frameG)" stroke="rgba(35,31,32,0.14)" strokeWidth="2" />
              <path d="M80 150 C 150 90, 215 90, 270 120 C 215 145, 170 190, 120 230 C 95 250, 60 230, 80 150 Z" fill="url(#leafG)" />
              <path d="M435 210 C 420 165, 370 140, 325 150 C 365 190, 370 235, 385 260 C 410 300, 455 270, 435 210 Z" fill="url(#leafG)" opacity="0.9" />

              <g opacity="0.95">
                <circle cx="175" cy="290" r="50" fill="#FFB3D9" />
                <circle cx="205" cy="260" r="30" fill="#FF7FB6" opacity="0.95" />
                <circle cx="150" cy="260" r="30" fill="#FF7FB6" opacity="0.85" />
                <circle cx="175" cy="290" r="14" fill="#FFE58F" />
              </g>

              <g opacity="0.9">
                <circle cx="360" cy="310" r="36" fill="#B9E7FF" />
                <circle cx="382" cy="292" r="22" fill="#77C6FF" />
                <circle cx="338" cy="292" r="22" fill="#77C6FF" />
                <circle cx="360" cy="310" r="10" fill="#FFE58F" />
              </g>

              <text x="260" y="405" textAnchor="middle" fontSize="20" fontWeight="800" fill="rgba(35,31,32,0.7)">
                {dateText}
              </text>
              <text x="260" y="440" textAnchor="middle" fontSize="15" fontWeight="700" fill="rgba(35,31,32,0.55)">
                {locationText}
              </text>
              <text x="260" y="480" textAnchor="middle" fontSize="13" fontWeight="700" fill="rgba(178,138,107,0.9)">
                {dressCodeText}
              </text>
            </svg>
          </div>
        </div>

        <div className="heroStrip">
          <div className="stripItem">
            <span className="stripLabel">Совет</span>
            <span className="stripValue">Ответьте до даты X</span>
          </div>
          <div className="stripItem">
            <span className="stripLabel">Если не сможете</span>
            <span className="stripValue">Мы будем рады поздравлениям</span>
          </div>
        </div>
      </div>
    </header>
  );
}

