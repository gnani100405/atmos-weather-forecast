"use client";

import { motion } from "framer-motion";

interface AQIGaugeProps {
  value: number; // 0 to 500
}

export default function AQIGauge({ value }: AQIGaugeProps) {
  const percentage = Math.min(100, (value / 500) * 100);
  
  // AQI Ranges and Colors
  const getAQIStatus = (val: number) => {
    if (val <= 50) return { label: "Good", color: "text-emerald-400", stroke: "#34d399" };
    if (val <= 100) return { label: "Moderate", color: "text-yellow-400", stroke: "#fbbf24" };
    if (val <= 150) return { label: "Unhealthy for Sensitive Groups", color: "text-orange-400", stroke: "#fb923c" };
    if (val <= 200) return { label: "Unhealthy", color: "text-red-400", stroke: "#f87171" };
    return { label: "Very Unhealthy", color: "text-purple-400", stroke: "#a78bfa" };
  };

  const status = getAQIStatus(value);
  
  // Gauge path (semi-circle)
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 200) * circumference;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-32 h-20 overflow-hidden">
        <svg viewBox="0 0 100 60" className="w-full h-full">
          {/* Background Track */}
          <path
            d="M 10 50 A 40 40 0 0 1 90 50"
            className="stroke-white/10 fill-none stroke-[8]"
          />
          {/* Progress Path */}
          <motion.path
            d="M 10 50 A 40 40 0 0 1 90 50"
            fill="none"
            stroke={status.stroke}
            strokeWidth="8"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: percentage / 100 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
          <span className="text-2xl font-black text-white leading-none">{value}</span>
          <span className="text-[8px] font-bold text-on-surface-variant uppercase tracking-widest mt-1">AQI INDEX</span>
        </div>
      </div>
      <div className={`text-[10px] font-bold uppercase tracking-widest ${status.color}`}>
        {status.label}
      </div>
    </div>
  );
}
