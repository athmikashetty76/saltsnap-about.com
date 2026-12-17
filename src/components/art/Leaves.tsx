type Props = { className?: string };

/** Loose botanical sprig (monstera + palm-style leaves) in ink green. */
export function Leaves({ className }: Props) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
      <g fill="#5b7a4a" stroke="#3e5a32" strokeWidth="1.2" strokeLinejoin="round">
        <path d="M110 210C108 160 96 120 70 84" fill="none" strokeWidth="2.4" />
        <path d="M70 84C40 60 30 30 46 12c22 12 40 40 36 74-4 2-8 0-12-2z" fill="#6f9258" />
        <path d="M58 32l14 46M50 52l18 22M66 22l8 40" fill="none" stroke="#8fb077" />
        <path d="M100 150c30-24 70-30 104-14-14 30-56 44-104 14z" />
        <path d="M110 150c28-6 54-8 84-14" fill="none" stroke="#86a76d" />
        <path d="M92 118C64 110 32 118 12 140c26 18 62 10 80-22z" fill="#4f6d40" />
        <path d="M88 120c-22 4-46 10-68 20" fill="none" stroke="#7c9c63" />
        <path d="M104 132c4-34 26-62 58-76 8 34-18 66-58 76z" fill="#6f9258" />
        <path d="M108 128c12-22 28-42 48-62" fill="none" stroke="#9cbc84" />
      </g>
    </svg>
  );
}
