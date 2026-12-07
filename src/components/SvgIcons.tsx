import React from 'react';

export const LogoSvg: React.FC<{ variant?: 'white' | 'black' }> = ({ variant = 'white' }) => {
  const fill = variant === 'black' ? '#000000' : '#ffffff';
  return (
    <svg width="164" height="50" viewBox="0 0 164 50" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="AuraLab">
      <g clipPath="url(#fancyLogoClip)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M25.0039 50C38.811 50 50.0038 38.8071 50.0038 25C50.0038 11.1929 38.811 0 25.0039 0C11.1968 0 0.00390625 11.1929 0.00390625 25C0.00390625 38.8071 11.1968 50 25.0039 50ZM16.4336 17.5001C16.4336 12.7663 20.2711 8.92871 25.005 8.92871C29.7389 8.92871 33.5764 12.7663 33.5764 17.5001V30.4705C33.5764 32.4121 32.0024 33.9861 30.0608 33.9861H19.9492C18.0076 33.9861 16.4336 32.4121 16.4336 30.4705V17.5001ZM22.6326 38.6926L22.6326 34.8123C24.3927 34.8214 26.0283 35.3542 27.3901 36.2621V38.6926C27.3901 40.0064 26.3251 41.0714 25.0113 41.0714C23.6976 41.0714 22.6326 40.0064 22.6326 38.6926Z"
          fill={fill}
        />
      </g>
      <path d="M64.92 35.9691V28.1158H72.5901V23.1043H64.92V19.0096H74.0874V14.0287H59.1445V35.9691H64.92Z" fill={fill} />
      <path d="M89.6498 35.9691H95.8836L87.8469 14.0287H81.5214L73.3929 35.9691H79.2295L80.6046 31.9049H88.3052L89.6498 35.9691ZM82.1325 27.3518L84.516 20.3847L86.8079 27.3518H82.1325Z" fill={fill} />
      <path d="M112.234 35.9691H117.795V14.0287H112.509V26.7101L104.411 14.0287H98.2075V35.9691H103.494V22.2793L112.234 35.9691Z" fill={fill} />
      <path d="M143.319 26.5879H137.207C136.718 29.3686 134.671 31.2632 132.012 31.2632C128.773 31.2632 126.726 28.7269 126.726 24.9683C126.726 21.2403 128.773 18.7346 132.012 18.7346C134.701 18.7346 136.749 20.6291 137.207 23.3793H143.319C142.616 17.5734 137.971 13.5703 131.951 13.5703C125.717 13.5703 120.797 18.5512 120.797 24.9683C120.797 31.416 125.717 36.4275 131.951 36.4275C137.971 36.4275 142.585 32.455 143.319 26.5879Z" fill={fill} />
      <path d="M155.829 27.7185L163.56 14.0287H157.754L153.14 22.432L148.617 14.0287H142.384L150.054 27.7185V35.9691H155.829V27.7185Z" fill={fill} />
      <defs>
        <clipPath id="fancyLogoClip">
          <rect width="49.9999" height="50" rx="25" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
};

export const StarSvg: React.FC<{ color?: string; className?: string }> = ({ color = '#FBFF3E', className }) => (
  <svg className={className} width="114" height="121" viewBox="0 0 114 121" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M46.5626 120.406L47.676 77.0195L9.8219 98.4383L0.636719 79.2163L39.8825 60.269L0.636719 41.3216L9.8219 22.3742L47.676 43.5184L46.5626 0.40625H67.4381L66.603 43.5184L104.457 22.3742L113.364 41.3216L74.1182 60.269L113.364 79.2163L104.457 98.4383L66.603 77.0195L67.4381 120.406H46.5626Z"
      fill={color}
    />
  </svg>
);

export const ArrowRightSvg: React.FC<{ size?: number }> = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M5.83301 14H22.1663M22.1663 14L15.1663 7M22.1663 14L15.1663 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowDownSvg: React.FC<{ size?: number }> = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M14 5.83301V22.1663M14 22.1663L21 15.1663M14 22.1663L7 15.1663" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const TelegramSvg: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M25.67 5.36L3.96 13.73C2.48 14.32 2.49 15.15 3.69 15.52L9.26 17.26L22.16 9.12C22.77 8.75 23.33 8.95 22.87 9.36L12.42 18.79H12.41L12.42 18.8L12.03 24.54C12.6 24.54 12.85 24.28 13.17 23.97L15.9 21.31L21.58 25.51C22.63 26.09 23.38 25.79 23.64 24.54L27.37 6.97C27.75 5.44 26.78 4.75 25.67 5.36Z"
      fill="currentColor"
    />
  </svg>
);

