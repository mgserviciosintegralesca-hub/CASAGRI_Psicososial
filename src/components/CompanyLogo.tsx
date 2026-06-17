import React from 'react';

interface CompanyLogoProps {
  logo: string; // Base64 data URL or empty
  name: string;
  color?: string; // indigo, emerald, rose, violet, slate
  className?: string; // Custom classes for sizing
}

export default function CompanyLogo({ logo, name, color = 'indigo', className = "w-8 h-8 text-xs font-bold" }: CompanyLogoProps) {
  if (logo && logo.startsWith('data:image/')) {
    return (
      <img 
        src={logo} 
        alt="Logotipo de la Empresa" 
        className={`${className} rounded-lg object-contain border border-slate-200/50 bg-white p-0.5`} 
        referrerPolicy="no-referrer"
      />
    );
  }

  const colors: Record<string, string> = {
    indigo: 'bg-indigo-600 text-white shadow-indigo-100/50',
    emerald: 'bg-emerald-600 text-white shadow-emerald-100/50',
    rose: 'bg-rose-600 text-white shadow-rose-100/50',
    violet: 'bg-violet-600 text-white shadow-violet-100/50',
    slate: 'bg-slate-700 text-white shadow-slate-200/50'
  };

  const bgClass = colors[color] || colors.indigo;
  const firstLetter = name ? name.trim().charAt(0).toUpperCase() : 'S';

  return (
    <div className={`${className} ${bgClass} rounded-lg flex items-center justify-center shadow-sm uppercase font-extrabold text-center select-none`}>
      {firstLetter}
    </div>
  );
}
