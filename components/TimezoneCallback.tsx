"use client";

import { useEffect, useState } from "react";

const CITIES = [
  { city: "Dubai", tz: "Asia/Dubai", flag: "🇦🇪" },
  { city: "London", tz: "Europe/London", flag: "🇬🇧" },
  { city: "New York", tz: "America/New_York", flag: "🇺🇸" },
  { city: "Singapore", tz: "Asia/Singapore", flag: "🇸🇬" },
];

function timeIn(tz: string) {
  try {
    const now = new Date();
    const time = new Intl.DateTimeFormat("en-US", {
      timeZone: tz,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(now);
    const hour = Number(
      new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        hour: "2-digit",
        hour12: false,
      }).format(now)
    );
    return { time, hour };
  } catch {
    return { time: "--:--", hour: 12 };
  }
}

/**
 * Timezone-aware callback card. Detects the visitor's local time and offers to
 * call "at your morning" instead of ours: the small touch NRIs remember.
 */
export default function TimezoneCallback() {
  const [localTime, setLocalTime] = useState("--:--");
  const [localCity, setLocalCity] = useState("your city");
  const [greeting, setGreeting] = useState("");
  const [clocks, setClocks] = useState(
    CITIES.map((c) => ({ ...c, time: "--:--" }))
  );

  useEffect(() => {
    const tick = () => {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "UTC";
      const { time, hour } = timeIn(tz);
      setLocalTime(time);
      setLocalCity(tz.split("/").pop()?.replace(/_/g, " ") ?? "your city");

      if (hour >= 5 && hour < 12) setGreeting("Good morning");
      else if (hour >= 12 && hour < 17) setGreeting("Good afternoon");
      else if (hour >= 17 && hour < 22) setGreeting("Good evening");
      else setGreeting("Burning the midnight oil");

      setClocks(CITIES.map((c) => ({ ...c, time: timeIn(c.tz).time })));
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const late = (() => {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "UTC";
    const h = timeIn(tz).hour;
    return h >= 21 || h < 7;
  })();

  return (
    <div className="glass-strong rounded-3xl p-7">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-widest text-gold-300/80">
            {greeting}
          </p>
          <p className="mt-1 font-serif text-2xl text-ivory">
            It&apos;s {localTime} in {localCity}
          </p>
        </div>
        <div className="relative flex h-3 w-3">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-70" />
          <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400" />
        </div>
      </div>

      <p className="mt-4 text-sm text-ivory/65">
        {late
          ? "Resting hours where you are, so leave your number and we'll call at your morning, never ours."
          : "Our Pune desk is ready. Request a callback and we'll ring you within the hour."}
      </p>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="mt-5 flex flex-col gap-3 sm:flex-row"
      >
        <input
          type="tel"
          required
          placeholder="+971 50 000 0000"
          className="flex-1 rounded-full border border-gold-400/20 bg-charcoal-900/60 px-5 py-3 text-sm text-ivory placeholder:text-ivory/35 outline-none focus:border-gold-400/60"
        />
        <button
          type="submit"
          data-cursor="link"
          className="rounded-full bg-gold-sheen px-6 py-3 text-sm font-semibold text-charcoal-950"
        >
          Call me at my morning
        </button>
      </form>

      <div className="mt-6 grid grid-cols-4 gap-2 border-t border-ivory/10 pt-5">
        {clocks.map((c) => (
          <div key={c.city} className="text-center">
            <div className="text-lg">{c.flag}</div>
            <div className="mt-1 text-xs font-medium text-ivory/80">{c.time}</div>
            <div className="text-[10px] uppercase tracking-wide text-ivory/40">
              {c.city}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
