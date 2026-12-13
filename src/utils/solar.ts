// Calcul astronomique 100 % hors ligne (algorithme NOAA simplifié)
// Donne lever, coucher, crépuscule civil, temps restant avant la nuit et phase lunaire.

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;

export interface SolarInfo {
  sunrise: Date | null;
  sunset: Date | null;
  civilDusk: Date | null;
  goldenHour: Date | null;
  daylightMinutes: number;
  minutesUntilSunset: number | null;
  isDaylight: boolean;
  moonPhaseName: string;
  moonIllumination: number; // 0..100
}

function dayOfYear(date: Date): number {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / 86400000);
}

function calcSunEventUtcMinutes(
  date: Date,
  lat: number,
  lng: number,
  zenithDeg: number,
  isSunrise: boolean
): number | null {
  const n = dayOfYear(date);
  const lngHour = lng / 15;
  const t = n + ((isSunrise ? 6 : 18) - lngHour) / 24;

  const M = 0.9856 * t - 3.289;
  let L = M + 1.916 * Math.sin(M * RAD) + 0.02 * Math.sin(2 * M * RAD) + 282.634;
  L = ((L % 360) + 360) % 360;

  let RA = DEG * Math.atan(0.91764 * Math.tan(L * RAD));
  RA = ((RA % 360) + 360) % 360;

  const Lquadrant = Math.floor(L / 90) * 90;
  const RAquadrant = Math.floor(RA / 90) * 90;
  RA = (RA + (Lquadrant - RAquadrant)) / 15;

  const sinDec = 0.39782 * Math.sin(L * RAD);
  const cosDec = Math.cos(Math.asin(sinDec));

  const cosH =
    (Math.cos(zenithDeg * RAD) - sinDec * Math.sin(lat * RAD)) /
    (cosDec * Math.cos(lat * RAD));

  if (cosH > 1 || cosH < -1) return null;

  let H = isSunrise ? 360 - DEG * Math.acos(cosH) : DEG * Math.acos(cosH);
  H = H / 15;

  const T = H + RA - 0.06571 * t - 6.622;
  let UT = T - lngHour;
  UT = ((UT % 24) + 24) % 24;
  return UT * 60;
}

function utcMinutesToLocalDate(baseDate: Date, utcMinutes: number | null): Date | null {
  if (utcMinutes === null) return null;
  const d = new Date(
    Date.UTC(baseDate.getFullYear(), baseDate.getMonth(), baseDate.getDate(), 0, 0, 0)
  );
  d.setUTCMinutes(Math.round(utcMinutes));
  return d;
}

function getMoonInfo(date: Date): { name: string; illumination: number } {
  // Référence Nouvelle Lune : 6 janv. 2000 18:14 UTC
  const synodicMonth = 29.53058867;
  const ref = Date.UTC(2000, 0, 6, 18, 14, 0);
  const daysSince = (date.getTime() - ref) / 86400000;
  const phase = (((daysSince % synodicMonth) + synodicMonth) % synodicMonth) / synodicMonth;
  const illumination = Math.round(((1 - Math.cos(2 * Math.PI * phase)) / 2) * 100);

  let name = 'Nouvelle lune';
  if (phase < 0.03 || phase >= 0.97) name = 'Nouvelle lune';
  else if (phase < 0.22) name = 'Premier croissant';
  else if (phase < 0.28) name = 'Premier quartier';
  else if (phase < 0.47) name = 'Gibbeuse croissante';
  else if (phase < 0.53) name = 'Pleine lune';
  else if (phase < 0.72) name = 'Gibbeuse décroissante';
  else if (phase < 0.78) name = 'Dernier quartier';
  else name = 'Dernier croissant';

  return { name, illumination };
}

export function calculateSolarInfo(lat: number, lng: number, now = new Date()): SolarInfo {
  const sunriseMin = calcSunEventUtcMinutes(now, lat, lng, 90.833, true);
  const sunsetMin = calcSunEventUtcMinutes(now, lat, lng, 90.833, false);
  const duskMin = calcSunEventUtcMinutes(now, lat, lng, 96, false);
  const goldenMin = calcSunEventUtcMinutes(now, lat, lng, 84, false);

  const sunrise = utcMinutesToLocalDate(now, sunriseMin);
  const sunset = utcMinutesToLocalDate(now, sunsetMin);
  const civilDusk = utcMinutesToLocalDate(now, duskMin);
  const goldenHour = utcMinutesToLocalDate(now, goldenMin);

  const daylightMinutes =
    sunrise && sunset ? Math.max(0, Math.round((sunset.getTime() - sunrise.getTime()) / 60000)) : 0;

  let minutesUntilSunset: number | null = null;
  let isDaylight = false;
  if (sunrise && sunset) {
    isDaylight = now >= sunrise && now <= sunset;
    minutesUntilSunset = Math.round((sunset.getTime() - now.getTime()) / 60000);
  }

  const moon = getMoonInfo(now);

  return {
    sunrise,
    sunset,
    civilDusk,
    goldenHour,
    daylightMinutes,
    minutesUntilSunset,
    isDaylight,
    moonPhaseName: moon.name,
    moonIllumination: moon.illumination
  };
}

export function formatTime(date: Date | null): string {
  if (!date) return '--:--';
  return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
}

export function formatCoordsDMS(lat: number, lng: number): string {
  const toDMS = (val: number, pos: string, neg: string) => {
    const dir = val >= 0 ? pos : neg;
    const abs = Math.abs(val);
    const d = Math.floor(abs);
    const mFloat = (abs - d) * 60;
    const m = Math.floor(mFloat);
    const s = ((mFloat - m) * 60).toFixed(1);
    return `${d}°${String(m).padStart(2, '0')}'${s}"${dir}`;
  };
  return `${toDMS(lat, 'N', 'S')}  ${toDMS(lng, 'E', 'O')}`;
}

export function haversineDistanceMeters(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371000;
  const dLat = (lat2 - lat1) * RAD;
  const dLng = (lng2 - lng1) * RAD;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function bearingDegrees(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const y = Math.sin((lng2 - lng1) * RAD) * Math.cos(lat2 * RAD);
  const x =
    Math.cos(lat1 * RAD) * Math.sin(lat2 * RAD) -
    Math.sin(lat1 * RAD) * Math.cos(lat2 * RAD) * Math.cos((lng2 - lng1) * RAD);
  return ((Math.atan2(y, x) * DEG) + 360) % 360;
}
