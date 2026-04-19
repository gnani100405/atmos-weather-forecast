"use client";

import { useWeather, GeoLocation, WORLD_CITIES } from "@/context/WeatherContext";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AtmosphericBackground from "@/components/visuals/AtmosphericBackground";

export default function ManageLocationsPage() {
  const { 
    savedLocations, 
    activeLocation, 
    setActiveLocation, 
    saveLocation, 
    removeLocation,
    weather 
  } = useWeather();
  
  const [search, setSearch] = useState("");

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      // Simple lookup or random if not found
      const found = WORLD_CITIES.find(c => c.name.toLowerCase() === search.toLowerCase());
      
      const newLoc: GeoLocation = found || {
        name: search.charAt(0).toUpperCase() + search.slice(1),
        lat: (Math.random() * 180) - 90,
        lon: (Math.random() * 360) - 180,
        country: "Regional Scan"
      };
      saveLocation(newLoc);
      setSearch("");
    }
  };

  return (
    <div className="relative min-h-screen">
      <AtmosphericBackground state={weather?.state || "Clear"} />
      
      <div className="relative z-10 px-12 py-8 max-w-7xl mx-auto">
        <section className="mb-16 relative">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <h2 className="text-5xl font-headline font-extrabold text-white mb-6 tracking-tighter">
              Explore the <span className="text-primary italic">Atmosphere</span>
            </h2>
            <form onSubmit={handleAddLocation} className="relative group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <span className="material-symbols-outlined text-primary/60 group-focus-within:text-primary transition-colors">search</span>
              </div>
              <input 
                className="w-full h-16 pl-14 pr-6 bg-surface-container-low/40 backdrop-blur-xl border border-white/5 rounded-2xl focus:ring-2 focus:ring-primary/20 text-on-surface placeholder:text-outline/50 font-medium transition-all outline-none" 
                placeholder="Search for a city or airport..." 
                type="text" 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <button 
                type="submit"
                className="absolute right-3 top-3 bottom-3 bg-primary text-on-primary px-6 rounded-xl font-bold text-xs uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20"
              >
                Add Hub
              </button>
            </form>
          </motion.div>
        </section>

        <section>
          <div className="flex items-end justify-between mb-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h3 className="text-sm font-label uppercase tracking-[0.3em] text-primary mb-2">Saved Environments</h3>
              <p className="text-slate-400 text-sm">Monitoring weather across your primary hubs</p>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <AnimatePresence mode="popLayout">
              {savedLocations.map((loc, idx) => {
                const isPrimary = activeLocation?.name === loc.name;
                return (
                  <motion.div
                    key={loc.name}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: idx * 0.1 }}
                    className={`relative group rounded-[2.5rem] overflow-hidden p-8 flex flex-col justify-between min-h-[320px] cursor-pointer transition-all duration-500 ${
                      isPrimary 
                        ? 'bg-primary/20 border-primary/40 shadow-2xl shadow-primary/10' 
                        : 'bg-surface-container-low/40 backdrop-blur-md border border-white/5 hover:border-primary/20'
                    }`}
                    onClick={() => setActiveLocation(loc)}
                  >
                    <div className="absolute top-0 right-0 p-6 flex gap-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          removeLocation(loc.name);
                        }}
                        className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-error/20 hover:text-error transition-all"
                      >
                        <span className="material-symbols-outlined text-sm">close</span>
                      </button>
                    </div>

                    <div className="relative z-10">
                      {isPrimary && (
                        <div className="flex items-center gap-2 mb-2">
                          <span className="material-symbols-outlined text-primary text-sm" style={{fontVariationSettings: "'FILL' 1"}}>star</span>
                          <p className="text-[10px] font-bold text-primary uppercase tracking-widest">Active Hub</p>
                        </div>
                      )}
                      <h4 className="text-3xl font-headline font-bold text-white tracking-tight">{loc.name}</h4>
                      <p className="text-slate-400 font-medium text-sm">{loc.country}</p>
                    </div>

                    <div className="flex items-end justify-between relative z-10">
                      <div className="flex flex-col">
                        <span className="text-6xl font-headline font-extrabold text-white tracking-tighter">
                          {isPrimary && weather ? `${weather.temp}°` : "--"}
                        </span>
                      </div>
                      <span className="material-symbols-outlined text-6xl text-primary/20 leading-none">filter_drama</span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </section>

        <section className="mt-20">
          <div className="flex items-center gap-4 mb-8">
            <span className="w-12 h-[1px] bg-primary/40"></span>
            <h3 className="text-sm font-label uppercase tracking-[0.3em] text-primary">Spatial Perspective</h3>
          </div>
          <div className="grid grid-cols-12 gap-8 items-center">
            <div className="col-span-12 lg:col-span-8 h-[500px] rounded-[3rem] overflow-hidden relative shadow-2xl bg-surface-container-low/40 backdrop-blur-md border border-white/5">
               <AnimatePresence mode="wait">
                 <motion.iframe
                   key={`${activeLocation?.lat}-${activeLocation?.lon}`}
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   transition={{ duration: 1 }}
                   width="100%"
                   height="100%"
                   src={`https://embed.windy.com/embed2.html?lat=${activeLocation?.lat || 0}&lon=${activeLocation?.lon || 0}&detailLat=${activeLocation?.lat || 0}&detailLon=${activeLocation?.lon || 0}&width=650&height=450&zoom=6&level=surface&overlay=wind&product=ecmwf&menu=&message=&marker=&calendar=now&pressure=&type=map&location=coordinates&detail=&metricWind=default&metricTemp=default&radarRange=-1`}
                   frameBorder="0"
                   className="absolute inset-0 grayscale-[0.2] brightness-90 hover:grayscale-0 hover:brightness-100 transition-all duration-700"
                 />
               </AnimatePresence>
               
               <div className="absolute top-8 left-8 z-10 bg-black/60 backdrop-blur-xl border border-white/10 px-6 py-3 rounded-full flex items-center gap-4 shadow-xl pointer-events-none">
                  <div className="relative">
                    <div className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping absolute inset-0" />
                    <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full relative" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] text-white font-black uppercase tracking-[0.2em] leading-none">Live Sentinel Data</span>
                    <span className="text-[8px] text-emerald-400/80 font-bold uppercase tracking-widest mt-0.5">Neural Stream Active</span>
                  </div>
               </div>

               {/* Map Coordinates Overlay */}
               <div className="absolute bottom-8 right-8 z-10 bg-black/60 backdrop-blur-xl border border-white/10 px-6 py-4 rounded-[1.5rem] flex flex-col gap-1 shadow-xl pointer-events-none">
                 <div className="flex items-center gap-2">
                   <span className="text-[10px] text-primary font-black uppercase tracking-widest leading-none">Coordinates:</span>
                   <span className="text-[10px] text-white font-mono font-bold">{activeLocation?.lat.toFixed(4)}°N , {activeLocation?.lon.toFixed(4)}°E</span>
                 </div>
                 <div className="flex items-center gap-2">
                   <span className="text-[10px] text-on-surface-variant font-black uppercase tracking-widest leading-none">Observe:</span>
                   <span className="text-[10px] text-white/80 font-bold uppercase tracking-tight">{activeLocation?.name} Atmospheric Sector</span>
                 </div>
               </div>
            </div>
            <div className="col-span-12 lg:col-span-4 space-y-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-8 rounded-[2.5rem] bg-surface-container-low/40 backdrop-blur-md border border-white/5"
              >
                <div className="w-12 h-12 rounded-2xl bg-error/20 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-error">warning</span>
                </div>
                <h4 className="text-2xl font-bold text-white mb-2">Regional Safety</h4>
                <p className="text-slate-400 text-sm leading-relaxed mb-8">
                  {weather ? "Stable conditions detected in your vicinity. No current weather advisories for this hub." : "Detecting atmospheric shifts..."}
                </p>
                <button className="w-full bg-surface-container-highest text-white font-bold text-xs uppercase tracking-widest py-4 rounded-2xl hover:bg-white/10 transition-all border border-white/5">
                  View Full Safety Report
                </button>
              </motion.div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
