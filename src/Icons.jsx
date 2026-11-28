import { useId } from "react";

const p = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const paths = {
  sofa: <><path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" /><path d="M2 14a2 2 0 0 1 4 0v1h12v-1a2 2 0 0 1 4 0v4H2z" /><path d="M5 18v2M19 18v2" /></>,
  truck: <><path d="M2 6h12v10H2zM14 10h4l4 3v3h-8" /><circle cx="7" cy="17.5" r="2" /><circle cx="18" cy="17.5" r="2" /></>,
  box: <><path d="M21 8l-9-5-9 5 9 5z" /><path d="M3 8v8l9 5 9-5V8M12 13v8" /></>,
  store: <><path d="M3 9l1.5-5h15L21 9M3 9v11h18V9M3 9h18" /><path d="M9 20v-6h6v6" /></>,
  fridge: <><rect x="6" y="2" width="12" height="20" rx="2" /><path d="M6 10h12M9 6v1.5M9 13v3" /></>,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  check: <path d="M5 12l5 5 9-10" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  pin: <><path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  cash: <><rect x="2" y="6" width="20" height="12" rx="2" /><circle cx="12" cy="12" r="2.8" /><path d="M6 9.5v.01M18 14.5v.01" /></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
  barcode: <path d="M4 5v14M7 5v14M11 5v14M14 5v14M18 5v14M20.5 5v14" />,
  pix: <><path d="M12 2.5l9.5 9.5-9.5 9.5L2.5 12z" /><path d="M8.5 12l3.5-3.5 3.5 3.5-3.5 3.5z" /></>,
  bulb: <><path d="M9 18h6M10 21h4" /><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.2h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" /></>,
  star: <path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.2 6.5 20.2l1-6.2L3 9.6l6.2-.9z" fill="currentColor" stroke="none" />,
};

export function Icon({ name, size = 28 }) {
  return <svg {...p} width={size} height={size}>{paths[name]}</svg>;
}

// Ícone oficial do WhatsApp (Font Awesome Free 6.5.2, licença CC BY 4.0 - fontawesome.com/license/free)
export function WhatsappIcon({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 448 512" fill="currentColor" aria-hidden="true">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}

// Marca: R dentro da carroceria de um caminhão
export function LogoMark({ size = 38 }) {
  const id = "g" + useId().replace(/:/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff9a4d" />
          <stop offset="1" stopColor="#ff6a00" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0b1b33" />
      <g transform="translate(2 0)">
        <rect x="7" y="13" width="31" height="29" rx="4" fill={`url(#${id})`} />
        <path d="M38 23h9.5a2 2 0 0 1 1.6.8L54 31v9a2 2 0 0 1-2 2H38z" fill="#ffb067" />
        <path d="M42 26.5h4.4l3.4 4.5H42z" fill="#0b1b33" />
        <path d="M16.5 36V19.5h6.6a4.6 4.6 0 0 1 0 9.2h-6.6M22.6 28.7l6.4 7.3" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="18" cy="43.5" r="5.6" fill="#fff" stroke="#0b1b33" strokeWidth="2.4" />
        <circle cx="18" cy="43.5" r="1.8" fill="#0b1b33" />
        <circle cx="45" cy="43.5" r="5.6" fill="#fff" stroke="#0b1b33" strokeWidth="2.4" />
        <circle cx="45" cy="43.5" r="1.8" fill="#0b1b33" />
      </g>
    </svg>
  );
}
