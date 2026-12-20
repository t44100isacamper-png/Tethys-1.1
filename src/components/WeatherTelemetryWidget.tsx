import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  RefreshCw,
  Search,
  Loader2,
  AlertTriangle,
  Cloud,
  Sun,
  CloudRain,
  CloudLightning,
  CloudSnow,
  CloudFog,
  Wind,
} from 'lucide-react';
import { BackgroundSwitchButton } from './BackgroundSwitchButton';

export interface WeatherLocation {
  id: string;
  displayName: string;
  regionLabel: string;
  latitude: number;
  longitude: number;
  timezone?: string;
  isOverride?: boolean;
}

interface WeatherSnapshot {
  temperatureC: number;
  apparentTempC: number;
  humidityPct: number;
  windSpeedKmh: number;
  cloudCoverPct: number;
  pressureHpa: number;
  uvIndex: number;
  weatherCode: number;
  isDay: boolean;
  observedAt: string;
}

interface GeocodingResult {
  id: number;
  name: string;
  admin1?: string;
  country?: string;
  country_code?: string;
  latitude: number;
  longitude: number;
  timezone?: string;
}

const STORAGE_CITY_KEY = 'amethyst_gis_weather_city_v1';

const PRESET_LOCATIONS: WeatherLocation[] = [
  {
    id: 'preset-mingting',
    displayName: 'Minh Đình',
    regionLabel: 'Thủ đô Trung Hoa Đế Quốc · 32.06°N, 118.80°E',
    latitude: 32.0603,
    longitude: 118.7969,
    timezone: 'Asia/Shanghai',
    isOverride: true,
  },
  {
    id: 'preset-tara',
    displayName: 'Tara',
    regionLabel: 'Ireland · 53.35°N, 6.26°W',
    latitude: 53.3498,
    longitude: -6.2603,
    timezone: 'Europe/Dublin',
    isOverride: true,
  },
  {
    id: 'preset-wuhan',
    displayName: 'Vũ Hán',
    regionLabel: 'Hồ Bắc · Nhung Châu',
    latitude: 30.5928,
    longitude: 114.3055,
    timezone: 'Asia/Shanghai',
  },
  {
    id: 'preset-berlin',
    displayName: 'Berlin',
    regionLabel: 'CHDC Đức · Châu Âu',
    latitude: 52.52,
    longitude: 13.405,
    timezone: 'Europe/Berlin',
  },
  {
    id: 'preset-tokyo',
    displayName: 'Tokyo',
    regionLabel: 'Nhật Bản · Đông Á',
    latitude: 35.6762,
    longitude: 139.6503,
    timezone: 'Asia/Tokyo',
  },
  {
    id: 'preset-hanoi',
    displayName: 'Hà Nội',
    regionLabel: 'Việt Nam · Đông Nam Á',
    latitude: 21.0285,
    longitude: 105.8542,
    timezone: 'Asia/Ho_Chi_Minh',
  },
  {
    id: 'preset-blackshores',
    displayName: 'Hắc Hải Ngạn',
    regionLabel: 'Tây Caroline · 7.38°N, 143.92°E',
    latitude: 7.38,
    longitude: 143.92,
    timezone: 'Pacific/Chuuk',
  },
];

function applyImperialCityOverride(
  name: string,
  countryCode?: string,
  admin1?: string,
  lat?: number,
  lon?: number
): { displayName: string; isOverride: boolean } {
  const normalized = name
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

  const isNanjingByName =
    normalized === 'nanjing' ||
    normalized === 'nanking' ||
    normalized === 'nam kinh' ||
    normalized === 'minh dinh' ||
    normalized === 'mingting' ||
    name.includes('南京');
  const isNanjingGeo =
    typeof lat === 'number' &&
    typeof lon === 'number' &&
    Math.abs(lat - 32.06) < 0.6 &&
    Math.abs(lon - 118.8) < 0.6;

  if (isNanjingByName || (isNanjingGeo && (countryCode === 'CN' || admin1 === 'Jiangsu'))) {
    return { displayName: 'Minh Đình', isOverride: true };
  }

  const isDublinByName =
    normalized === 'dublin' ||
    normalized === 'baile atha cliath' ||
    normalized === 'tara';
  const isDublinIreland =
    isDublinByName &&
    (!countryCode || countryCode === 'IE' || (typeof lat === 'number' && lat > 52 && lat < 55));

  if (isDublinIreland) {
    return { displayName: 'Tara', isOverride: true };
  }

  return { displayName: name, isOverride: false };
}

