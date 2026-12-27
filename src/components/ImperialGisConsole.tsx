import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import {
  Building2,
  Compass,
  Cpu,
  Crown,
  Factory,
  GraduationCap,
  Layers,
  MapPin,
  Maximize2,
  Minimize2,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Shield,
  Sun,
  X,
} from 'lucide-react';
import {
  ChauId,
  HU_LINE_COORDS,
  IMPERIAL_PROVINCES_GEOJSON,
  NEIGHBOR_COUNTRIES_GEOJSON,
  NeighborCountryProps,
  ProvinceFeatureProps,
} from '../data/imperialGisGeo';
import {
  GisPoiCategory,
  IMPERIAL_CHAU_LIST,
  IMPERIAL_CITIES,
  IMPERIAL_GIS_POIS,
  ImperialChauInfo,
  ImperialCityMarker,
  ImperialGisPoi,
} from '../data/imperialGisData';

type MapModeId = 'street-light' | 'street-dark' | 'physical' | 'population';

interface LayerVisibility {
  chau: boolean;
  provinces: boolean;
  neighbors: boolean;
  sar: boolean;
  military: boolean;
  academy: boolean;
  industryEnergy: boolean;
  cities: boolean;
}

type SelectedItem =
  | { kind: 'poi'; data: ImperialGisPoi }
  | { kind: 'province'; data: ProvinceFeatureProps; chau: ImperialChauInfo }
  | { kind: 'chau'; data: ImperialChauInfo }
  | { kind: 'city'; data: ImperialCityMarker }
  | { kind: 'neighbor'; data: NeighborCountryProps };

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  coords: [number, number];
  zoom: number;
  normalized: string;
  selection: SelectedItem;
}

const DEFAULT_CENTER: [number, number] = [36.2, 105.0];
const DEFAULT_ZOOM = 4;

const BASEMAP_CONFIG: Record<
  MapModeId,
  {
    label: string;
    shortLabel: string;
    url: string;
    attribution: string;
    maxNativeZoom: number;
    isLight: boolean;
  }
> = {
  'street-light': {
    label: 'Đường phố (Sáng)',
    shortLabel: 'Phố · Sáng',
    url: 'https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png',
    attribution: '© OpenStreetMap · © CARTO (No-Labels) · Amethyst GIS Overlay',
    maxNativeZoom: 19,
    isLight: true,
  },
  'street-dark': {
    label: 'Đường phố (Đêm)',
    shortLabel: 'Phố · Đêm',
    url: 'https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png',
    attribution: '© OpenStreetMap · © CARTO (No-Labels) · Amethyst GIS Overlay',
    maxNativeZoom: 19,
    isLight: false,
  },
  physical: {
    label: 'Địa Lý',
    shortLabel: 'Địa Lý',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Shaded_Relief/MapServer/tile/{z}/{y}/{x}',
    attribution: '© Esri World Shaded Relief · Amethyst GIS Overlay',
    maxNativeZoom: 13,
    isLight: true,
  },
  population: {
    label: 'Phân bố dân sự',
    shortLabel: 'Dân sự',
    url: 'https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png',
    attribution: '© CARTO · Bản đồ Mật độ Dân số 9 Châu & Đường Hắc Hà – Đằng Xung',
    maxNativeZoom: 19,
    isLight: false,
  },
};

const POPULATION_BANDS = [
  { min: 900, color: '#E11D48', label: '> 900 người/km²' },
  { min: 500, color: '#F97316', label: '500 – 900' },
  { min: 250, color: '#EAB308', label: '250 – 500' },
  { min: 100, color: '#22C55E', label: '100 – 250' },
  { min: 15, color: '#0EA5E9', label: '15 – 100' },
  { min: 0, color: '#334155', label: '< 15 người/km²' },
];

function getDensityColor(densityPerKm2: number): string {
  for (const band of POPULATION_BANDS) {
    if (densityPerKm2 >= band.min) return band.color;
  }
  return '#334155';
}

function normalizeVietnamese(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase();
}

function formatCoord(lat: number, lng: number): string {
  const latDir = lat >= 0 ? 'N' : 'S';
  const lngDir = lng >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(4)}°${latDir}, ${Math.abs(lng).toFixed(4)}°${lngDir}`;
}

const NICE_SCALE_METERS = [
  200, 500, 1000, 2000, 5000, 10000, 20000, 50000, 100000, 200000, 500000, 1000000,
];

function computeMetricScale(map: L.Map): { label: string; widthPx: number } {
  const size = map.getSize();
  if (!size || size.x <= 0 || size.y <= 0) {
    return { label: '1000 km', widthPx: 110 };
  }
  const y = size.y / 2;
  const p1 = map.containerPointToLatLng(L.point(size.x / 2 - 60, y));
  const p2 = map.containerPointToLatLng(L.point(size.x / 2 + 60, y));
  const metersFor120Px = map.distance(p1, p2);
  if (!Number.isFinite(metersFor120Px) || metersFor120Px <= 0) {
    return { label: '1000 km', widthPx: 110 };
  }
  let chosen = NICE_SCALE_METERS[0];
  for (const m of NICE_SCALE_METERS) {
    if (m <= metersFor120Px * 1.15) {
      chosen = m;
    }
  }
  const widthPx = Math.max(46, Math.min(136, Math.round((chosen / metersFor120Px) * 120)));
  const label = chosen >= 1000 ? `${chosen / 1000} km` : `${chosen} m`;
  return { label, widthPx };
}

function getPoiMarkerHtml(category: GisPoiCategory, shortLabel: string, isSelected: boolean, isLight: boolean): string {
  let accent = '#C084FC';
  let bg = '#1A1428';
  let glyphSvg = '';

  switch (category) {
    case 'sar':
      accent = '#F59E0B';
      bg = '#241A09';
      glyphSvg =
        '<path d="M4 16L6 7l4 4 2-5 2 5 4-4 2 9H4z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>';
      break;
    case 'military':
      accent = '#FB7185';
      bg = '#281018';
      glyphSvg =
        '<path d="M12 3l7 3v5c0 4.5-3 7.8-7 9-4-1.2-7-4.5-7-9V6l7-3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 7v8M8.5 11h7" stroke="currentColor" stroke-width="1.5"/>';
      break;
    case 'academy':
      accent = '#22D3EE';
      bg = '#0C2129';
      glyphSvg =
        '<path d="M12 4L3 9l9 5 9-5-9-5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M6 11v5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-5" fill="none" stroke="currentColor" stroke-width="1.6"/>';
      break;
    case 'semiconductor':
      accent = '#38BDF8';
      bg = '#0B1D2E';
      glyphSvg =
        '<rect x="7" y="7" width="10" height="10" fill="none" stroke="currentColor" stroke-width="1.8"/><rect x="10" y="10" width="4" height="4" fill="currentColor"/><path d="M9 4v3M15 4v3M9 17v3M15 17v3M4 9h3M4 15h3M17 9h3M17 15h3" stroke="currentColor" stroke-width="1.5"/>';
      break;
    case 'solar':
      accent = '#FBBF24';
      bg = '#271D08';
      glyphSvg =
        '<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" stroke="currentColor" stroke-width="1.7"/>';
      break;
    case 'industrial':
      accent = '#C084FC';
      bg = '#1D122C';
      glyphSvg =
        '<path d="M3 20V10l5 3V10l5 3V6h5v14H3z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>';
      break;
  }

  const ringShadow = isSelected
    ? `0 0 0 2px #FFFFFF, 0 0 18px ${accent}`
    : `0 4px 12px rgba(0,0,0,0.65)`;

  const labelBg = isLight
    ? 'rgba(255,255,255,0.92)'
    : 'rgba(10,13,20,0.88)';
  const labelColor = isLight ? '#0F172A' : '#F1F5F9';

  return `
    <div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-50%);pointer-events:auto;">
      <div style="width:${isSelected ? 30 : 26}px;height:${isSelected ? 30 : 26}px;background:${bg};border:1.5px solid ${accent};color:${accent};display:flex;align-items:center;justify-content:center;box-shadow:${ringShadow};clip-path:polygon(4px 0,100% 0,100% calc(100% - 4px),calc(100% - 4px) 100%,0 100%,0 4px);transition:transform 140ms ease;">
        <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">${glyphSvg}</svg>
      </div>
      <span style="margin-top:2px;padding:1px 5px;background:${labelBg};border:1px solid ${accent}88;color:${labelColor};font-family:'JetBrains Mono',monospace;font-size:9.5px;font-weight:600;line-height:1.25;white-space:nowrap;letter-spacing:0.01em;box-shadow:0 2px 6px rgba(0,0,0,0.45);">
        ${shortLabel}
      </span>
    </div>
  `;
}

