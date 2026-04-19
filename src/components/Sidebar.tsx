"use client";

import Link from 'next/link';
import { useWeather } from '@/context/WeatherContext';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const { weather, activeLocation } = useWeather();
  const pathname = usePathname();

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: 'dashboard' },
    { label: '10-Day Forecast', href: '/forecast', icon: 'calendar_month' },
    { label: 'Locations', href: '/manage-locations', icon: 'location_on' },
  ];

  return (
    <aside className="h-screen w-72 fixed left-0 top-0 z-50 bg-[#0b1326]/80 backdrop-blur-xl flex flex-col p-6 gap-8 shadow-2xl shadow-black/20 font-['Manrope'] tracking-tight border-r border-white/5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-lg shadow-primary/20">
          <span className="material-symbols-outlined text-on-primary" style={{fontVariationSettings: "'FILL' 1"}}>filter_drama</span>
        </div>
        <div>
          <h1 className="text-2xl font-black text-white tracking-tighter">Atmos</h1>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
            <p className="text-[10px] text-primary/60 uppercase tracking-widest font-bold">The Ethereal Observer</p>
          </div>
        </div>
      </div>

      <nav className="flex flex-col gap-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href}
              className={`flex items-center gap-4 p-4 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'text-white font-bold bg-white/10 shadow-inner' 
                  : 'text-slate-400 font-medium hover:text-white hover:bg-white/5'
              }`} 
              href={item.href}
            >
              <span className={`material-symbols-outlined ${isActive ? 'text-primary' : ''}`}>{item.icon}</span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto flex flex-col gap-4">
        {weather && (
          <div className="p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-transparent border border-white/5 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-on-surface-variant uppercase tracking-widest font-bold">Live Status</span>
              <span className="text-[10px] text-emerald-400 font-bold uppercase">Active</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black text-white">{weather.temp}°</span>
              <div className="flex flex-col">
                <span className="text-xs font-bold text-white">{activeLocation?.name}</span>
                <span className="text-[10px] text-slate-400 uppercase tracking-tighter">{weather.description}</span>
              </div>
            </div>
          </div>
        )}

        <div className="p-4 bg-surface-container rounded-xl flex items-center gap-3 border border-white/5">
          <div className="w-10 h-10 rounded-full overflow-hidden bg-surface-bright border border-white/10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt="User Profile" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhXn-ep00mAWIeuLhfDqbFkcVfGt15rFgRT2h4tGk7ay0CYuHL8tErxQ4aNbPGWmbTeA1Bo2E5xNXCq1IRyCxZjTsuBhB_Wsqwz4z621YmnIX83TeUOeGunCL73JwTjU3GgII89yodUPfc8zz5A-vwIGh6gieCcEfHxz3C4wGEPDrU-gdwUS0EXRDY1sLcVFd8U27f_uY8TKZu-1OIdKLqmtELJeFQ01cn9fcGL2zwPJ84_d-ubEqw_8trXE3uRIanEGdgl_MhBQw8" />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-white">Current User</span>
            <span className="text-[10px] text-slate-500 uppercase tracking-wider">Premium Member</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
