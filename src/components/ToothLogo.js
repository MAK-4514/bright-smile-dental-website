"use client";

export default function ToothLogo({ size = 32, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <rect width="40" height="40" rx="10" fill="url(#logo-gradient)" />
      <path
        d="M20 8C16.5 8 14 9.5 13 11.5C12 13.5 12.5 16 13 18C13.5 20 14 23 14.5 26C15 29 15.5 31 17 31C18.5 31 18.5 28 19 25.5C19.3 23.8 19.7 23 20 23C20.3 23 20.7 23.8 21 25.5C21.5 28 21.5 31 23 31C24.5 31 25 29 25.5 26C26 23 26.5 20 27 18C27.5 16 28 13.5 27 11.5C26 9.5 23.5 8 20 8Z"
        fill="white"
        stroke="rgba(255,255,255,0.3)"
        strokeWidth="0.5"
      />
      <path
        d="M16 13C17 12 19 11.5 20 11.5C21 11.5 23 12 24 13"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="1"
        strokeLinecap="round"
        fill="none"
      />
      <defs>
        <linearGradient id="logo-gradient" x1="0" y1="0" x2="40" y2="40">
          <stop stopColor="#0d9f9f" />
          <stop offset="1" stopColor="#1a6af5" />
        </linearGradient>
      </defs>
    </svg>
  );
}
