import { seasonNote, type Weather } from "@/lib/ai/live-context";

export type DailyTip = { text: string; tone: "ok" | "warn" | "bad" | "neutral"; chip: string | null };

/**
 * One short, useful line for the pet on Home, from today's weather and air. No AI call, so it's instant and free.
 * Falls back to the month's seasonal note when live weather isn't available.
 */
export function dailyTip(opts: { name: string; species: "dog" | "cat"; weather: Weather | null; month: number }): DailyTip {
  const { name, species, weather: w, month } = opts;
  const dog = species === "dog";
  const aqi = w?.air?.aqi;
  const temp = w?.now?.temp;
  const rain = w?.today?.rain ?? 0;
  const chip = [aqi != null ? `AQI ${aqi}` : null, temp != null ? `${temp}°C` : null].filter(Boolean).join(" · ") || null;

  if (aqi != null && aqi > 200) {
    return { tone: "bad", chip, text: `The air is very unhealthy today (AQI ${aqi}). ${dog ? `Keep ${name}'s walk to a quick toilet break` : `Keep ${name} indoors`}, wipe paws afterwards and avoid peak traffic hours.` };
  }
  if (aqi != null && aqi > 150) {
    return { tone: "bad", chip, text: `AQI is ${aqi}, which is unhealthy. ${dog ? `Shorten ${name}'s walk and skip jogging` : `Keep ${name}'s window time short`}, and wipe paws when you're back.` };
  }
  if (temp != null && temp >= 38) {
    return { tone: "bad", chip, text: dog ? `It's ${temp}°C. Walk ${name} before 8 am or after 7 pm, and test the pavement with your palm first.` : `It's ${temp}°C. Keep fresh water in a few spots for ${name} and a cool, shaded corner.` };
  }
  if (temp != null && temp >= 33) {
    return { tone: "warn", chip, text: dog ? `Warm day at ${temp}°C. Early morning or evening walks are kinder for ${name}; carry water.` : `Warm day at ${temp}°C. Top up ${name}'s water and keep a cool spot free.` };
  }
  if (aqi != null && aqi > 100) {
    return { tone: "warn", chip, text: `Air is moderate (AQI ${aqi}). Fine for ${name}, but pick quieter lanes and shorter walks if there's a cough.` };
  }
  if (rain >= 60) {
    return { tone: "warn", chip, text: `Rain is likely today. Dry ${name} well afterwards and check for ticks around the ears and paws.` };
  }
  if (temp != null && temp <= 8) {
    return { tone: "warn", chip, text: `Chilly at ${temp}°C. ${dog ? `Short walks and a warm bed for ${name}` : `A warm, draught-free spot for ${name}`}; older pets feel it most.` };
  }
  if (aqi != null || temp != null) {
    return { tone: "ok", chip, text: dog ? `Good conditions today${aqi != null ? ` (AQI ${aqi})` : ""}. A great day for a proper walk with ${name}.` : `Good conditions today${aqi != null ? ` (AQI ${aqi})` : ""}. ${name} will enjoy some sunny window time.` };
  }
  return { tone: "neutral", chip: null, text: seasonNote(month) };
}