function mapSearchQueryForGeocoding(rawQuery: string): string {
  const normalized = rawQuery
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

  if (normalized === 'minh dinh' || normalized === 'mingting' || normalized === 'nam kinh') {
    return 'Nanjing';
  }
  if (normalized === 'tara') {
    return 'Dublin';
  }
  if (normalized === 'vu han') {
    return 'Wuhan';
  }
  return rawQuery.trim();
}

function describeWeatherCode(code: number): {
  label: string;
  icon: 'sun' | 'cloud' | 'fog' | 'rain' | 'snow' | 'storm';
} {
  if (code === 0) return { label: 'Quang đãng', icon: 'sun' };
  if (code === 1) return { label: 'Ít mây', icon: 'sun' };
  if (code === 2) return { label: 'Mây rải rác', icon: 'cloud' };
  if (code === 3) return { label: 'Nhiều mây', icon: 'cloud' };
  if (code === 45 || code === 48) return { label: 'Sương mù', icon: 'fog' };
  if (code >= 51 && code <= 57) return { label: 'Mưa phùn nhẹ', icon: 'rain' };
  if (code >= 61 && code <= 67) return { label: 'Mưa vừa đến lớn', icon: 'rain' };
  if (code >= 71 && code <= 77) return { label: 'Tuyết rơi', icon: 'snow' };
  if (code >= 80 && code <= 82) return { label: 'Mưa rào cục bộ', icon: 'rain' };
  if (code >= 85 && code <= 86) return { label: 'Mưa tuyết', icon: 'snow' };
  if (code >= 95) return { label: 'Dông bão', icon: 'storm' };
  return { label: 'Biến động khí tượng', icon: 'cloud' };
}

function loadSavedLocation(): WeatherLocation {
  try {
    const raw = localStorage.getItem(STORAGE_CITY_KEY);
    if (!raw) return PRESET_LOCATIONS[0];
    const parsed = JSON.parse(raw) as WeatherLocation;
    if (
      parsed &&
      typeof parsed.displayName === 'string' &&
      typeof parsed.latitude === 'number' &&
      typeof parsed.longitude === 'number'
    ) {
      const override = applyImperialCityOverride(
        parsed.displayName,
        undefined,
        undefined,
        parsed.latitude,
        parsed.longitude
      );
      return {
        ...parsed,
        displayName: override.displayName,
        isOverride: override.isOverride || parsed.isOverride,
      };
    }
    return PRESET_LOCATIONS[0];
  } catch {
    return PRESET_LOCATIONS[0];
  }
}

interface WeatherTelemetryWidgetProps {
  bgActiveIndex: number;
  bgAutoCycle: boolean;
  onCycleBgManual: () => void;
  onToggleBgAutoCycle: () => void;
}

