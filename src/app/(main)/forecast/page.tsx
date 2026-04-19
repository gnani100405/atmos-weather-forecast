"use client";

import { useWeather } from "@/context/WeatherContext";
import { motion } from "framer-motion";
import AtmosphericBackground from "@/components/visuals/AtmosphericBackground";

export default function ForecastPage() {
  const { weather, dailyForecast, activeLocation, isLoading } = useWeather();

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
      
      <div className="relative z-10 max-w-6xl mx-auto space-y-10 pt-4 p-12">
        <section className="flex flex-col md:flex-row items-end justify-between gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-2"
          >
            <h2 className="text-7xl font-headline font-extrabold tracking-tighter text-white">
              Extended <span className="text-primary italic">Outlook</span>
            </h2>
            <p className="text-on-surface-variant font-bold tracking-widest text-sm uppercase">
              {activeLocation?.name}, {activeLocation?.country} • Atmospheric Projection
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-6 bg-surface-container-low/40 backdrop-blur-xl rounded-[2rem] px-8 py-5 border border-white/5"
          >
            <div className="flex flex-col items-end">
              <span className="text-tertiary font-headline font-black text-2xl leading-none">High Clarity</span>
              <span className="text-on-surface-variant text-[10px] uppercase tracking-[0.2em] font-black mt-1">Reliability Index</span>
            </div>
            <div className="w-14 h-14 rounded-full border-4 border-tertiary/20 flex items-center justify-center relative">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 border-t-4 border-tertiary rounded-full"
              />
              <span className="text-[10px] font-black text-tertiary">98%</span>
            </div>
          </motion.div>
        </section>

        <section className="relative w-full aspect-[21/7] bg-surface-container-low/40 backdrop-blur-xl rounded-[3rem] overflow-hidden group border border-white/5 shadow-2xl">
          <div className="absolute top-8 left-8 space-y-1 z-10">
            <h3 className="text-[10px] uppercase tracking-[0.3em] font-black text-primary">Atmospheric Trends</h3>
            <p className="text-on-surface-variant text-sm font-bold">7-Day Thermal Fluctuation</p>
          </div>
          <motion.svg 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="absolute bottom-0 w-full h-2/3 stroke-primary drop-shadow-[0_0_20px_rgba(174,198,255,0.4)]" 
            viewBox="0 0 1000 200"
          >
            <motion.path 
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 2, ease: "easeInOut" }}
              d="M0,150 Q100,140 200,100 T400,120 T600,60 T800,80 T1000,40" 
              fill="none" 
              strokeLinecap="round" 
              strokeWidth="6" 
            />
            {[200, 400, 600, 800].map((cx, i) => (
              <motion.circle 
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1 + i * 0.2 }}
                cx={cx} cy={cx === 200 ? 100 : cx === 400 ? 120 : cx === 600 ? 60 : 80} 
                fill="#aec6ff" 
                r="8" 
              />
            ))}
          </motion.svg>
          <div className="absolute bottom-6 left-12 right-12 flex justify-between text-[10px] text-slate-500 font-black tracking-[0.2em] uppercase">
            {dailyForecast.map(df => <span key={df.day}>{df.day}</span>)}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6">
          {dailyForecast.map((day, idx) => (
            <motion.div 
              key={day.day}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.05)" }}
              className="bg-surface-container-low/40 backdrop-blur-xl flex items-center justify-between p-8 rounded-[2.5rem] border border-white/5 transition-all duration-500 group cursor-pointer shadow-lg"
            >
              <div className="w-40">
                <span className="text-2xl font-black text-white block tracking-tighter">{idx === 0 ? "Today" : day.day}</span>
                <span className="text-[10px] text-primary font-black uppercase tracking-[0.2em]">Cycle {idx + 1}</span>
              </div>
              <div className="flex items-center gap-6 flex-1">
                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <span className="material-symbols-outlined text-primary text-4xl" style={{fontVariationSettings: "'FILL' 1"}}>
                    {day.state === 'Rainy' ? 'rainy' : day.state === 'Clear' ? 'wb_sunny' : 'filter_drama'}
                  </span>
                </div>
                <div>
                  <span className="text-lg font-bold text-white block">{day.state} Presence</span>
                  <span className="text-xs text-on-surface-variant font-medium">Moderate Visibility • Low Pressure</span>
                </div>
              </div>
              <div className="flex items-center gap-8 flex-1 max-w-md">
                <span className="text-lg font-black w-12 text-on-surface-variant">{Math.floor(day.temp_low)}°</span>
                <div className="relative flex-1 h-3 bg-white/5 rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "60%" }}
                    transition={{ duration: 1.5, delay: idx * 0.1 }}
                    className="absolute left-1/4 h-full bg-gradient-to-r from-primary via-tertiary to-primary rounded-full" 
                  />
                </div>
                <span className="text-lg font-black w-12 text-white text-right">{Math.floor(day.temp_high)}°</span>
              </div>
            </motion.div>
          ))}
        </section>

        <footer className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
             <div className="w-2 h-2 bg-primary rounded-full animate-ping" />
             <p className="text-[10px] text-slate-500 font-black tracking-[0.3em] uppercase">Atmospheric Data Stream Active via Sentinel-6</p>
          </div>
          <div className="flex gap-4">
            <span className="text-[10px] bg-white/5 border border-white/5 px-4 py-2 rounded-full text-white font-black uppercase tracking-widest shadow-xl">Last Sync: 12ms Ago</span>
            <span className="text-[10px] bg-primary/20 border border-primary/20 px-4 py-2 rounded-full text-primary font-black uppercase tracking-widest shadow-xl shadow-primary/10">Neural Hub Active</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
