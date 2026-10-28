interface BrandLogoProps {
  size?: number;
  showText?: boolean;
  className?: string;
}

export const BrandLogo = ({ size = 30, showText = true, className = '' }: BrandLogoProps) => {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', userSelect: 'none' }} className={className}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ flexShrink: 0 }}
      >
        <defs>
          <linearGradient id="kmLogoGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#27372E" />
            <stop offset="50%" stopColor="#4A6B56" />
            <stop offset="100%" stopColor="#D7FA75" />
          </linearGradient>
        </defs>
        {/* Path-line curve symbolizing progress & upward journey */}
        <path
          d="M6 34 C12 28, 16 26, 22 20 C28 14, 30 10, 34 6"
          stroke="url(#kmLogoGrad)"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Modern geometric lotus/spark petals */}
        <path
          d="M20 20 C20 14, 25 10, 31 10 C31 16, 26 20, 20 20 Z"
          fill="url(#kmLogoGrad)"
          opacity="0.85"
        />
        <path
          d="M20 20 C14 20, 10 15, 10 9 C16 9, 20 14, 20 20 Z"
          fill="url(#kmLogoGrad)"
          opacity="0.6"
        />
        {/* Guiding spark star */}
        <circle cx="34" cy="6" r="3" fill="#D7FA75" />
      </svg>
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span style={{ fontWeight: 800, fontSize: '1.22rem', letterSpacing: '-0.02em', color: 'var(--text-primary)' }}>
            CareerPath<span className="gradient-text">AI</span>
          </span>
          <span style={{ fontSize: '0.68rem', color: 'var(--text-secondary)', fontWeight: 600, letterSpacing: '0.02em' }}>
            Intelligent Career Platform
          </span>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