export const WhatsAppSvg: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M25.05 4.92C22.37 2.24 18.81 0.76 15.02 0.75C7.18 0.75 0.8 7.12 0.8 14.95C0.8 17.45 1.45 19.9 2.7 22.06L0.68 29.43L8.23 27.45C10.31 28.59 12.64 29.19 15.01 29.19H15.02C22.85 29.19 29.24 22.81 29.24 14.98C29.24 11.19 27.74 7.62 25.05 4.92ZM15.02 26.78H15.01C12.89 26.78 10.81 26.21 9 25.13L8.57 24.88L4.09 26.05L5.29 21.69L5.01 21.24C3.82 19.35 3.2 17.18 3.2 14.95C3.2 8.44 8.5 3.15 15.02 3.15C18.18 3.15 21.15 4.38 23.38 6.62C25.62 8.85 26.84 11.82 26.84 14.98C26.84 21.49 21.54 26.78 15.02 26.78ZM21.5 17.95C21.15 17.77 19.4 16.91 19.08 16.79C18.75 16.67 18.52 16.61 18.28 16.97C18.04 17.32 17.36 18.12 17.15 18.36C16.95 18.59 16.74 18.62 16.38 18.44C16.03 18.27 14.88 17.89 13.52 16.68C12.46 15.73 11.75 14.57 11.54 14.21C11.33 13.86 11.52 13.67 11.7 13.49C11.86 13.33 12.05 13.07 12.23 12.87C12.41 12.66 12.47 12.51 12.59 12.27C12.71 12.04 12.65 11.83 12.56 11.65C12.47 11.48 11.76 9.73 11.46 9.02C11.17 8.33 10.88 8.43 10.66 8.42L9.98 8.4C9.74 8.4 9.36 8.49 9.03 8.85C8.7 9.2 7.78 10.06 7.78 11.81C7.78 13.55 9.05 15.24 9.23 15.48C9.41 15.71 11.74 19.31 15.32 20.86C16.17 21.22 16.84 21.44 17.35 21.61C18.2 21.88 18.98 21.84 19.6 21.75C20.28 21.65 21.7 20.89 22 20.06C22.29 19.23 22.29 18.52 22.2 18.37C22.11 18.22 21.86 18.13 21.5 17.95Z"
      fill="currentColor"
    />
  </svg>
);

export const EmailSvg: React.FC = () => (
  <svg width="24" height="24" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M5 7.5C3.61929 7.5 2.5 8.61929 2.5 10V20C2.5 21.3807 3.61929 22.5 5 22.5H25C26.3807 22.5 27.5 21.3807 27.5 20V10C27.5 8.61929 26.3807 7.5 25 7.5H5ZM5.5 9.5H24.5L15 15.6L5.5 9.5ZM4.5 11.3L14.46 17.7C14.79 17.91 15.21 17.91 15.54 17.7L25.5 11.3V20C25.5 20.28 25.28 20.5 25 20.5H5C4.72 20.5 4.5 20.28 4.5 20V11.3Z"
      fill="currentColor"
    />
  </svg>
);

export const Stars5Svg: React.FC = () => (
  <svg width="106" height="18" viewBox="0 0 106 18" fill="none" xmlns="http://www.w3.org/2000/svg">
    {[0, 22, 44, 66, 88].map((x) => (
      <path
        key={x}
        d={`M${x + 9} 0L${x + 11.4} 5.9L${x + 17.8} 6.4L${x + 12.9} 10.6L${x + 14.4} 16.9L${x + 9} 13.5L${x + 3.6} 16.9L${x + 5.1} 10.6L${x + 0.2} 6.4L${x + 6.6} 5.9L${x + 9} 0Z`}
        fill="#FBFF3E"
      />
    ))}
  </svg>
);

export const CompareCheckSvg: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="13" cy="13" r="13" fill="#000000" />
    <path d="M8 13.3L11.4 16.7L18.2 9.9" stroke="#FBFF3E" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CompareCrossSvg: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="13" cy="13" r="13" fill="rgba(255,255,255,0.08)" />
    <path d="M9.5 9.5L16.5 16.5M16.5 9.5L9.5 16.5" stroke="rgba(255,255,255,0.45)" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const PlaySvg: React.FC = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9 6.5L22 14L9 21.5V6.5Z" fill="currentColor" />
  </svg>
);

export const CheckCircleWhiteSvg: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="10" cy="10" r="9.5" stroke="currentColor" strokeOpacity="0.4" />
    <path d="M6.2 10.2L8.8 12.8L13.8 7.8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RevisionsIconSvg: React.FC = () => (
  <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M29.5 14C27.9 9.3 23.4 6 18 6C11.4 6 6 11.4 6 18M6 18L2.5 14.5M6 18L9.5 14.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6.5 22C8.1 26.7 12.6 30 18 30C24.6 30 30 24.6 30 18M30 18L33.5 21.5M30 18L26.5 21.5" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const AwardTrophySvg: React.FC<{ index: number }> = ({ index }) => {
  const palettes = [
    ['#FF31AB', '#B7A3E1'],
    ['#FBFF3E', '#FF9F43'],
    ['#32B6F8', '#AB88F4'],
    ['#02EAA9', '#3B7DF8'],
  ];
  const [c1, c2] = palettes[index % palettes.length];
  const gradId = `awardGrad-${index}`;
  return (
    <svg width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gradId} x1="20" y1="15" x2="140" y2="145" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={c1} />
          <stop offset="100%" stopColor={c2} />
        </linearGradient>
      </defs>
      <circle cx="80" cy="80" r="62" stroke={`url(#${gradId})`} strokeOpacity="0.3" strokeWidth="1.5" />
      <circle cx="80" cy="80" r="46" fill={`url(#${gradId})`} fillOpacity="0.14" stroke={`url(#${gradId})`} strokeWidth="2" />
      <path
        d="M80 42L87.8 62.2L109.2 63.8L92.6 77.7L98.1 98.7L80 86.9L61.9 98.7L67.4 77.7L50.8 63.8L72.2 62.2L80 42Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
};

export const PlatformBadgesSvg: React.FC = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
    {['Up', 'Fi', 'Fr', '99'].map((tag) => (
      <span
        key={tag}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 24,
          height: 24,
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.1)',
          fontSize: 10,
          fontWeight: 700,
          color: 'rgba(255,255,255,0.8)',
        }}
      >
        {tag}
      </span>
    ))}
  </div>
);
