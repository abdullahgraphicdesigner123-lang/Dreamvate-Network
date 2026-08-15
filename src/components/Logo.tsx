import React from 'react';

interface LogoProps {
  className?: string;
  /** Include the "DREAMVATE / NETWORK" wordmark lockup */
  withWordmark?: boolean;
}

export default function Logo({ className = "", withWordmark = false }: LogoProps) {
  return (
    <span className={`inline-flex items-center ${className}`}>
      <img 
        src="/logo.png" 
        alt="Dreamvate Network Logo" 
        className={withWordmark ? "h-9 sm:h-10 w-auto object-contain" : "h-8 sm:h-9 w-auto object-contain"}
      />
    </span>
  );
}
