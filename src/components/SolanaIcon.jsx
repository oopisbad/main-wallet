export default function SolanaIcon({ className = "h-9 w-9" }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      role="img"
      aria-label="Solana"
    >
      <defs>
        <linearGradient id="sol-grad" x1="6" y1="27" x2="26" y2="5" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#9945FF" />
          <stop offset="0.5" stopColor="#8A6BFF" />
          <stop offset="1" stopColor="#19FB9B" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill="#0c0c0c" />
      <g fill="url(#sol-grad)">
        <path d="M10.1 10.2h13.9c.5 0 .7.6.4.9l-2.6 2.6c-.1.1-.3.2-.5.2H7.4c-.5 0-.7-.6-.4-.9l2.6-2.6c.1-.1.3-.2.5-.2Z" />
        <path d="M21.9 14.7H8c-.5 0-.7.6-.4.9l2.6 2.6c.1.1.3.2.5.2h13.9c.5 0 .7-.6.4-.9l-2.6-2.6a.7.7 0 0 0-.5-.2Z" />
        <path d="M10.1 19.2h13.9c.5 0 .7.6.4.9l-2.6 2.6c-.1.1-.3.2-.5.2H7.4c-.5 0-.7-.6-.4-.9l2.6-2.6c.1-.1.3-.2.5-.2Z" />
      </g>
    </svg>
  );
}
