import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-16 h-16" }) => {
  const logoUrl = "https://i.ibb.co/0yLC91yy/ajial.png";
  
  return (
    <div 
      className={`${className} logo-animate-effect logo-mask`}
      style={{
        maskImage: `url(${logoUrl})`,
        WebkitMaskImage: `url(${logoUrl})`,
      }}
      role="img"
      aria-label="Ajial Medical Center Logo"
    />
  );
};
