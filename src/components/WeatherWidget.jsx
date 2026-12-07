import { useEffect, useState } from "react";
import { WeatherIcon } from "./Icons";

const CHENNAI_COORDS = { lat: 13.0827, lon: 80.2707 };
const REFRESH_MS = 15 * 60 * 1000;

function mapCodeToKind(code) {
  if (code === 0) return { kind: "clear", label: "Clear" };
  if ([1, 2].includes(code)) return { kind: "partly-cloudy", label: "Partly cloudy" };
  if (code === 3) return { kind: "cloudy", label: "Cloudy" };
  if ([45, 48].includes(code)) return { kind: "fog", label: "Foggy" };
  if ([51, 53, 55, 56, 57].includes(code)) return { kind: "drizzle", label: "Drizzle" };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { kind: "rain", label: "Rain" };
  if ([95, 96, 99].includes(code)) return { kind: "thunder", label: "Thunderstorm" };
  return { kind: "partly-cloudy", label: "Fair" };
}

export default function WeatherWidget({ theme }) {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    let cancelled = false;

    const loadWeather = async () => {
      try {
        const res = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${CHENNAI_COORDS.lat}&longitude=${CHENNAI_COORDS.lon}&current=temperature_2m,weather_code&temperature_unit=celsius`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled || !data?.current) return;
        setWeather({
          temp: Math.round(data.current.temperature_2m),
          ...mapCodeToKind(data.current.weather_code),
        });
      } catch {
        // fail quietly and display city fallback
      }
    };

    loadWeather();
    const t = setInterval(loadWeather, REFRESH_MS);
    return () => {
      cancelled = true;
      clearInterval(t);
    };
  }, []);

  return (
    <div
      className="flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs transition-colors duration-[2200ms] shrink-0"
      style={{ backgroundColor: theme.widget, borderColor: theme.border, color: theme.text }}
      title={weather ? `Chennai: ${weather.label}` : "Chennai, IN"}
    >
      <WeatherIcon kind={weather?.kind || "partly-cloudy"} className="w-3.5 h-3.5" />
      <span className="font-mono">
        {weather ? `${weather.temp}°C` : "Chennai"}
      </span>
    </div>
  );
}
