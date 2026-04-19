"use client";

import { motion, AnimatePresence } from "framer-motion";
import { WeatherState } from "@/context/WeatherContext";

interface AtmosphericBackgroundProps {
  state: WeatherState;
}

const THEMES: Record<WeatherState, { colors: string[]; particles?: string }> = {
  Sunny: {
    colors: ["#f59e0b", "#d97706", "#92400e"],
  },
  Clear: {
    colors: ["#0ea5e9", "#0284c7", "#075985"],
  },
  Cloudy: {
    colors: ["#64748b", "#475569", "#1e293b"],
  },
  Rainy: {
    colors: ["#3b82f6", "#2563eb", "#1d4ed8"],
    particles: "rain",
  },
  Snowy: {
    colors: ["#94a3b8", "#cbd5e1", "#f1f5f9"],
    particles: "snow",
  },
  Thunderstorm: {
    colors: ["#4338ca", "#3730a3", "#1e1b4b"],
    particles: "lightning",
  },
  Misty: {
    colors: ["#94a3b8", "#64748b", "#475569"],
  },
};

export default function AtmosphericBackground({ state }: AtmosphericBackgroundProps) {
  const theme = THEMES[state] || THEMES.Clear;

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={state}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
          style={{
            background: `linear-gradient(135deg, ${theme.colors[0]}44 0%, ${theme.colors[1]}22 50%, transparent 100%)`,
          }}
        >
          {/* Animated Glows */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -top-1/4 -right-1/4 w-1/2 h-1/2 rounded-full blur-[120px]"
            style={{ backgroundColor: theme.colors[0] }}
          />
          <motion.div
            animate={{
              scale: [1.2, 1, 1.2],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -bottom-1/4 -left-1/4 w-1/2 h-1/2 rounded-full blur-[120px]"
            style={{ backgroundColor: theme.colors[1] }}
          />

          {/* Particle Effects */}
          {theme.particles === "rain" && (
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-[pulse_2s_infinite]" />
          )}
          {theme.particles === "lightning" && (
            <motion.div
              animate={{ opacity: [0, 0.1, 0, 0.2, 0] }}
              transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
              className="absolute inset-0 bg-white"
            />
          )}
        </motion.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-background/40 backdrop-blur-[2px]" />
    </div>
  );
}
