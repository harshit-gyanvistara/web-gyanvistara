// The Gyanvistara mark, redrawn as vector from public/logo.png.
// The dark parts follow the text colour, so it reads on light and dark.
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="-15 0 900 900" aria-hidden fill="currentColor">
      <path d="M5 119 437 1 868 119 437 237Z" />
      <path d="M29 125h7v52h-7z M12 228q20-20 40 0l12 68H2z" />
      <circle cx="32" cy="194" r="22" />
      <path fill="#10a37f" d="M155 245C235 175 330 133 437 133S640 178 715 245L622 393C570 328 505 297 437 297S300 330 250 392Z M84 357 415 899C210 882 50 715 50 515c0-55 12-110 34-158Z" />
      <path d="M275 432h546c4 28 6 50 6 78 0 205-162 375-370 388l186-304H497l-61 100Z" />
    </svg>
  );
}
