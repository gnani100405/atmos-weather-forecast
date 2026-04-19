"use client";

import { motion } from "framer-motion";

interface SunriseSunsetArcProps {
  sunrise: string;
  sunset: string;
  currentTime?: Date;
}

export default function SunriseSunsetArc({ sunrise, sunset, currentTime = new Date() }: SunriseSunsetArcProps) {
  // Simple mock mapping for now: assume sunrise 6am, sunset 6pm for arc visualization
  // In a real app, we'd parse the strings into Date objects
  const hours = currentTime.getHours() + currentTime.getMinutes() / 60;
  const startHour = 6;
  const endHour = 18;
  
  // Progress from 0 to 1 between sunrise and sunset
  const progress = Math.max(0, Math.min(1, (hours - startHour) / (endHour - startHour)));
  
  // Arc math: semi-circle from left to right
  // Angle from 180 (left) to 0 (right)
  const angle = 180 - (progress * 180);
  const radius = 80;
  const centerX = 100;
  const centerY = 90;
  
  const sunX = centerX + radius * Math.cos((angle * Math.PI) / 180);
  const sunY = centerY - radius * Math.sin((angle * Math.PI) / 180);

  return (
    <div className="relative w-full aspect-video flex flex-col items-center justify-end overflow-hidden pb-4">
      <svg viewBox="0 0 200 100" className="w-full">
        {/* The Arc Path */}
        <path
          d="M 20 90 A 80 80 0 0 1 180 90"
          className="stroke-white/10 fill-none stroke-1"
          strokeDasharray="4 4"
        />
        
        {/* Daylight Filled Path */}
        <motion.path
          d="M 20 90 A 80 80 0 0 1 180 90"
          className="stroke-primary/40 fill-none stroke-2"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: progress }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        />

        {/* Sun Indicator */}
        <motion.g
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, x: sunX, y: sunY }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <circle r="6" className="fill-tertiary shadow-[0_0_15px_rgba(255,193,7,0.5)]" />
          <circle r="10" className="fill-tertiary/20 animate-pulse" />
        </motion.g>

        {/* Horizon Line */}
        <line x1="10" y1="90" x2="190" y2="90" className="stroke-white/5 stroke-1" />
      </svg>
      
      <div className="flex justify-between w-full px-4 mt-2 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
        <div className="flex flex-col items-start gap-1">
          <span className="material-symbols-outlined text-xs text-tertiary">wb_twilight</span>
          <span>{sunrise}</span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="material-symbols-outlined text-xs text-primary">nights_stay</span>
          <span>{sunset}</span>
        </div>
      </div>
    </div>
  );
}