export const ImperialGisConsole: React.FC = () => {
  const mapWrapperRef = useRef<HTMLDivElement | null>(null);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const neighborLayerRef = useRef<L.LayerGroup | null>(null);
  const provinceLayerRef = useRef<L.LayerGroup | null>(null);
  const huLineLayerRef = useRef<L.LayerGroup | null>(null);
  const labelsLayerRef = useRef<L.LayerGroup | null>(null);
  const cityLayerRef = useRef<L.LayerGroup | null>(null);
  const poiLayerRef = useRef<L.LayerGroup | null>(null);

  const [mapMode, setMapMode] = useState<MapModeId>('street-dark');
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState<number>(DEFAULT_ZOOM);
  const [cursorCoords, setCursorCoords] = useState<[number, number]>(DEFAULT_CENTER);
  const [scaleReadout, setScaleReadout] = useState<{ label: string; widthPx: number }>({
    label: '1000 km',
    widthPx: 112,
  });
  const [activeChauFilter, setActiveChauFilter] = useState<ChauId | null>(null);
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>({
    kind: 'poi',
    data: IMPERIAL_GIS_POIS[0], // Minh Đình default focus card ready to inspect or dismiss
  });
  const [imageErrorId, setImageErrorId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [directoryTab, setDirectoryTab] = useState<'chau' | 'military' | 'strategic'>('chau');

  const [layers, setLayers] = useState<LayerVisibility>({
    chau: true,
    provinces: true,
    neighbors: true,
    sar: true,
    military: true,
    academy: true,
    industryEnergy: true,
    cities: true,
  });

  const chauById = useMemo(() => {
    const map = new Map<ChauId, ImperialChauInfo>();
    for (const c of IMPERIAL_CHAU_LIST) {
      map.set(c.id, c);
    }
    return map;
  }, []);

  // Build unified quick-search index
  const searchIndex = useMemo<SearchEntry[]>(() => {
    const items: SearchEntry[] = [];

    for (const chau of IMPERIAL_CHAU_LIST) {
      items.push({
        id: `chau-${chau.id}`,
        title: chau.name,
        subtitle: `${chau.provinces.join(', ')} · ${chau.militaryRegion}`,
        badge: 'CHÂU',
        coords: chau.center,
        zoom: chau.focusZoom,
        normalized: normalizeVietnamese(`${chau.name} ${chau.provinces.join(' ')} ${chau.militaryRegion} ${chau.capital}`),
        selection: { kind: 'chau', data: chau },
      });
    }

    for (const poi of IMPERIAL_GIS_POIS) {
      const badgeMap: Record<GisPoiCategory, string> = {
        sar: 'ĐẶC KHU',
        military: 'QUÂN KHU',
        academy: 'HỌC VIỆN',
        semiconductor: 'BÁN DẪN',
        solar: 'ĐIỆN MT',
        industrial: 'KCN',
      };
      items.push({
        id: `poi-${poi.id}`,
        title: poi.name,
        subtitle: `${poi.provinceName} · ${poi.categoryLabel}`,
        badge: badgeMap[poi.category],
        coords: poi.coords,
        zoom: poi.category === 'academy' || poi.category === 'semiconductor' || poi.category === 'solar' ? 12 : 8,
        normalized: normalizeVietnamese(`${poi.name} ${poi.shortLabel} ${poi.provinceName} ${poi.categoryLabel} ${poi.summary}`),
        selection: { kind: 'poi', data: poi },
      });
    }

    for (const feat of IMPERIAL_PROVINCES_GEOJSON.features) {
      const p = feat.properties;
      const chau = chauById.get(p.chauId)!;
      items.push({
        id: `prov-${p.id}`,
        title: `${p.name} (${chau.name})`,
        subtitle: `Thủ phủ: ${p.capital} · Dân số ${p.populationMillions} triệu`,
        badge: 'TỈNH',
        coords: p.labelCoord,
        zoom: 7,
        normalized: normalizeVietnamese(`${p.name} ${p.capital} ${chau.name}`),
        selection: { kind: 'province', data: p, chau },
      });
    }

    for (const city of IMPERIAL_CITIES) {
      const chauName = city.chauId ? chauById.get(city.chauId)?.name : city.neighborName;
      items.push({
        id: `city-${city.id}`,
        title: city.name,
        subtitle: `${chauName ?? ''} · ${city.role}`,
        badge: 'THÀNH PHỐ',
        coords: city.coords,
        zoom: 11,
        normalized: normalizeVietnamese(`${city.name} ${chauName ?? ''} ${city.role}`),
        selection: { kind: 'city', data: city },
      });
    }

    for (const feat of NEIGHBOR_COUNTRIES_GEOJSON.features) {
      const n = feat.properties;
      items.push({
        id: `neighbor-${n.id}`,
        title: n.name,
        subtitle: `${n.bloc} · Thủ đô: ${n.capital}`,
        badge: 'LÂN CẬN',
        coords: n.labelCoord,
        zoom: 5,
        normalized: normalizeVietnamese(`${n.name} ${n.shortLabel} ${n.capital} ${n.bloc}`),
        selection: { kind: 'neighbor', data: n },
      });
    }

    return items;
  }, [chauById]);

  const searchResults = useMemo(() => {
    const q = normalizeVietnamese(searchQuery.trim());
    if (!q) return [];
    return searchIndex.filter((entry) => entry.normalized.includes(q)).slice(0, 10);
  }, [searchQuery, searchIndex]);

  // Helper to fly to any target smoothly and select it
  const focusOnMap = useCallback(
    (coords: [number, number], targetZoom: number, item: SelectedItem, scrollToMap = false) => {
      const map = mapInstanceRef.current;
      setSelectedItem(item);
      setImageErrorId(null);

      // Ensure layer visibility for the item clicked from search or directory
      if (item.kind === 'poi') {
        setLayers((prev) => {
          const next = { ...prev };
          if (item.data.category === 'sar') next.sar = true;
          if (item.data.category === 'military') next.military = true;
          if (item.data.category === 'academy') next.academy = true;
          if (
            item.data.category === 'industrial' ||
            item.data.category === 'semiconductor' ||
            item.data.category === 'solar'
          ) {
            next.industryEnergy = true;
          }
          return next;
        });
      } else if (item.kind === 'city') {
        setLayers((prev) => ({ ...prev, cities: true }));
      } else if (item.kind === 'neighbor') {
        setLayers((prev) => ({ ...prev, neighbors: true }));
      }

      if (scrollToMap && mapWrapperRef.current && !isFullscreen) {
        mapWrapperRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (map) {
        map.flyTo(coords, Math.max(4, Math.min(16, targetZoom)), {
          duration: 0.9,
          easeLinearity: 0.25,
        });
      }
    },
    [isFullscreen]
  );

  // Initialize Leaflet map once
  useEffect(() => {
    const container = mapContainerRef.current;
    if (!container || mapInstanceRef.current) return;

    const map = L.map(container, {
      center: DEFAULT_CENTER,
      zoom: DEFAULT_ZOOM,
      minZoom: 4,
      maxZoom: 16,
      zoomControl: false,
      attributionControl: false,
      preferCanvas: true,
      maxBounds: [
        [4, 52],
        [66, 160],
      ],
      maxBoundsViscosity: 0.75,
    });

    // Dedicated z-index panes so polygons never cover interactive markers
    map.createPane('neighborsPane');
    map.getPane('neighborsPane')!.style.zIndex = '250';
    map.createPane('provincesPane');
    map.getPane('provincesPane')!.style.zIndex = '320';
    map.createPane('huLinePane');
    map.getPane('huLinePane')!.style.zIndex = '360';
    map.createPane('labelsPane');
    map.getPane('labelsPane')!.style.zIndex = '430';
    map.getPane('labelsPane')!.style.pointerEvents = 'none';
    map.createPane('citiesPane');
    map.getPane('citiesPane')!.style.zIndex = '500';
    map.createPane('poisPane');
    map.getPane('poisPane')!.style.zIndex = '620';

    neighborLayerRef.current = L.layerGroup().addTo(map);
    provinceLayerRef.current = L.layerGroup().addTo(map);
    huLineLayerRef.current = L.layerGroup().addTo(map);
    labelsLayerRef.current = L.layerGroup().addTo(map);
    cityLayerRef.current = L.layerGroup().addTo(map);
    poiLayerRef.current = L.layerGroup().addTo(map);

    const updateReadouts = () => {
      setZoomLevel(map.getZoom());
      setScaleReadout(computeMetricScale(map));
    };

    map.on('zoomend', updateReadouts);
    map.on('moveend', updateReadouts);
    map.on('mousemove', (e: L.LeafletMouseEvent) => {
      setCursorCoords([e.latlng.lat, e.latlng.lng]);
    });

    mapInstanceRef.current = map;
    updateReadouts();

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      tileLayerRef.current = null;
      neighborLayerRef.current = null;
      provinceLayerRef.current = null;
      huLineLayerRef.current = null;
      labelsLayerRef.current = null;
      cityLayerRef.current = null;
      poiLayerRef.current = null;
    };
  }, []);

  // Swap basemap tiles when mapMode changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    const cfg = BASEMAP_CONFIG[mapMode];
    const nextTile = L.tileLayer(cfg.url, {
      maxZoom: 16,
      maxNativeZoom: cfg.maxNativeZoom,
      minZoom: 4,
      crossOrigin: true,
    });
    nextTile.addTo(map);
    tileLayerRef.current = nextTile;
  }, [mapMode]);

  // Handle fullscreen toggle & Escape key + invalidateSize
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;
    const timer = window.setTimeout(() => {
      map.invalidateSize();
      setScaleReadout(computeMetricScale(map));
    }, 80);
    return () => window.clearTimeout(timer);
  }, [isFullscreen]);

  // Render Neighbor Countries GeoJSON + Country Labels
  useEffect(() => {
    const group = neighborLayerRef.current;
    if (!group) return;
    group.clearLayers();
    if (!layers.neighbors) return;

    const isLight = BASEMAP_CONFIG[mapMode].isLight;

    const geoLayer = L.geoJSON(NEIGHBOR_COUNTRIES_GEOJSON as unknown as GeoJSON.GeoJsonObject, {
      pane: 'neighborsPane',
      style: (feature) => {
        const props = feature?.properties as NeighborCountryProps | undefined;
        const isJapanOrTakasogo =
          props?.id === 'neighbor-japan' || props?.isJapaneseTerritory;
        const isUssr = props?.id === 'neighbor-ussr';
        const isKorea = props?.id === 'neighbor-korea';

        let fillColor = isLight ? '#CBD5E1' : '#1E2534';
        if (isJapanOrTakasogo) fillColor = isLight ? '#F43F5E' : '#881337';
        else if (isUssr) fillColor = isLight ? '#94A3B8' : '#262030';
        else if (isKorea) fillColor = isLight ? '#38BDF8' : '#0C364A';

        return {
          color: isLight ? '#64748B' : '#475569',
          weight: props?.isJapaneseTerritory ? 1.4 : 1,
          dashArray: '4 4',
          fillColor,
          fillOpacity:
            mapMode === 'population'
              ? 0.14
              : isJapanOrTakasogo
              ? isLight
                ? 0.24
                : 0.28
              : isLight
              ? 0.22
              : 0.24,
        };
      },
      onEachFeature: (feature, layer) => {
        const props = feature.properties as NeighborCountryProps;
        layer.on('click', () => {
          setSelectedItem({ kind: 'neighbor', data: props });
          setImageErrorId(null);
        });
      },
    });
    geoLayer.addTo(group);

    // Neighbor country text labels
    for (const feat of NEIGHBOR_COUNTRIES_GEOJSON.features) {
      const props = feat.properties;
      const isHighlight = props.isJapaneseTerritory || props.id === 'neighbor-japan' || props.id === 'neighbor-ussr' || props.id === 'neighbor-korea';
      const color = props.isJapaneseTerritory
        ? isLight
          ? '#BE123C'
          : '#FDA4AF'
        : isLight
        ? '#334155'
        : '#94A3B8';

      const icon = L.divIcon({
        className: 'gis-div-label',
        html: `<div style="transform:translate(-50%,-50%);white-space:nowrap;font-family:'Chakra Petch',sans-serif;font-size:${
          isHighlight ? (zoomLevel >= 5 ? 11.5 : 10.5) : 9.5
        }px;font-weight:700;letter-spacing:0.12em;color:${color};text-transform:uppercase;text-shadow:${
          isLight
            ? '0 1px 3px rgba(255,255,255,0.95), 0 0 6px rgba(255,255,255,0.9)'
            : '0 1px 4px rgba(0,0,0,0.95), 0 0 8px rgba(0,0,0,0.9)'
        };pointer-events:none;">${props.shortLabel}</div>`,
        iconSize: [0, 0],
      });
      L.marker(props.labelCoord, { icon, interactive: false, pane: 'labelsPane' }).addTo(group);
    }
  }, [layers.neighbors, mapMode, zoomLevel]);

  // Render 9 Châu & Provincial Borders + Population Choropleth + Hu Line
  useEffect(() => {
    const group = provinceLayerRef.current;
    const huGroup = huLineLayerRef.current;
    const labelsGroup = labelsLayerRef.current;
    if (!group || !huGroup || !labelsGroup) return;

    group.clearLayers();
    huGroup.clearLayers();
    labelsGroup.clearLayers();

    const isLight = BASEMAP_CONFIG[mapMode].isLight;
    const isPopulation = mapMode === 'population';
    const selectedProvId =
      selectedItem?.kind === 'province' ? selectedItem.data.id : null;

    if (layers.chau || layers.provinces || isPopulation) {
      const geoLayer = L.geoJSON(IMPERIAL_PROVINCES_GEOJSON as unknown as GeoJSON.GeoJsonObject, {
        pane: 'provincesPane',
        style: (feature) => {
          const props = feature?.properties as ProvinceFeatureProps;
          const chau = chauById.get(props.chauId)!;
          const isFilteredOut = Boolean(activeChauFilter && activeChauFilter !== props.chauId);
          const isSelectedProv = selectedProvId === props.id;

          let fillColor = isLight ? chau.lightFill : chau.darkFill;
          let fillOpacity = layers.chau
            ? mapMode === 'physical'
              ? 0.22
              : isLight
              ? 0.24
              : 0.26
            : 0.04;

          if (isPopulation) {
            fillColor = getDensityColor(props.densityPerKm2);
            fillOpacity = 0.62;
          }

          if (isFilteredOut) {
            fillOpacity = 0.05;
          } else if (isSelectedProv) {
            fillOpacity = Math.min(0.75, fillOpacity + 0.2);
          }

          return {
            color: isSelectedProv
              ? '#FFFFFF'
              : layers.provinces
              ? isPopulation
                ? 'rgba(15,23,42,0.72)'
                : isLight
                ? 'rgba(15,23,42,0.52)'
                : chau.strokeColor
              : 'transparent',
            weight: isSelectedProv ? 2.2 : layers.provinces ? (zoomLevel >= 6 ? 1.4 : 1.0) : 0,
            opacity: isFilteredOut ? 0.2 : 0.85,
            fillColor,
            fillOpacity,
          };
        },
        onEachFeature: (feature, layer) => {
          const props = feature.properties as ProvinceFeatureProps;
          const chau = chauById.get(props.chauId)!;
          layer.on('click', () => {
            setSelectedItem({ kind: 'province', data: props, chau });
            setImageErrorId(null);
          });
          layer.on('mouseover', () => {
            if (layer instanceof L.Path) {
              layer.setStyle({ weight: 2.2 });
            }
          });
          layer.on('mouseout', () => {
            geoLayer.resetStyle(layer);
          });
        },
      });
      geoLayer.addTo(group);
    }

    // Hu Line in Population Distribution mode
    if (isPopulation) {
      L.polyline(HU_LINE_COORDS, {
        pane: 'huLinePane',
        color: '#22D3EE',
        weight: 2.5,
        dashArray: '8 6',
        opacity: 0.95,
      }).addTo(huGroup);

      const huLabel = L.divIcon({
        className: 'gis-div-label',
        html: `<div style="transform:translate(-50%,-50%) rotate(-38deg);white-space:nowrap;padding:2px 6px;background:rgba(7,9,15,0.88);border:1px solid #22D3EE;color:#22D3EE;font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:700;letter-spacing:0.06em;">ĐƯỜNG HẮC HÀ – ĐẰNG XUNG (94% DÂN SỐ ĐÔNG NAM)</div>`,
        iconSize: [0, 0],
      });
      L.marker([37.5, 108.8], { icon: huLabel, interactive: false, pane: 'labelsPane' }).addTo(huGroup);
    }

    // 9 Châu Labels (always visible when Châu layer is active and zoom <= 8)
    if (layers.chau && zoomLevel <= 8) {
      for (const chau of IMPERIAL_CHAU_LIST) {
        const isFilteredOut = Boolean(activeChauFilter && activeChauFilter !== chau.id);
        const bg = isLight ? 'rgba(255,255,255,0.86)' : 'rgba(9,12,20,0.84)';
        const textColor = isLight ? chau.lightFill : chau.strokeColor;
        const icon = L.divIcon({
          className: 'gis-div-label',
          html: `<div style="transform:translate(-50%,-50%);white-space:nowrap;padding:2px 7px;background:${bg};border:1px solid ${textColor};color:${textColor};font-family:'Chakra Petch',sans-serif;font-size:${
            zoomLevel >= 6 ? 13 : 11.5
          }px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;opacity:${
            isFilteredOut ? 0.25 : 0.96
          };box-shadow:0 2px 8px rgba(0,0,0,0.42);pointer-events:none;">${chau.name}</div>`,
          iconSize: [0, 0],
        });
        L.marker(chau.center, { icon, interactive: false, pane: 'labelsPane' }).addTo(labelsGroup);
      }
    }

    // Province Labels appear cleanly at zoom >= 6
    if (layers.provinces && zoomLevel >= 6 && zoomLevel <= 11) {
      for (const feat of IMPERIAL_PROVINCES_GEOJSON.features) {
        const p = feat.properties;
        const isFilteredOut = Boolean(activeChauFilter && activeChauFilter !== p.chauId);
        const textColor = isLight ? '#1E293B' : '#CBD5E1';
        const densityTag = isPopulation ? ` (${p.densityPerKm2}/km²)` : '';
        const icon = L.divIcon({
          className: 'gis-div-label',
          html: `<div style="transform:translate(-50%,-50%);white-space:nowrap;font-family:'Plus Jakarta Sans',sans-serif;font-size:10.5px;font-weight:600;color:${textColor};opacity:${
            isFilteredOut ? 0.2 : 0.9
          };text-shadow:${
            isLight
              ? '0 1px 2px rgba(255,255,255,0.95)'
              : '0 1px 3px rgba(0,0,0,0.95), 0 0 6px rgba(0,0,0,0.9)'
          };pointer-events:none;">${p.name}${densityTag}</div>`,
          iconSize: [0, 0],
        });
        L.marker(p.labelCoord, { icon, interactive: false, pane: 'labelsPane' }).addTo(labelsGroup);
      }
    }
  }, [layers.chau, layers.provinces, mapMode, zoomLevel, activeChauFilter, selectedItem, chauById]);

  // Render Tiered Cities
  useEffect(() => {
    const group = cityLayerRef.current;
    if (!group) return;
    group.clearLayers();
    if (!layers.cities) return;

    const isLight = BASEMAP_CONFIG[mapMode].isLight;
    const selectedCityId = selectedItem?.kind === 'city' ? selectedItem.data.id : null;

    for (const city of IMPERIAL_CITIES) {
      if (city.tier === 2 && zoomLevel < 5) continue;
      if (city.tier === 3 && zoomLevel < 6) continue;
      if (activeChauFilter && city.chauId && city.chauId !== activeChauFilter) continue;

      const isSelected = selectedCityId === city.id;
      const dotSize = city.tier === 1 ? 8 : city.tier === 2 ? 6 : 5;
      const dotColor = city.tier === 1 ? '#F8FAFC' : city.tier === 2 ? '#CBD5E1' : '#94A3B8';
      const borderColor = city.tier === 1 ? '#A855F7' : isLight ? '#334155' : '#0F172A';
      const labelColor = isLight ? '#0F172A' : '#E2E8F0';
      const shadow = isLight
        ? '0 1px 2px rgba(255,255,255,0.96)'
        : '0 1px 3px rgba(0,0,0,0.95)';

      const icon = L.divIcon({
        className: 'gis-div-marker',
        html: `<div style="display:flex;align-items:center;gap:4px;transform:translate(-4px,-50%);pointer-events:auto;cursor:pointer;">
          <span style="width:${dotSize}px;height:${dotSize}px;background:${isSelected ? '#22D3EE' : dotColor};border:1.5px solid ${
            isSelected ? '#FFFFFF' : borderColor
          };display:inline-block;flex-shrink:0;box-shadow:0 0 6px rgba(0,0,0,0.6);"></span>
          <span style="white-space:nowrap;font-family:'Plus Jakarta Sans',sans-serif;font-size:${
            city.tier === 1 ? 11 : 10
          }px;font-weight:${city.tier === 1 ? 700 : 600};color:${
            isSelected ? '#22D3EE' : labelColor
          };text-shadow:${shadow};">${city.name}</span>
        </div>`,
        iconSize: [0, 0],
      });

      const marker = L.marker(city.coords, { icon, pane: 'citiesPane' });
      marker.on('click', () => {
        setSelectedItem({ kind: 'city', data: city });
        setImageErrorId(null);
      });
      marker.addTo(group);
    }
  }, [layers.cities, mapMode, zoomLevel, activeChauFilter, selectedItem]);

  // Render Interactive POI Markers (SARs, Military Regions, Academies, SK Hynix, Gobi CSP, Industrial Parks)
  useEffect(() => {
    const group = poiLayerRef.current;
    if (!group) return;
    group.clearLayers();

    const isLight = BASEMAP_CONFIG[mapMode].isLight;
    const selectedPoiId = selectedItem?.kind === 'poi' ? selectedItem.data.id : null;

    for (const poi of IMPERIAL_GIS_POIS) {
      if (poi.category === 'sar' && !layers.sar) continue;
      if (poi.category === 'military' && !layers.military) continue;
      if (poi.category === 'academy' && !layers.academy) continue;
      if (
        (poi.category === 'industrial' ||
          poi.category === 'semiconductor' ||
          poi.category === 'solar') &&
        !layers.industryEnergy
      ) {
        continue;
      }

      if (activeChauFilter && poi.chauId !== activeChauFilter) continue;

      const isSelected = selectedPoiId === poi.id;
      const minZ = poi.minZoomVisible ?? 4;
      if (!isSelected && zoomLevel < minZ) continue;

      const icon = L.divIcon({
        className: 'gis-div-marker',
        html: getPoiMarkerHtml(poi.category, poi.shortLabel, isSelected, isLight),
        iconSize: [0, 0],
      });

      const marker = L.marker(poi.coords, {
        icon,
        pane: 'poisPane',
        zIndexOffset: isSelected ? 1000 : poi.category === 'sar' ? 400 : 200,
      });

      marker.on('click', () => {
        setSelectedItem({ kind: 'poi', data: poi });
        setImageErrorId(null);
      });
      marker.addTo(group);
    }
  }, [
    layers.sar,
    layers.military,
    layers.academy,
    layers.industryEnergy,
    mapMode,
    zoomLevel,
    activeChauFilter,
    selectedItem,
  ]);

  const handleZoomIn = () => mapInstanceRef.current?.zoomIn();
  const handleZoomOut = () => mapInstanceRef.current?.zoomOut();
  const handleResetView = () => {
    setActiveChauFilter(null);
    mapInstanceRef.current?.flyTo(DEFAULT_CENTER, DEFAULT_ZOOM, { duration: 0.8 });
  };

  const toggleLayer = (key: keyof LayerVisibility) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const militaryPois = useMemo(
    () => IMPERIAL_GIS_POIS.filter((p) => p.category === 'military'),
    []
  );
  const strategicPois = useMemo(
    () => IMPERIAL_GIS_POIS.filter((p) => p.category !== 'military'),
    []
  );

  const selectedChauObj =
    selectedItem?.kind === 'poi' ? chauById.get(selectedItem.data.chauId) : undefined;

  return (
    <div className="space-y-6">
      {/* Main Interactive GIS Stage (Supports Fullscreen Expansion) */}
      <div
        ref={mapWrapperRef}
        className={
          isFullscreen
            ? 'fixed inset-0 z-50 bg-[#07090F] flex flex-col'
            : 'border border-[#2A3348] bg-[#0B0E17] flex flex-col'
        }
      >
        {/* Top GIS Toolbar: 4 Modes + Quick Search + Fullscreen */}
        <div className="border-b border-[#242D42] bg-[#101420] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
          {/* 4 Map Modes */}
          <div
            className="flex flex-wrap items-center gap-1"
            role="tablist"
            aria-label="Chọn chế độ hiển thị bản đồ GIS"
          >
            {(Object.keys(BASEMAP_CONFIG) as MapModeId[]).map((modeId) => {
              const active = mapMode === modeId;
              const cfg = BASEMAP_CONFIG[modeId];
              return (
                <button
                  key={modeId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMapMode(modeId)}
                  className={`px-2.5 py-1.5 font-display text-xs font-semibold border transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'border-[#22D3EE] bg-[#132938] text-[#E0F2FE]'
                      : 'border-[#263044] bg-[#151A28] text-slate-300 hover:border-[#A855F7] hover:text-slate-50'
                  }`}
                >
                  {cfg.label}
                </button>
              );
            })}
          </div>

          {/* Quick Search + Fullscreen Toggle */}
          <div className="flex items-center gap-2 flex-1 sm:flex-initial justify-end min-w-[240px]">
            <div className="relative flex-1 sm:w-72">
              <Search
                className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
                placeholder="Tìm 9 Châu, tỉnh, Quân khu, SK Hynix, Gobi..."
                aria-label="Tìm nhanh địa danh, châu, tỉnh, quân khu, học viện hoặc khu công nghiệp"
                className="w-full pl-8 pr-7 py-1.5 bg-[#090C14] border border-[#2B354B] focus:border-[#22D3EE] focus:outline-none font-sans text-xs text-slate-100 placeholder:text-slate-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-100 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 top-[calc(100%+4px)] z-[1100] bg-[#121622] border border-[#35405A] shadow-[0_18px_42px_rgba(0,0,0,0.85)] max-h-72 overflow-y-auto divide-y divide-[#1E2638]">
                  {searchResults.length === 0 ? (
                    <p className="px-3 py-2.5 font-sans text-xs text-slate-400">
                      Không tìm thấy địa danh phù hợp.
                    </p>
                  ) : (
                    searchResults.map((entry) => (
                      <button
                        key={entry.id}
                        type="button"
                        onMouseDown={(e) => {
                          e.preventDefault();
                          setSearchQuery(entry.title);
                          setSearchFocused(false);
                          focusOnMap(entry.coords, entry.zoom, entry.selection);
                        }}
                        className="w-full text-left px-3 py-2 hover:bg-[#1D2436] transition-colors flex items-start justify-between gap-2 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="font-display text-xs font-semibold text-slate-100 truncate">
                            {entry.title}
                          </p>
                          <p className="font-sans text-[11px] text-slate-400 truncate mt-0.5">
                            {entry.subtitle}
                          </p>
                        </div>
                        <span className="font-mono text-[10px] font-semibold px-1.5 py-0.5 border border-[#334155] bg-[#0B0E17] text-[#22D3EE] shrink-0">
                          {entry.badge}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setIsFullscreen((v) => !v)}
              title={isFullscreen ? 'Thu nhỏ bản đồ (Esc)' : 'Mở bản đồ toàn màn hình'}
              className="cyber-clip-btn inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#A855F7] bg-[#211A33] hover:bg-[#9333EA] font-display text-xs font-semibold text-[#FAF5FF] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isFullscreen ? (
                <>
                  <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Thu nhỏ</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Toàn màn hình</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Independent Layer Toggle Strip */}
        <div className="border-b border-[#1E2638] bg-[#0C101A] px-3.5 py-2 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400 mr-1">
            <Layers className="w-3.5 h-3.5 text-[#C084FC]" aria-hidden="true" />
            <span>Lớp GIS:</span>
          </span>

          {(
            [
              { key: 'chau', label: '9 Châu', accent: 'border-[#A855F7] text-[#E9D5FF] bg-[#231836]' },
              { key: 'provinces', label: 'Biên giới tỉnh', accent: 'border-[#60A5FA] text-[#DBEAFE] bg-[#132238]' },
              { key: 'neighbors', label: 'Quốc gia lân cận', accent: 'border-[#94A3B8] text-slate-200 bg-[#1B2333]' },
              { key: 'sar', label: '3 Đặc khu', accent: 'border-[#F59E0B] text-[#FEF3C7] bg-[#2B1F0B]' },
              { key: 'military', label: '10 Quân khu', accent: 'border-[#FB7185] text-[#FFE4E6] bg-[#2C121B]' },
              { key: 'academy', label: 'Học viện', accent: 'border-[#22D3EE] text-[#CFFAFE] bg-[#0E2833]' },
              { key: 'industryEnergy', label: 'Công nghiệp · Chip · Điện MT', accent: 'border-[#FBBF24] text-[#FEF9C3] bg-[#28210B]' },
              { key: 'cities', label: 'Thành phố', accent: 'border-[#34D399] text-[#D1FAE5] bg-[#0F2921]' },
            ] as const
          ).map((item) => {
            const active = layers[item.key];
            return (
              <button
                key={item.key}
                type="button"
                aria-pressed={active}
                onClick={() => toggleLayer(item.key)}
                className={`px-2 py-1 border font-mono text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? item.accent
                    : 'border-[#222B3E] bg-[#0B0E17] text-slate-500 hover:text-slate-300 hover:border-[#3A4660]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          {activeChauFilter && (
            <button
              type="button"
              onClick={() => setActiveChauFilter(null)}
              className="ml-auto px-2 py-1 border border-[#22D3EE] bg-[#102736] font-mono text-[11px] text-[#22D3EE] hover:bg-[#16364A] cursor-pointer"
            >
              Đang lọc: {chauById.get(activeChauFilter)?.name} ×
            </button>
          )}
        </div>

        {/* Interactive Leaflet Map Canvas + Overlaid Pop-up Inspector Card + HUD */}
        <div
          className={`relative w-full overflow-hidden ${
            isFullscreen ? 'flex-1 min-h-0' : 'h-[580px] sm:h-[640px] lg:h-[680px]'
          }`}
        >
          <div
            ref={mapContainerRef}
            className="imperial-gis-map w-full h-full bg-[#090D16]"
            aria-label="Bản đồ hành chính và GIS tương tác Đế quốc Trung Hoa"
          />

          {/* Top-Left Population Density Legend (Only in Population Mode) */}
          {mapMode === 'population' && (
            <div className="absolute top-3 left-3 z-[800] bg-[#0D111C]/95 border border-[#2C374F] p-3 w-56 shadow-[0_12px_32px_rgba(0,0,0,0.7)]">
              <p className="font-display text-xs font-semibold text-slate-100">
                Mật độ Dân cư (người/km²)
              </p>
              <p className="font-mono text-[10px] text-[#22D3EE] mt-0.5">
                Phân hóa Đông Nam / Tây Bắc Đường Hắc Hà – Đằng Xung
              </p>
              <div className="mt-2.5 space-y-1.5">
                {POPULATION_BANDS.map((band) => (
                  <div key={band.label} className="flex items-center gap-2 font-mono text-[10.5px] text-slate-200 tabular-nums">
                    <span
                      className="w-3.5 h-2.5 inline-block border border-white/20 shrink-0"
                      style={{ backgroundColor: band.color }}
                    />
                    <span>{band.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Top-Right Compact Legend (Icon Key) when no popup covers or below zoom */}
          <div className="hidden md:flex absolute bottom-12 left-3 z-[780] bg-[#0D111C]/92 border border-[#2A3348] px-2.5 py-1.5 items-center gap-3 font-mono text-[10px] text-slate-300">
            <span className="inline-flex items-center gap-1">
              <Crown className="w-3 h-3 text-[#F59E0B]" aria-hidden="true" /> Đặc khu
            </span>
            <span className="inline-flex items-center gap-1">
              <Shield className="w-3 h-3 text-[#FB7185]" aria-hidden="true" /> Quân khu
            </span>
            <span className="inline-flex items-center gap-1">
              <GraduationCap className="w-3 h-3 text-[#22D3EE]" aria-hidden="true" /> Học viện
            </span>
            <span className="inline-flex items-center gap-1">
              <Cpu className="w-3 h-3 text-[#38BDF8]" aria-hidden="true" /> Chip SK Hynix
            </span>
            <span className="inline-flex items-center gap-1">
              <Sun className="w-3 h-3 text-[#FBBF24]" aria-hidden="true" /> Điện MT Gobi
            </span>
            <span className="inline-flex items-center gap-1">
              <Factory className="w-3 h-3 text-[#C084FC]" aria-hidden="true" /> KCN
            </span>
          </div>

          {/* Right Overlaid Inspection Pop-up Card (with Photos for Academies/SARs) */}
          {selectedItem && (
            <aside
              role="region"
              aria-label="Thông tin chi tiết địa điểm đã chọn"
              className="absolute top-3 right-3 z-[850] w-[calc(100%-1.5rem)] sm:w-[360px] max-h-[calc(100%-4.5rem)] overflow-y-auto bg-[#101420]/96 border border-[#3A4662] shadow-[0_20px_54px_rgba(0,0,0,0.85)]"
            >
              {/* Header */}
              <div className="px-4 py-3 border-b border-[#242D42] flex items-start justify-between gap-2 bg-[#141928]">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-[#22D3EE] uppercase">
                    {selectedItem.kind === 'poi'
                      ? selectedItem.data.categoryLabel
                      : selectedItem.kind === 'province'
                      ? `Tỉnh trực thuộc · ${selectedItem.chau.name}`
                      : selectedItem.kind === 'chau'
                      ? `Đơn vị Hành chính Cấp 1 · Châu ${selectedItem.data.index}/09`
                      : selectedItem.kind === 'city'
                      ? 'Đô thị & Trung tâm Dân cư'
                      : `Quốc gia / Vùng lãnh thổ Lân cận · ${selectedItem.data.bloc}`}
                  </p>
                  <h3 className="font-display text-sm sm:text-base font-bold text-slate-50 leading-snug mt-0.5">
                    {selectedItem.data.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedItem(null)}
                  aria-label="Đóng khung chi tiết"
                  className="p-1 text-slate-400 hover:text-slate-100 border border-[#2C364E] bg-[#0B0E17] shrink-0 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              {/* Photo Banner when POI has an attached image (Academies, Spacetrek, Wuhan Robotics, Minh Đình) */}
              {selectedItem.kind === 'poi' &&
                selectedItem.data.imageUrl &&
                imageErrorId !== selectedItem.data.id && (
                  <div className="relative border-b border-[#242D42] bg-[#090C14]">
                    <img
                      src={selectedItem.data.imageUrl}
                      alt={selectedItem.data.imageAlt ?? selectedItem.data.name}
                      referrerPolicy="no-referrer"
                      onError={() => setImageErrorId(selectedItem.data.id)}
                      className="w-full h-44 object-cover"
                    />
                    <span className="absolute bottom-2 left-2 px-2 py-0.5 bg-[#090C14]/88 border border-white/15 font-mono text-[10px] text-slate-200">
                      Ảnh tư liệu thực địa · Công khai
                    </span>
                  </div>
                )}

              {/* Body Details */}
              <div className="p-4 space-y-3.5">
                {selectedItem.kind === 'poi' && (
                  <>
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-slate-400">
                      <span>{selectedItem.data.provinceName}</span>
                      <span className="tabular-nums text-[#C084FC]">
                        {formatCoord(selectedItem.data.coords[0], selectedItem.data.coords[1])}
                      </span>
                    </div>

                    <p className="font-sans text-xs leading-relaxed text-slate-200">
                      {selectedItem.data.summary}
                    </p>

                    <dl className="grid grid-cols-2 gap-2">
                      {selectedItem.data.specs.map((sp) => (
                        <div
                          key={sp.label}
                          className="border border-[#232C40] bg-[#0B0F1A] px-2.5 py-2"
                        >
                          <dt className="font-mono text-[10px] text-slate-400">{sp.label}</dt>
                          <dd className="font-sans text-xs font-semibold text-slate-100 mt-0.5 leading-snug">
                            {sp.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {selectedItem.data.highlights.length > 0 && (
                      <ul className="space-y-1.5 border-t border-[#222B3E] pt-3">
                        {selectedItem.data.highlights.map((hl) => (
                          <li
                            key={hl}
                            className="font-sans text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-[#22D3EE] font-mono mt-0.5">▸</span>
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#222B3E]">
                      <button
                        type="button"
                        onClick={() =>
                          mapInstanceRef.current?.flyTo(selectedItem.data.coords, 14, { duration: 0.9 })
                        }
                        className="px-2.5 py-1.5 border border-[#22D3EE] bg-[#102633] hover:bg-[#16394D] font-mono text-[11px] font-semibold text-[#E0F2FE] cursor-pointer"
                      >
                        Phóng 2 km
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          mapInstanceRef.current?.flyTo(selectedItem.data.coords, 16, { duration: 0.9 })
                        }
                        className="px-2.5 py-1.5 border border-[#A855F7] bg-[#211834] hover:bg-[#312152] font-mono text-[11px] font-semibold text-[#F3E8FF] cursor-pointer"
                      >
                        Phóng 500 m
                      </button>
                      {selectedChauObj && (
                        <button
                          type="button"
                          onClick={() => {
                            setActiveChauFilter(selectedChauObj.id);
                            mapInstanceRef.current?.flyTo(
                              selectedChauObj.center,
                              selectedChauObj.focusZoom,
                              { duration: 0.85 }
                            );
                          }}
                          className="ml-auto px-2 py-1.5 border border-[#2C364E] bg-[#141926] hover:border-slate-400 font-mono text-[10.5px] text-slate-300 cursor-pointer"
                        >
                          Xem {selectedChauObj.name}
                        </button>
                      )}
                    </div>
                  </>
                )}

                {selectedItem.kind === 'province' && (
                  <>
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                      <span>Thủ phủ: {selectedItem.data.capital}</span>
                      <span className="tabular-nums text-[#C084FC]">
                        {formatCoord(selectedItem.data.labelCoord[0], selectedItem.data.labelCoord[1])}
                      </span>
                    </div>
                    <p className="font-sans text-xs leading-relaxed text-slate-200">
                      {selectedItem.data.note}
                    </p>
                    <dl className="grid grid-cols-2 gap-2">
                      <div className="border border-[#232C40] bg-[#0B0F1A] px-2.5 py-2">
                        <dt className="font-mono text-[10px] text-slate-400">Châu chủ quản</dt>
                        <dd className="font-sans text-xs font-semibold text-slate-100 mt-0.5">
                          {selectedItem.chau.name}
                        </dd>
                      </div>
                      <div className="border border-[#232C40] bg-[#0B0F1A] px-2.5 py-2">
                        <dt className="font-mono text-[10px] text-slate-400">Quân khu</dt>
                        <dd className="font-sans text-xs font-semibold text-[#FDA4AF] mt-0.5">
                          {selectedItem.chau.militaryRegion}
                        </dd>
                      </div>
                      <div className="border border-[#232C40] bg-[#0B0F1A] px-2.5 py-2">
                        <dt className="font-mono text-[10px] text-slate-400">Dân số ước tính</dt>
                        <dd className="font-mono text-xs font-semibold text-slate-100 tabular-nums mt-0.5">
                          {selectedItem.data.populationMillions.toFixed(1)} triệu
                        </dd>
                      </div>
                      <div className="border border-[#232C40] bg-[#0B0F1A] px-2.5 py-2">
                        <dt className="font-mono text-[10px] text-slate-400">Mật độ dân cư</dt>
                        <dd className="font-mono text-xs font-semibold text-[#22D3EE] tabular-nums mt-0.5">
                          {selectedItem.data.densityPerKm2.toLocaleString('vi-VN')} người/km²
                        </dd>
                      </div>
                    </dl>
                    <div className="flex items-center gap-2 pt-2 border-t border-[#222B3E]">
                      <button
                        type="button"
                        onClick={() =>
                          mapInstanceRef.current?.flyTo(selectedItem.data.labelCoord, 8, { duration: 0.85 })
                        }
                        className="px-2.5 py-1.5 border border-[#22D3EE] bg-[#102633] font-mono text-[11px] text-[#E0F2FE] cursor-pointer"
                      >
                        Phóng cận tỉnh
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveChauFilter(selectedItem.chau.id)}
                        className="px-2.5 py-1.5 border border-[#A855F7] bg-[#211834] font-mono text-[11px] text-[#F3E8FF] cursor-pointer"
                      >
                        Lọc riêng {selectedItem.chau.name}
                      </button>
                    </div>
                  </>
                )}

                {selectedItem.kind === 'chau' && (
                  <>
                    <p className="font-sans text-xs leading-relaxed text-slate-200">
                      {selectedItem.data.summary}
                    </p>
                    <dl className="grid grid-cols-2 gap-2">
                      <div className="border border-[#232C40] bg-[#0B0F1A] px-2.5 py-2">
                        <dt className="font-mono text-[10px] text-slate-400">Thủ phủ Châu</dt>
                        <dd className="font-sans text-xs font-semibold text-slate-100 mt-0.5">
                          {selectedItem.data.capital}
                        </dd>
                      </div>
                      <div className="border border-[#232C40] bg-[#0B0F1A] px-2.5 py-2">
                        <dt className="font-mono text-[10px] text-slate-400">Tổng dân số</dt>
                        <dd className="font-mono text-xs font-semibold text-[#22D3EE] tabular-nums mt-0.5">
                          {selectedItem.data.populationMillions.toFixed(1)} triệu
                        </dd>
                      </div>
                      <div className="col-span-2 border border-[#232C40] bg-[#0B0F1A] px-2.5 py-2">
                        <dt className="font-mono text-[10px] text-slate-400">Bộ Tư lệnh Quân khu</dt>
                        <dd className="font-sans text-xs font-semibold text-[#FDA4AF] mt-0.5">
                          {selectedItem.data.militaryRegion}
                        </dd>
                      </div>
                    </dl>
                    <div className="space-y-1.5">
                      <p className="font-mono text-[10px] text-slate-400 uppercase">
                        Các tỉnh &amp; đơn vị trực thuộc ({selectedItem.data.provinces.length})
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedItem.data.provinces.map((prov) => (
                          <span
                            key={prov}
                            className="px-2 py-0.5 border border-[#2E3850] bg-[#0B0E17] font-sans text-[11px] text-slate-200"
                          >
                            {prov}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {selectedItem.kind === 'city' && (
                  <>
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                      <span>
                        {selectedItem.data.chauId
                          ? chauById.get(selectedItem.data.chauId)?.name
                          : selectedItem.data.neighborName}
                      </span>
                      <span className="tabular-nums text-[#C084FC]">
                        {formatCoord(selectedItem.data.coords[0], selectedItem.data.coords[1])}
                      </span>
                    </div>
                    <p className="font-sans text-xs leading-relaxed text-slate-200">
                      {selectedItem.data.role}
                    </p>
                    <div className="border border-[#232C40] bg-[#0B0F1A] px-3 py-2 flex items-center justify-between">
                      <span className="font-mono text-[10px] text-slate-400">Quy mô Đô thị</span>
                      <span className="font-mono text-xs font-semibold text-[#34D399] tabular-nums">
                        {selectedItem.data.populationLabel}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          mapInstanceRef.current?.flyTo(selectedItem.data.coords, 13, { duration: 0.85 })
                        }
                        className="px-2.5 py-1.5 border border-[#22D3EE] bg-[#102633] font-mono text-[11px] text-[#E0F2FE] cursor-pointer"
                      >
                        Phóng 2 km
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          mapInstanceRef.current?.flyTo(selectedItem.data.coords, 16, { duration: 0.85 })
                        }
                        className="px-2.5 py-1.5 border border-[#A855F7] bg-[#211834] font-mono text-[11px] text-[#F3E8FF] cursor-pointer"
                      >
                        Phóng 500 m
                      </button>
                    </div>
                  </>
                )}

                {selectedItem.kind === 'neighbor' && (
                  <>
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-400">
                      <span>Thủ đô / Trung tâm: {selectedItem.data.capital}</span>
                      <span className="tabular-nums text-[#C084FC]">
                        {formatCoord(selectedItem.data.labelCoord[0], selectedItem.data.labelCoord[1])}
                      </span>
                    </div>
                    <p className="font-sans text-xs leading-relaxed text-slate-200">
                      {selectedItem.data.summary}
                    </p>
                    {selectedItem.data.isJapaneseTerritory && (
                      <div className="border border-[#E11D48]/60 bg-[#2A1018] px-3 py-2 font-mono text-[11px] text-[#FDA4AF]">
                        Chủ quyền giả định: Thuộc CHND Nhật (Đảo Takasogo), đối diện trực tiếp Nhung Châu qua eo biển.
                      </div>
                    )}
                  </>
                )}
              </div>
            </aside>
          )}

          {/* Bottom-Right Zoom & Reset Controls */}
          <div className="absolute bottom-12 right-3 z-[800] flex flex-col border border-[#2F3A52] bg-[#101420]/95 shadow-[0_10px_28px_rgba(0,0,0,0.75)]">
            <button
              type="button"
              onClick={handleZoomIn}
              aria-label="Phóng to bản đồ"
              title="Phóng to (đến 500 m)"
              className="w-8 h-8 inline-flex items-center justify-center text-slate-200 hover:bg-[#1E273B] hover:text-[#22D3EE] border-b border-[#242D42] cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleZoomOut}
              aria-label="Thu nhỏ bản đồ"
              title="Thu nhỏ (đến 1000 km)"
              className="w-8 h-8 inline-flex items-center justify-center text-slate-200 hover:bg-[#1E273B] hover:text-[#22D3EE] border-b border-[#242D42] cursor-pointer"
            >
              <Minus className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleResetView}
              aria-label="Về toàn cảnh 9 Châu"
              title="Về toàn cảnh 9 Châu (1000 km)"
              className="w-8 h-8 inline-flex items-center justify-center text-slate-200 hover:bg-[#1E273B] hover:text-[#C084FC] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Bottom Metric Scale Bar & Coordinate Telemetry HUD */}
          <div className="absolute bottom-0 inset-x-0 z-[800] bg-[#090C14]/92 border-t border-[#222B3E] px-3.5 py-1.5 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-slate-300">
            <div className="flex items-center gap-4">
              {/* Dynamic Metric Scale Bar (500 m ↔ 1000 km) */}
              <div className="flex items-center gap-2">
                <div
                  className="h-2.5 border-l-2 border-r-2 border-b-2 border-[#22D3EE] transition-all duration-150"
                  style={{ width: `${scaleReadout.widthPx}px` }}
                  aria-hidden="true"
                />
                <span className="font-semibold text-[#22D3EE] tabular-nums">
                  {scaleReadout.label}
                </span>
              </div>

              <span className="hidden sm:inline text-slate-500">|</span>

              <span className="inline-flex items-center gap-1.5 text-slate-300 tabular-nums">
                <Compass className="w-3.5 h-3.5 text-[#C084FC]" aria-hidden="true" />
                <span>{formatCoord(cursorCoords[0], cursorCoords[1])}</span>
              </span>

              <span className="hidden md:inline text-slate-500">|</span>

              <span className="hidden md:inline text-slate-400 tabular-nums">
                Mức Zoom: Z{zoomLevel}/16 (500 m – 1.000 km)
              </span>
            </div>

            <span className="text-[10px] text-slate-500 truncate max-w-full">
              {BASEMAP_CONFIG[mapMode].attribution}
            </span>
          </div>
        </div>
      </div>

      {/* Below-Map Interactive Reference Directory (9 Châu · 10 Quân khu · 3 Đặc khu & Hạ tầng) */}
      <div className="border border-[#242D42] bg-[#0D111C]/90">
        <div className="border-b border-[#242D42] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 bg-[#111624]">
          <div>
            <p className="font-mono text-[11px] text-[#C084FC]">
              TRA CỨU ĐỊA CHÍNH TƯƠNG TÁC · NHẤP ĐỂ BAY ĐẾN TRÊN BẢN ĐỒ
            </p>
            <h3 className="font-display text-lg font-semibold text-slate-50 mt-0.5">
              Danh mục 9 Châu, 10 Quân khu, 3 Đặc khu &amp; Hệ thống Cơ sở Trọng điểm
            </h3>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 p-1 border border-[#242D42] bg-[#090C14]"
            role="tablist"
            aria-label="Chọn danh mục tra cứu bản đồ"
          >
            {(
              [
                { id: 'chau', label: '9 Châu & Tỉnh (9)' },
                { id: 'military', label: '10 Quân khu (10)' },
                { id: 'strategic', label: `Đặc khu, Học viện & KCN (${strategicPois.length})` },
              ] as const
            ).map((tab) => {
              const active = directoryTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setDirectoryTab(tab.id)}
                  className={`px-3 py-1.5 font-display text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#9333EA] text-[#FAF5FF]'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-[#171E30]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="p-5">
          {directoryTab === 'chau' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {IMPERIAL_CHAU_LIST.map((chau) => {
                const isFiltered = activeChauFilter === chau.id;
                return (
                  <div
                    key={chau.id}
                    className={`border p-4 flex flex-col justify-between gap-3 transition-colors ${
                      isFiltered
                        ? 'border-[#22D3EE] bg-[#132231]'
                        : 'border-[#242D42] bg-[#101522] hover:border-[#A855F7]'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3 h-3 inline-block shrink-0 border border-white/30"
                            style={{ backgroundColor: chau.darkFill }}
                            aria-hidden="true"
                          />
                          <h4 className="font-display text-base font-bold text-slate-50">
                            {chau.index}. {chau.name}
                          </h4>
                        </div>
                        <span className="font-mono text-[11px] text-[#22D3EE] tabular-nums shrink-0">
                          {chau.populationMillions.toFixed(1)} tr
                        </span>
                      </div>

                      <p className="font-sans text-xs text-slate-300 leading-relaxed">
                        {chau.summary}
                      </p>

                      <div className="flex flex-wrap gap-1">
                        {chau.provinces.map((prov) => (
                          <span
                            key={prov}
                            className="px-2 py-0.5 border border-[#293349] bg-[#0A0E17] font-sans text-[11px] text-slate-200"
                          >
                            {prov}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#1F273B] flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] text-[#FDA4AF] truncate">
                        {chau.militaryRegion}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveChauFilter(isFiltered ? null : chau.id);
                          focusOnMap(
                            chau.center,
                            chau.focusZoom,
                            { kind: 'chau', data: chau },
                            true
                          );
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 border border-[#32405D] bg-[#151D2E] hover:border-[#22D3EE] hover:text-[#22D3EE] font-mono text-[11px] text-slate-200 shrink-0 cursor-pointer"
                      >
                        <MapPin className="w-3 h-3" aria-hidden="true" />
                        <span>{isFiltered ? 'Bỏ lọc' : 'Xem Châu'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {directoryTab === 'military' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {militaryPois.map((hq) => {
                const isCapitalCmd = hq.id === 'mil-kinh-do';
                return (
                  <button
                    key={hq.id}
                    type="button"
                    onClick={() => focusOnMap(hq.coords, 8, { kind: 'poi', data: hq }, true)}
                    className={`text-left border p-4 transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                      isCapitalCmd
                        ? 'border-[#F59E0B]/80 bg-[#221A0D] hover:border-[#FCD34D]'
                        : 'border-[#263044] bg-[#101522] hover:border-[#FB7185]'
                    }`}
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <Shield
                          className={`w-4 h-4 shrink-0 ${
                            isCapitalCmd ? 'text-[#FCD34D]' : 'text-[#FB7185]'
                          }`}
                          aria-hidden="true"
                        />
                        <h4 className="font-display text-sm font-bold text-slate-50 truncate">
                          {hq.name}
                        </h4>
                      </div>
                      <p className="font-mono text-[11px] text-slate-400">
                        {hq.provinceName} · {formatCoord(hq.coords[0], hq.coords[1])}
                      </p>
                      <p className="font-sans text-xs text-slate-300 leading-relaxed line-clamp-2">
                        {hq.summary}
                      </p>
                    </div>
                    <span className="font-mono text-[10px] px-2 py-1 border border-[#3A4662] bg-[#0A0E17] text-[#22D3EE] shrink-0">
                      Định vị
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {directoryTab === 'strategic' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {strategicPois.map((poi) => {
                const IconComp =
                  poi.category === 'sar'
                    ? Crown
                    : poi.category === 'academy'
                    ? GraduationCap
                    : poi.category === 'semiconductor'
                    ? Cpu
                    : poi.category === 'solar'
                    ? Sun
                    : poi.category === 'industrial'
                    ? Factory
                    : Building2;
                const accent =
                  poi.category === 'sar'
                    ? 'text-[#F59E0B]'
                    : poi.category === 'academy'
                    ? 'text-[#22D3EE]'
                    : poi.category === 'semiconductor'
                    ? 'text-[#38BDF8]'
                    : poi.category === 'solar'
                    ? 'text-[#FBBF24]'
                    : 'text-[#C084FC]';

                return (
                  <button
                    key={poi.id}
                    type="button"
                    onClick={() =>
                      focusOnMap(
                        poi.coords,
                        poi.category === 'academy' || poi.category === 'semiconductor' || poi.category === 'solar'
                          ? 12
                          : 9,
                        { kind: 'poi', data: poi },
                        true
                      )
                    }
                    className="text-left border border-[#242D42] bg-[#101522] hover:border-[#22D3EE] transition-colors cursor-pointer overflow-hidden flex flex-col"
                  >
                    {poi.imageUrl && (
                      <div className="h-28 w-full bg-[#090C14] border-b border-[#242D42] overflow-hidden">
                        <img
                          src={poi.imageUrl}
                          alt={poi.imageAlt ?? poi.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-3.5 space-y-1.5 flex-1 flex flex-col justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <IconComp className={`w-3.5 h-3.5 shrink-0 ${accent}`} aria-hidden="true" />
                          <span className="font-mono text-[10px] text-slate-400 uppercase truncate">
                            {poi.categoryLabel}
                          </span>
                        </div>
                        <h4 className="font-display text-sm font-bold text-slate-50 leading-snug">
                          {poi.name}
                        </h4>
                        <p className="font-sans text-xs text-slate-300 leading-relaxed line-clamp-2">
                          {poi.summary}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#1E2638] flex items-center justify-between font-mono text-[10.5px]">
                        <span className="text-slate-400 truncate">{poi.provinceName}</span>
                        <span className="text-[#22D3EE] shrink-0">Xem trên GIS ▸</span>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
