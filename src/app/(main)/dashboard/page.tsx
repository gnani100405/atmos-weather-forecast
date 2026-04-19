"use client";

import { useWeather } from "@/context/WeatherContext";
import { motion, AnimatePresence } from "framer-motion";
import SunriseSunsetArc from "@/components/visuals/SunriseSunsetArc";
import AQIGauge from "@/components/visuals/AQIGauge";
import AtmosphericBackground from "@/components/visuals/AtmosphericBackground";

export default function DashboardPage() {
  const { weather, hourlyForecast, isLoading, activeLocation, currentDateTime } = useWeather();

  const formattedDate = currentDateTime.toLocaleDateString('en-US', { 
    weekday: 'long', 
    month: 'long', 
    day: 'numeric',
    year: 'numeric'
  });

  const formattedTime = currentDateTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  if (isLoading || !weather) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full"
        />
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <AtmosphericBackground state={weather.state} />
      
      <div className="relative z-10 px-8 pb-12 flex flex-col gap-8 pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLocation?.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="flex flex-col gap-8"
          >
            {/* Hero Section: Atmospheric Focus */}
            <section className="relative w-full min-h-[450px] rounded-[3rem] overflow-hidden group shadow-2xl shadow-black/20 border border-white/5">
              <div className="absolute inset-0 z-0 scale-105 group-hover:scale-100 transition-transform duration-1000">
                <img 
                  alt="Atmospheric Weather" 
                  className="w-full h-full object-cover brightness-50" 
                  src={`https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=2070&auto=format&fit=crop`} 
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent"></div>
              </div>
              
              <div className="relative z-10 h-full p-12 flex flex-col justify-center gap-2">
                <div className="flex items-center gap-4">
                  <span className="px-4 py-1.5 bg-primary/30 backdrop-blur-xl rounded-full text-[10px] font-black text-white uppercase tracking-[0.3em] border border-white/10">
                    {activeLocation?.name} Atmospheric Data
                  </span>
                  <span className="text-white/80 text-[10px] font-black bg-black/40 px-4 py-1.5 rounded-full backdrop-blur-md border border-white/5 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
                    {formattedDate} • {formattedTime}
                  </span>
                </div>
                
                <div className="flex items-end gap-8 mt-6">
                  <motion.h2 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-[12rem] font-black tracking-tighter text-white font-headline leading-none drop-shadow-2xl"
                  >
                    {weather.temp}°
                  </motion.h2>
                  <div className="flex flex-col mb-8">
                    <span className="text-5xl font-light text-white/90 tracking-tight">{weather.description}</span>
                    <div className="flex items-center gap-4 mt-3 text-on-surface-variant font-bold text-sm tracking-widest uppercase">
                      <span className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                        <span className="material-symbols-outlined text-sm text-tertiary">arrow_upward</span>{weather.high}°
                      </span>
                      <span className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                        <span className="material-symbols-outlined text-sm text-primary">arrow_downward</span>{weather.low}°
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-12 flex gap-6">
                  <div className="glass-card px-8 py-5 rounded-[2rem] flex items-center gap-5 border border-white/10 bg-white/5 backdrop-blur-2xl hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-tertiary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>wb_sunny</span>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-black">UV Intensity</span>
                      <span className="text-xl font-black text-white">{weather.uvIndex} <span className="text-sm font-medium text-slate-400 opacity-60">High</span></span>
                    </div>
                  </div>
                  <div className="glass-card px-8 py-5 rounded-[2rem] flex items-center gap-5 border border-white/10 bg-white/5 backdrop-blur-2xl hover:bg-white/10 transition-colors">
                    <span className="material-symbols-outlined text-primary text-4xl">air</span>
                    <div className="flex flex-col">
                      <span className="text-[10px] text-on-surface-variant uppercase tracking-[0.2em] font-black">Velocity</span>
                      <span className="text-xl font-black text-white">{weather.windSpeed} <span className="text-sm font-medium text-slate-400 opacity-60">km/h {weather.windDir}</span></span>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Visual Analytics Grid */}
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 lg:col-span-4 bg-surface-container-low/40 backdrop-blur-xl p-8 rounded-[3rem] border border-white/5 shadow-xl">
                <h3 className="text-sm font-black uppercase tracking-[0.3em] text-primary mb-8 ml-2">Daylight Cycle</h3>
                <SunriseSunsetArc sunrise={weather.sunrise} sunset={weather.sunset} />
              </div>

              <div className="col-span-12 lg:col-span-3 bg-surface-container-low/40 backdrop-blur-xl p-8 rounded-[3rem] border border-white/5 shadow-xl flex flex-col justify-center">
                <h3 className="text-sm font-black uppercase tracking-[0.3em] text-primary mb-8 ml-2 text-center">Air Purity</h3>
                <AQIGauge value={weather.aqi} />
              </div>

              <div className="col-span-12 lg:col-span-5 bg-surface-container-low/40 backdrop-blur-xl p-8 rounded-[3rem] border border-white/5 shadow-xl">
                <div className="flex items-center justify-between mb-8 ml-2">
                  <h3 className="text-sm font-black uppercase tracking-[0.3em] text-primary">Hourly Trajectory</h3>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Next 24h</span>
                </div>
                <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar">
                  {hourlyForecast.map((hour, i) => (
                    <motion.div 
                      key={i}
                      whileHover={{ y: -5 }}
                      className={`flex-shrink-0 w-24 p-6 rounded-[2rem] flex flex-col items-center gap-4 transition-all duration-300 ${
                        i === 0 
                          ? 'bg-gradient-to-b from-primary to-primary-container text-on-primary-container shadow-lg shadow-primary/20' 
                          : 'bg-white/5 border border-white/5 text-white hover:bg-white/10'
                      }`}
                    >
                      <span className={`text-[10px] font-black uppercase tracking-tighter ${i === 0 ? 'text-on-primary-container/80' : 'text-slate-400'}`}>
                        {i === 0 ? 'Now' : hour.time}
                      </span>
                      <span className="material-symbols-outlined text-3xl" style={{fontVariationSettings: "'FILL' 1"}}>
                        {hour.state === 'Rainy' ? 'rainy' : i % 2 === 0 ? 'cloud' : 'wb_sunny'}
                      </span>
                      <span className="text-xl font-black">{Math.round(hour.temp)}°</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* Smart Advisory */}
            <motion.section 
              whileHover={{ scale: 1.01 }}
              className="bg-primary/10 border-l-8 border-primary p-8 rounded-[2.5rem] flex items-center gap-8 backdrop-blur-md shadow-inner"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>info</span>
              </div>
              <div className="flex flex-col gap-1">
                <h5 className="text-primary font-black tracking-widest uppercase text-xs">Atmospheric Intelligence</h5>
                <p className="text-white/80 text-lg font-medium leading-relaxed">
                  Stable pressure systems are converging over {activeLocation?.name}. 
                  Expect increased clarity and visibility in the next architectural window.
                </p>
              </div>
            </motion.section>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
