"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type WeatherState = "Sunny" | "Cloudy" | "Rainy" | "Snowy" | "Thunderstorm" | "Clear" | "Misty";

export interface GeoLocation {
  name: string;
  lat: number;
  lon: number;
  country: string;
}

export interface WeatherData {
  temp: number;
  description: string;
  high: number;
  low: number;
  windSpeed: number;
  windDir: string;
  uvIndex: number;
  humidity: number;
  visibility: number;
  pressure: number;
  aqi: number;
  sunrise: string;
  sunset: string;
  state: WeatherState;
}

interface WeatherContextType {
  activeLocation: GeoLocation | null;
  setActiveLocation: (loc: GeoLocation) => void;
  savedLocations: GeoLocation[];
  saveLocation: (loc: GeoLocation) => void;
  removeLocation: (name: string) => void;
  weather: WeatherData | null;
  hourlyForecast: any[];
  dailyForecast: any[];
  isLoading: boolean;
  currentDateTime: Date;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const WORLD_CITIES: GeoLocation[] = [
  { name: "London", lat: 51.5074, lon: -0.1278, country: "UK" },
  { name: "Tokyo", lat: 35.6762, lon: 139.6503, country: "JP" },
  { name: "New York", lat: 40.7128, lon: -74.0060, country: "US" },
  { name: "Reykjavík", lat: 64.1265, lon: -21.8174, country: "IS" },
  { name: "Dubai", lat: 25.2048, lon: 55.2708, country: "AE" },
  { name: "Sydney", lat: -33.8688, lon: 151.2093, country: "AU" },
  { name: "Oslo", lat: 59.9139, lon: 10.7522, country: "NO" },
  { name: "Paris", lat: 48.8566, lon: 2.3522, country: "FR" },
  { name: "Mumbai", lat: 19.0760, lon: 72.8777, country: "IN" },
  { name: "Berlin", lat: 52.5200, lon: 13.4050, country: "DE" },
  { name: "Singapore", lat: 1.3521, lon: 103.8198, country: "SG" },
  { name: "Hyderabad", lat: 17.3850, lon: 78.4867, country: "IN" },
];

export function WeatherProvider({ children }: { children: ReactNode }) {
  const [activeLocation, setActiveLocation] = useState<GeoLocation | null>(null);
  const [savedLocations, setSavedLocations] = useState<GeoLocation[]>([]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [hourlyForecast, setHourlyForecast] = useState<any[]>([]);
  const [dailyForecast, setDailyForecast] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  // Clock Update
  useEffect(() => {
    const timer = setInterval(() => setCurrentDateTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Initialize
  useEffect(() => {
    const stored = localStorage.getItem("atmos_locations");
    const initialSaved = stored ? JSON.parse(stored) : [WORLD_CITIES[3]]; // Default Reykjavik
    setSavedLocations(initialSaved);
    setActiveLocation(initialSaved[0]);
  }, []);

  // Update localStorage
  useEffect(() => {
    if (savedLocations.length > 0) {
      localStorage.setItem("atmos_locations", JSON.stringify(savedLocations));
    }
  }, [savedLocations]);

  // Mock Weather Engine
  useEffect(() => {
    if (!activeLocation) return;
    
    setIsLoading(true);
    // Simulate API delay
    const timer = setTimeout(() => {
      const mockWeather: WeatherData = {
        temp: Math.floor(Math.random() * 25) + (activeLocation.lat > 50 ? 0 : 10),
        description: ["Scattered Clouds", "Clear Sky", "Light Rain", "Heavy Snow", "Thunderstorm"][Math.floor(Math.random() * 5)],
        high: 0,
        low: 0,
        windSpeed: Math.floor(Math.random() * 40),
        windDir: ["N", "NW", "SE", "W", "E"][Math.floor(Math.random() * 5)],
        uvIndex: Math.floor(Math.random() * 10),
        humidity: Math.floor(Math.random() * 100),
        visibility: 10,
        pressure: 1012,
        aqi: Math.floor(Math.random() * 200),
        sunrise: "06:12 AM",
        sunset: "07:45 PM",
        state: "Cloudy"
      };
      
      // Determine state from description
      if (mockWeather.description.includes("Rain")) mockWeather.state = "Rainy";
      else if (mockWeather.description.includes("Snow")) mockWeather.state = "Snowy";
      else if (mockWeather.description.includes("Thunder")) mockWeather.state = "Thunderstorm";
      else if (mockWeather.description.includes("Clear")) mockWeather.state = "Clear";
      else mockWeather.state = "Cloudy";

      mockWeather.high = mockWeather.temp + 4;
      mockWeather.low = mockWeather.temp - 3;

      setWeather(mockWeather);
      
      // Mock Hourly
      setHourlyForecast(Array.from({length: 24}).map((_, i) => ({
        time: `${(new Date().getHours() + i) % 24}:00`,
        temp: mockWeather.temp + Math.sin(i / 4) * 5,
        state: i % 6 === 0 ? "Rainy" : "Cloudy"
      })));

      // Mock Daily
      setDailyForecast(Array.from({length: 7}).map((_, i) => ({
        day: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][(new Date().getDay() + i) % 7],
        temp_high: mockWeather.high + Math.random() * 5,
        temp_low: mockWeather.low - Math.random() * 5,
        state: mockWeather.state
      })));

      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, [activeLocation]);

  const saveLocation = (loc: GeoLocation) => {
    if (!savedLocations.find(l => l.name === loc.name)) {
      setSavedLocations(prev => [...prev, loc]);
    }
  };

  const removeLocation = (name: string) => {
    setSavedLocations(prev => prev.filter(l => l.name !== name));
  };

  return (
    <WeatherContext.Provider value={{
      activeLocation,
      setActiveLocation,
      savedLocations,
      saveLocation,
      removeLocation,
      weather,
      hourlyForecast,
      dailyForecast,
      isLoading,
      currentDateTime
    }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  const context = useContext(WeatherContext);
  if (context === undefined) {
    throw new Error("useWeather must be used within a WeatherProvider");
  }
  return context;
}
