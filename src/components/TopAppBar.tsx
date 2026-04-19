"use client";

import { useWeather } from "@/context/WeatherContext";
import { useState } from "react";

export default function TopAppBar() {
  const { activeLocation, setActiveLocation } = useWeather();
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      // Mock search result: just set the name
      setActiveLocation({
        name: searchValue,
        lat: 0,
        lon: 0,
        country: "Unknown"
      });
      setSearchValue("");
    }
  };

  return (
    <header className="w-full h-20 sticky top-0 z-40 flex items-center justify-between pl-8 pr-12 bg-background/20 backdrop-blur-md font-['Manrope'] text-sm uppercase tracking-widest border-b border-white/5">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full border border-outline-variant/10 group cursor-default shadow-sm">
          <span className="material-symbols-outlined text-primary text-sm group-hover:scale-110 transition-transform">location_on</span>
          <span className="text-on-surface lowercase first-letter:uppercase font-black tracking-tight">
            {activeLocation ? `${activeLocation.name}, ${activeLocation.country}` : "Searching..."}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <form onSubmit={handleSearch} className="relative flex items-center group">
          <input 
            className="bg-surface-container-low border-none rounded-full py-2.5 pl-6 pr-12 w-80 focus:ring-2 focus:ring-primary/40 text-xs placeholder:text-slate-500 transition-all outline-none" 
            placeholder="Search city..." 
            type="text" 
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          <button type="submit" className="absolute right-4 text-slate-400 group-focus-within:text-primary transition-colors bg-transparent border-none p-0 cursor-pointer flex items-center">
            <span className="material-symbols-outlined">search</span>
          </button>
        </form>
        <div className="flex gap-4">
          <div className="relative cursor-pointer group">
            <span className="material-symbols-outlined text-slate-400 group-hover:text-primary transition-colors">notifications</span>
            <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border-2 border-background"></span>
          </div>
        </div>
      </div>
    </header>
  );
}
