// Линейные иконки интерфейса (вместо эмодзи в меню и кнопках). Цвет берут из currentColor.
const P = {
  home: <><path d="M4 10.5 12 4l8 6.5" /><path d="M6 9v10a1 1 0 0 0 1 1h3.5v-5.5h3V20H17a1 1 0 0 0 1-1V9" /></>,
  ops: <><path d="M8 6h12M8 12h12M8 18h12" /><circle cx="4" cy="6" r="1" /><circle cx="4" cy="12" r="1" /><circle cx="4" cy="18" r="1" /></>,
  report: <><path d="M12 3a9 9 0 1 0 9 9h-9z" /><path d="M15 3.5A9 9 0 0 1 20.5 9H15z" /></>,
  daily: <><rect x="3.5" y="5" width="17" height="15.5" rx="3" /><path d="M8 3v4M16 3v4M3.5 10h17" /><path d="M8 14h2M8 17h5" /></>,
  rates: <><path d="M4 8h13l-3.5-3.5" /><path d="M20 16H7l3.5 3.5" /></>,
  debts: <><path d="M9.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z" /><path d="M3 20c.6-3.4 3.2-5.5 6.5-5.5s5.9 2.1 6.5 5.5" /><path d="M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14.8c1.6.8 2.7 2.6 3 5.2" /></>,
  profile: <><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1-3.8 4-6 7.5-6s6.5 2.2 7.5 6" /></>,
  admin: <><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6z" /><path d="m9 12 2 2 4-4" /></>,
  install: <><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" /><path d="M5 19.5h14" /></>,
  bell: <><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15z" /><path d="M10 20.5a2.2 2.2 0 0 0 4 0" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  eyeOff: <><path d="M10.6 5.6A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17 17 0 0 1-2.6 3.4M6.6 6.6C4 8.3 2.5 12 2.5 12S6 18.5 12 18.5c1.9 0 3.6-.6 5-1.5" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2M3.5 3.5l17 17" /></>,
  logout: <><path d="M14 4h3.5A1.5 1.5 0 0 1 19 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14" /><path d="M10 16.5 5.5 12 10 7.5M5.5 12H15" /></>,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  down: <path d="M12 5v14M6 13l6 6 6-6" />,
  left: <path d="m14.5 6-6 6 6 6" />,
  right: <path d="m9.5 6 6 6-6 6" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  undo: <><path d="M9 7.5 4.5 12 9 16.5" /><path d="M4.5 12H15a4.5 4.5 0 0 1 0 9h-2" /></>,
  swap: <><path d="M7 4 3.5 7.5 7 11M3.5 7.5H18" /><path d="m17 13 3.5 3.5L17 20M20.5 16.5H6" /></>,
  refresh: <><path d="M20 11a8 8 0 0 0-14.6-4.4L4 8.5" /><path d="M4 4v4.5h4.5" /><path d="M4 13a8 8 0 0 0 14.6 4.4L20 15.5" /><path d="M20 20v-4.5h-4.5" /></>,
  star: <path d="m12 3.8 2.5 5.1 5.6.8-4 4 .9 5.6-5-2.6-5 2.6.9-5.6-4-4 5.6-.8z" />,
  copy: <><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" /><path d="M15.5 8.5V6a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 6v8A1.5 1.5 0 0 0 6 15.5h2.5" /></>,
  inbox: <><path d="M3.5 13.5 6 5.5h12l2.5 8V18a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 18z" /><path d="M3.5 13.5H9a3 3 0 0 0 6 0h5.5" /></>,
  lock: <><rect x="5" y="10.5" width="14" height="10" rx="3" /><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" /></>,
  megaphone: <><path d="M4 10v4l12 5V5z" /><path d="M16 9a3 3 0 0 1 0 6M7 15l1.2 4.5" /></>,
  sms: <><path d="M4 5.5h16v11H9l-5 4z" /><path d="M8.5 10.5h7" /></>,
  inArrow: <><path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" /><rect x="4" y="17.5" width="16" height="3" rx="1.5" /></>,
  outArrow: <><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5" /><rect x="4" y="17.5" width="16" height="3" rx="1.5" /></>,
}

export default function Icon({ name, size = 20, stroke = 1.8, className = '', fill }) {
  return (
    <svg className={'icon ' + className} width={size} height={size} viewBox="0 0 24 24" fill={fill || 'none'} stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {P[name]}
    </svg>
  )
}

// Знак приложения: монета с узором-звездой (гирих)
export function Mark({ size = 36 }) {
  return (
    <svg className="mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="var(--acc)" />
      <g fill="none" stroke="var(--acc-ink)" strokeWidth="2" strokeLinejoin="round">
        <rect x="12.5" y="12.5" width="15" height="15" rx="1.5" />
        <rect x="12.5" y="12.5" width="15" height="15" rx="1.5" transform="rotate(45 20 20)" />
      </g>
      <circle cx="20" cy="20" r="3" fill="var(--acc-ink)" />
    </svg>
  )
}
