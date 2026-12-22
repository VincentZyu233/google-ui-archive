import { EraId } from '../data/eras';

export function EnergyGMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="energy-g-grad" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="38%" stopColor="#9B72CB" />
          <stop offset="68%" stopColor="#F28B82" />
          <stop offset="100%" stopColor="#FDD663" />
        </linearGradient>
      </defs>
      <path
        d="M16 3C16.7 10.6 21.4 15.3 29 16C21.4 16.7 16.7 21.4 16 29C15.3 21.4 10.6 16.7 3 16C10.6 15.3 15.3 10.6 16 3Z"
        fill="url(#energy-g-grad)"
      />
    </svg>
  );
}

export function ClassicSearchWordmark({ dark = false }: { dark?: boolean }) {
  return (
    <span
      className="select-none text-2xl font-bold tracking-tight"
      style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
      aria-label="Search Classic Wordmark"
    >
      <span style={{ color: dark ? '#6EA8FE' : '#0039B6' }}>G</span>
      <span style={{ color: dark ? '#F28B82' : '#C41200' }}>o</span>
      <span style={{ color: dark ? '#FDD663' : '#F3B600' }}>o</span>
      <span style={{ color: dark ? '#6EA8FE' : '#0039B6' }}>g</span>
      <span style={{ color: dark ? '#81C995' : '#008A2E' }}>l</span>
      <span style={{ color: dark ? '#F28B82' : '#C41200' }}>e</span>
    </span>
  );
}

export function EraBadgeGlyph({ eraId, color }: { eraId: EraId; color: string }) {
  switch (eraId) {
    case 'classic':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="24" height="24" rx="2" fill="#FFFFFF" stroke="#999999" strokeWidth="1.5" />
          <line x1="6" y1="9" x2="22" y2="9" stroke="#1122CC" strokeWidth="2" />
          <line x1="6" y1="14" x2="18" y2="14" stroke="#008000" strokeWidth="1.5" />
          <line x1="6" y1="19" x2="20" y2="19" stroke="#666666" strokeWidth="1.5" />
        </svg>
      );
    case 'holo':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="22" height="22" fill="#181B1E" stroke="#33B5E5" strokeWidth="1.5" />
          <line x1="7" y1="14" x2="21" y2="14" stroke="#33B5E5" strokeWidth="2" />
          <line x1="7" y1="20" x2="21" y2="20" stroke="#5A636A" strokeWidth="1.2" />
        </svg>
      );
    case 'md1':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="18" rx="1.5" fill={color} />
          <circle cx="21" cy="20" r="5" fill="#FF4081" />
          <path d="M21 17.8V22.2M18.8 20H23.2" stroke="#FFFFFF" strokeWidth="1.5" />
        </svg>
      );
    case 'md2':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="3" y="4" width="22" height="20" rx="5" fill="#FFFFFF" stroke="#DADCE0" strokeWidth="1.5" />
          <rect x="6.5" y="8" width="15" height="4" rx="2" fill={color} opacity="0.2" />
          <circle cx="9" cy="18" r="2.2" fill="#EA4335" />
          <circle cx="14.5" cy="18" r="2.2" fill="#FBBC04" />
          <circle cx="20" cy="18" r="2.2" fill="#34A853" />
        </svg>
      );
    case 'md3':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <rect x="2" y="4" width="24" height="20" rx="10" fill={color} opacity="0.18" />
          <rect x="6" y="10" width="16" height="8" rx="4" fill={color} />
        </svg>
      );
    case 'expressive':
      return (
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path
            d="M14 2.5C17.8 2.5 19.6 5.2 22.1 7.6C24.5 10.1 26.2 11.9 25.4 15.6C24.6 19.3 22.5 22.9 18.8 24.4C15.1 25.9 10.8 25.4 7.7 23C4.5 20.6 2.5 17 2.8 13.1C3.1 9.2 6.2 6.3 9.4 4.2C11 3.1 12.2 2.5 14 2.5Z"
            fill={color}
          />
          <circle cx="14" cy="14" r="4" fill="#FFFFFF" />
        </svg>
      );
    case 'energy':
      return <EnergyGMark size={28} />;
  }
}