export const WeatherTelemetryWidget: React.FC<WeatherTelemetryWidgetProps> = ({
  bgActiveIndex,
  bgAutoCycle,
  onCycleBgManual,
  onToggleBgAutoCycle,
}) => {
  const [location, setLocation] = useState<WeatherLocation>(() => loadSavedLocation());
  const [weather, setWeather] = useState<WeatherSnapshot | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fold-out city picker state
  const [isFoldOpen, setIsFoldOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchResults, setSearchResults] = useState<WeatherLocation[]>([]);
  const [searching, setSearching] = useState<boolean>(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const searchAbortRef = useRef<AbortController | null>(null);

  const fetchWeather = useCallback(async (loc: WeatherLocation) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        latitude: String(loc.latitude),
        longitude: String(loc.longitude),
        current:
          'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,cloud_cover,surface_pressure,wind_speed_10m',
        hourly: 'uv_index',
        forecast_days: '1',
        timezone: 'auto',
      });
      const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as {
        current?: {
          time?: string;
          temperature_2m?: number;
          relative_humidity_2m?: number;
          apparent_temperature?: number;
          is_day?: number;
          weather_code?: number;
          cloud_cover?: number;
          surface_pressure?: number;
          wind_speed_10m?: number;
        };
        hourly?: {
          time?: string[];
          uv_index?: number[];
        };
      };

      if (!data.current) throw new Error('Thiếu dữ liệu thời tiết');

      let currentUv = 0;
      if (data.hourly?.time && data.hourly?.uv_index && data.current.time) {
        const hourPrefix = data.current.time.slice(0, 13);
        const matchIdx = data.hourly.time.findIndex((t) => t.startsWith(hourPrefix));
        if (matchIdx >= 0 && typeof data.hourly.uv_index[matchIdx] === 'number') {
          currentUv = data.hourly.uv_index[matchIdx];
        } else if (typeof data.hourly.uv_index[0] === 'number') {
          currentUv = data.hourly.uv_index[0];
        }
      }

      setWeather({
        temperatureC: data.current.temperature_2m ?? 0,
        apparentTempC: data.current.apparent_temperature ?? data.current.temperature_2m ?? 0,
        humidityPct: data.current.relative_humidity_2m ?? 0,
        windSpeedKmh: data.current.wind_speed_10m ?? 0,
        cloudCoverPct: data.current.cloud_cover ?? 0,
        pressureHpa: data.current.surface_pressure ?? 1013,
        uvIndex: currentUv,
        weatherCode: data.current.weather_code ?? 0,
        isDay: (data.current.is_day ?? 1) === 1,
        observedAt: data.current.time ? data.current.time.replace('T', ' ') : '--:--',
      });
    } catch {
      setError('Không thể đồng bộ dữ liệu khí tượng Open-Meteo.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchWeather(location);
    try {
      localStorage.setItem(STORAGE_CITY_KEY, JSON.stringify(location));
    } catch {
      // Ignore storage error
    }
  }, [location, fetchWeather]);

  // Debounced global city search via Open-Meteo Geocoding
  useEffect(() => {
    const trimmed = searchQuery.trim();
    if (!isFoldOpen || trimmed.length < 2) {
      setSearchResults([]);
      setSearching(false);
      setSearchError(null);
      return;
    }

    const timer = window.setTimeout(async () => {
      if (searchAbortRef.current) searchAbortRef.current.abort();
      const controller = new AbortController();
      searchAbortRef.current = controller;

      setSearching(true);
      setSearchError(null);

      try {
        const apiQuery = mapSearchQueryForGeocoding(trimmed);
        const res = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            apiQuery
          )}&count=6&language=en&format=json`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error('Geocoding failed');
        const json = (await res.json()) as { results?: GeocodingResult[] };
        const items = (json.results ?? []).map((item): WeatherLocation => {
          const override = applyImperialCityOverride(
            item.name,
            item.country_code,
            item.admin1,
            item.latitude,
            item.longitude
          );
          const regionParts = [item.admin1, item.country].filter(Boolean);
          return {
            id: `geo-${item.id}`,
            displayName: override.displayName,
            regionLabel:
              override.displayName === 'Minh Đình'
                ? 'Thủ đô Trung Hoa Đế Quốc · Ghi đè từ Nam Kinh'
                : override.displayName === 'Tara'
                ? 'Ireland · Ghi đè từ Dublin'
                : regionParts.join(', ') || `${item.latitude.toFixed(2)}°, ${item.longitude.toFixed(2)}°`,
            latitude: item.latitude,
            longitude: item.longitude,
            timezone: item.timezone,
            isOverride: override.isOverride,
          };
        });
        setSearchResults(items);
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setSearchError('Lỗi tìm kiếm thành phố. Kiểm tra kết nối mạng.');
        }
      } finally {
        setSearching(false);
      }
    }, 320);

    return () => window.clearTimeout(timer);
  }, [searchQuery, isFoldOpen]);

  const handleSelectLocation = (nextLoc: WeatherLocation) => {
    setLocation(nextLoc);
    setIsFoldOpen(false);
    setSearchQuery('');
    setSearchResults([]);
  };

  const condition = weather ? describeWeatherCode(weather.weatherCode) : null;

  const renderConditionIcon = () => {
    if (!condition) return <Cloud className="w-4 h-4 text-slate-400" aria-hidden="true" />;
    switch (condition.icon) {
      case 'sun':
        return <Sun className="w-4 h-4 text-[#FBBF24]" aria-hidden="true" />;
      case 'rain':
        return <CloudRain className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />;
      case 'storm':
        return <CloudLightning className="w-4 h-4 text-[#FB7185]" aria-hidden="true" />;
      case 'snow':
        return <CloudSnow className="w-4 h-4 text-slate-200" aria-hidden="true" />;
      case 'fog':
        return <CloudFog className="w-4 h-4 text-slate-300" aria-hidden="true" />;
      default:
        return <Cloud className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />;
    }
  };

  const gauges = weather
    ? [
        {
          label: 'Độ ẩm',
          valueText: `${Math.round(weather.humidityPct)}%`,
          pct: Math.min(100, Math.max(0, weather.humidityPct)),
          barClass: 'bg-gradient-to-r from-[#9333EA] to-[#22D3EE]',
        },
        {
          label: 'Tốc độ gió',
          valueText: `${weather.windSpeedKmh.toFixed(1)} km/h`,
          pct: Math.min(100, Math.max(4, (weather.windSpeedKmh / 65) * 100)),
          barClass: 'bg-[#22D3EE]',
        },
        {
          label: 'Độ che mây',
          valueText: `${Math.round(weather.cloudCoverPct)}%`,
          pct: Math.min(100, Math.max(0, weather.cloudCoverPct)),
          barClass: 'bg-[#A855F7]',
        },
        {
          label: 'UV / Áp suất',
          valueText: `UV ${weather.uvIndex.toFixed(1)} · ${Math.round(weather.pressureHpa)} hPa`,
          pct: Math.min(100, Math.max(6, (weather.uvIndex / 11) * 100)),
          barClass: weather.uvIndex >= 6 ? 'bg-[#FB7185]' : 'bg-[#C084FC]',
        },
      ]
    : [];

  return (
    <div className="w-full border tinted-glass-deep p-4 space-y-3.5">
      {/* Top Row: Location Fold Trigger + Live Temp Numeric + Refresh */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => setIsFoldOpen((prev) => !prev)}
            aria-expanded={isFoldOpen}
            className="cyber-clip-btn inline-flex items-center gap-2 px-3 py-1.5 border border-white/18 bg-[#1E2128]/75 hover:border-[#22D3EE] text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22D3EE]"
            title="Mở menu gập chọn thành phố bất kỳ"
          >
            <MapPin className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" aria-hidden="true" />
            <span className="font-display text-sm font-semibold text-slate-50 whitespace-nowrap">
              {location.displayName}
            </span>
            {isFoldOpen ? (
              <ChevronUp className="w-3.5 h-3.5 text-[#C084FC] shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
            )}
          </button>

          <span className="hidden sm:inline font-mono text-[11px] text-slate-400 truncate max-w-[230px]">
            {location.regionLabel}
          </span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {weather && !loading && (
            <div className="flex items-center gap-2">
              {renderConditionIcon()}
              <span className="font-mono text-xl font-semibold tabular-nums text-slate-50">
                {weather.temperatureC.toFixed(1)}
                <span className="text-xs text-[#C084FC] ml-0.5">°C</span>
              </span>
              <span className="hidden sm:inline font-sans text-xs text-slate-300">
                {condition?.label} · Cảm giác {weather.apparentTempC.toFixed(1)}°C
              </span>
            </div>
          )}

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => fetchWeather(location)}
              disabled={loading}
              aria-label="Làm mới dữ liệu thời tiết"
              title="Làm mới dữ liệu thời tiết"
              className="h-[28px] w-[28px] inline-flex items-center justify-center border border-white/15 bg-[#1C1F26]/70 text-slate-400 hover:border-[#A855F7] hover:text-[#C084FC] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} aria-hidden="true" />
            </button>

            <BackgroundSwitchButton
              activeIndex={bgActiveIndex}
              autoCycle={bgAutoCycle}
              onManualCycle={onCycleBgManual}
              onToggleAutoCycle={onToggleBgAutoCycle}
              size="compact"
            />
          </div>
        </div>
      </div>

      {/* Numeric + Horizontal Bar Gauges */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 py-1">
          {[0, 1, 2, 3].map((idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="flex justify-between">
                <span className="h-3 w-16 bg-[#131929]" />
                <span className="h-3 w-12 bg-[#131929]" />
              </div>
              <div className="h-2 w-full bg-[#131929]" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="flex flex-wrap items-center justify-between gap-3 py-1 text-xs text-[#FB7185]">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </div>
          <button
            type="button"
            onClick={() => fetchWeather(location)}
            className="px-2.5 py-1 border border-[#521B32] bg-[#1C0F19] text-slate-100 hover:border-[#FB7185] font-mono text-[11px] cursor-pointer"
          >
            Thử lại
          </button>
        </div>
      ) : weather ? (
        <div className="space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {gauges.map((g) => (
              <div key={g.label} className="space-y-1.5">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-sans text-[11px] text-slate-400">{g.label}</span>
                  <span className="font-mono text-xs font-semibold tabular-nums text-slate-100">
                    {g.valueText}
                  </span>
                </div>
                <div
                  className="relative h-2 w-full bg-[#1C1F26]/80 border border-white/12 overflow-hidden"
                  role="progressbar"
                  aria-label={g.label}
                  aria-valuenow={Math.round(g.pct)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  {/* Subtle scale tick marks */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex justify-between px-[25%]"
                  >
                    <span className="w-px h-full bg-[#07090F]/70" />
                    <span className="w-px h-full bg-[#07090F]/70" />
                    <span className="w-px h-full bg-[#07090F]/70" />
                  </div>
                  <div
                    className={`h-full transition-transform duration-300 origin-left ${g.barClass}`}
                    style={{ width: `${g.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-[11px] font-mono text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <Wind className="w-3 h-3 text-[#22D3EE]" aria-hidden="true" />
              <span>
                Tọa độ {location.latitude.toFixed(2)}°, {location.longitude.toFixed(2)}° · {condition?.label}
              </span>
            </span>
            <span className="tabular-nums">
              Open-Meteo · Cập nhật {weather.observedAt}
            </span>
          </div>
        </div>
      ) : null}

      {/* Fold-out City Picker Menu */}
      {isFoldOpen && (
        <div className="pt-3 border-t border-[#242D42] space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[11px] text-[#C084FC]">
              Chọn nhanh địa điểm hoặc tìm bất kỳ thành phố nào (Nam Kinh → Minh Đình · Dublin → Tara)
            </p>
          </div>

          {/* Preset Quick Buttons */}
          <div className="flex flex-wrap gap-1.5">
            {PRESET_LOCATIONS.map((preset) => {
              const active =
                Math.abs(preset.latitude - location.latitude) < 0.05 &&
                Math.abs(preset.longitude - location.longitude) < 0.05;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleSelectLocation(preset)}
                  className={`cyber-clip-btn px-3 py-1.5 font-sans text-xs font-medium border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#22D3EE] bg-[#1E1B2E]/85 text-[#22D3EE]'
                      : 'border-white/15 bg-[#1A1D24]/70 text-slate-300 hover:border-[#A855F7] hover:text-slate-50'
                  }`}
                >
                  {preset.displayName}
                </button>
              );
            })}
          </div>

          {/* Search Any City Worldwide */}
          <div className="space-y-2">
            <div className="relative">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nhập tên bất kỳ thành phố nào (VD: Minh Đình, Tara, Paris, Seoul, London...)"
                aria-label="Tìm kiếm thành phố bất kỳ để lấy thời tiết"
                className="w-full pl-9 pr-9 py-2 bg-[#14161B]/80 border border-white/18 focus:border-[#22D3EE] focus:outline-none font-sans text-xs text-slate-100 placeholder:text-slate-500"
              />
              {searching && (
                <Loader2
                  className="w-3.5 h-3.5 text-[#22D3EE] animate-spin absolute right-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
              )}
            </div>

            {searchError && <p className="font-sans text-xs text-[#FB7185]">{searchError}</p>}

            {searchResults.length > 0 && (
              <ul className="divide-y divide-white/10 border border-white/16 bg-[#14161B]/88 max-h-44 overflow-y-auto">
                {searchResults.map((resLoc) => (
                  <li key={resLoc.id}>
                    <button
                      type="button"
                      onClick={() => handleSelectLocation(resLoc)}
                      className="w-full px-3 py-2 flex items-center justify-between gap-3 text-left hover:bg-[#161229] transition-colors cursor-pointer"
                    >
                      <span className="font-display text-xs font-semibold text-slate-100">
                        {resLoc.displayName}
                      </span>
                      <span className="font-mono text-[11px] text-slate-400 truncate">
                        {resLoc.regionLabel}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}

            {!searching && searchQuery.trim().length >= 2 && searchResults.length === 0 && !searchError && (
              <p className="font-sans text-xs text-slate-400">
                Không tìm thấy thành phố phù hợp với “{searchQuery.trim()}”.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
