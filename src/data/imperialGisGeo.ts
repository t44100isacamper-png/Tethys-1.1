export type ChauId =
  | 'chieu-chau'
  | 'trung-chau'
  | 'mong-chau'
  | 'nhung-chau'
  | 'kim-chau'
  | 'phong-chau'
  | 'viet-chau'
  | 'luong-chau'
  | 'phat-chau';

export interface ProvinceFeatureProps {
  id: string;
  name: string;
  chauId: ChauId;
  capital: string;
  populationMillions: number;
  densityPerKm2: number;
  areaKm2: number;
  labelCoord: [number, number]; // [lat, lng]
  note: string;
}

export interface NeighborCountryProps {
  id: string;
  name: string;
  shortLabel: string;
  bloc: string;
  capital: string;
  labelCoord: [number, number]; // [lat, lng]
  summary: string;
  isJapaneseTerritory?: boolean;
}

export interface GeoPolygonFeature<T> {
  type: 'Feature';
  properties: T;
  geometry: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
}

export interface GeoFeatureCollection<T> {
  type: 'FeatureCollection';
  features: GeoPolygonFeature<T>[];
}

// Hu Line (Hắc Hà – Đằng Xung) demographic divide for Population Distribution mode
export const HU_LINE_COORDS: [number, number][] = [
  [50.25, 127.53], // Hắc Hà (Hắc Long Giang · Kim Châu)
  [44.2, 118.4],
  [39.8, 111.5],
  [35.2, 106.5],
  [30.5, 102.6],
  [25.02, 98.49], // Đằng Xung (Vân Nam · Việt Châu)
];

/**
 * Topologically aligned provincial polygons across all 9 Châu of the Chinese Empire.
 * Coordinates follow GeoJSON standard: [longitude, latitude].
 */
export const IMPERIAL_PROVINCES_GEOJSON: GeoFeatureCollection<ProvinceFeatureProps> = {
  type: 'FeatureCollection',
  features: [
    // =========================================================================
    // 1. CHIẾU CHÂU: Bắc Kinh, Thiên Tân, Hà Bắc, Sơn Tây, Sơn Đông, Hà Nam
    // =========================================================================
    {
      type: 'Feature',
      properties: {
        id: 'prov-beijing',
        name: 'Bắc Kinh',
        chauId: 'chieu-chau',
        capital: 'Bắc Kinh (Đặc khu Hành chính)',
        populationMillions: 22.8,
        densityPerKm2: 1390,
        areaKm2: 16410,
        labelCoord: [40.18, 116.4],
        note: 'Đặc khu hành chính cố đô phương Bắc thuộc Chiếu Châu; đầu mối đường sắt, ngoại giao và học thuật lớn.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [115.42, 39.95],
            [115.85, 40.55],
            [116.55, 41.02],
            [117.35, 40.68],
            [117.42, 40.05],
            [116.95, 39.62],
            [116.18, 39.46],
            [115.56, 39.62],
            [115.42, 39.95],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-tianjin',
        name: 'Thiên Tân',
        chauId: 'chieu-chau',
        capital: 'Thiên Tân',
        populationMillions: 14.6,
        densityPerKm2: 1225,
        areaKm2: 11917,
        labelCoord: [39.15, 117.35],
        note: 'Cửa ngõ cảng biển và tổ hợp công nghiệp hóa dầu – đóng tàu vịnh Bột Hải của Chiếu Châu.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [116.95, 39.62],
            [117.42, 40.05],
            [117.75, 40.15],
            [118.02, 39.25],
            [117.72, 38.68],
            [117.05, 38.58],
            [116.75, 39.05],
            [116.95, 39.62],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-hebei',
        name: 'Hà Bắc',
        chauId: 'chieu-chau',
        capital: 'Thạch Gia Trang',
        populationMillions: 78.4,
        densityPerKm2: 416,
        areaKm2: 188800,
        labelCoord: [38.25, 115.1],
        note: 'Vành đai bình nguyên bao quanh Bắc Kinh và Thiên Tân; trục thép, vận tải và phòng thủ Bột Hải.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [113.85, 40.95],
            [115.6, 42.15],
            [117.85, 42.55],
            [119.35, 41.2],
            [119.8, 40.0],
            [118.95, 39.05],
            [118.02, 39.25],
            [117.72, 38.68],
            [117.85, 38.18],
            [116.35, 37.35],
            [115.5, 36.75],
            [114.9, 36.15],
            [113.75, 36.35],
            [113.52, 37.75],
            [114.3, 39.45],
            [113.85, 40.95],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-shanxi',
        name: 'Sơn Tây',
        chauId: 'chieu-chau',
        capital: 'Thái Nguyên',
        populationMillions: 36.2,
        densityPerKm2: 231,
        areaKm2: 156700,
        labelCoord: [37.65, 112.4],
        note: 'Cao nguyên Hoàng Thổ phía tây Chiếu Châu; dự trữ năng lượng khoáng sản và luyện kim chiến lược.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [110.95, 39.55],
            [112.45, 40.55],
            [113.85, 40.95],
            [114.3, 39.45],
            [113.52, 37.75],
            [113.75, 36.35],
            [113.15, 35.42],
            [111.7, 34.72],
            [110.35, 34.62],
            [110.45, 36.25],
            [110.9, 38.05],
            [110.95, 39.55],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-shandong',
        name: 'Sơn Đông',
        chauId: 'chieu-chau',
        capital: 'Tế Nam',
        populationMillions: 106.5,
        densityPerKm2: 675,
        areaKm2: 157900,
        labelCoord: [36.35, 118.4],
        note: 'Bán đảo Hoàng Hải – Bột Hải; đặt Bộ Tư lệnh Quân khu Chiếu Châu, cảng Thanh Đảo và cụm công nghiệp lớn.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [117.85, 38.18],
            [119.1, 37.82],
            [120.75, 37.78],
            [122.7, 37.4],
            [122.35, 36.75],
            [120.4, 36.05],
            [119.4, 34.82],
            [117.95, 34.55],
            [116.55, 34.62],
            [115.25, 34.92],
            [114.9, 36.15],
            [115.5, 36.75],
            [116.35, 37.35],
            [117.85, 38.18],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-henan',
        name: 'Hà Nam',
        chauId: 'chieu-chau',
        capital: 'Trịnh Châu',
        populationMillions: 104.2,
        densityPerKm2: 624,
        areaKm2: 167000,
        labelCoord: [33.9, 113.6],
        note: 'Bình nguyên Trung Nguyên hạ lưu Hoàng Hà; vựa lương thực và ngã tư đường sắt xuyên Đế quốc.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [110.35, 34.62],
            [111.7, 34.72],
            [113.15, 35.42],
            [113.75, 36.35],
            [114.9, 36.15],
            [115.25, 34.92],
            [116.55, 34.62],
            [115.85, 33.45],
            [115.65, 32.15],
            [114.35, 31.55],
            [113.1, 32.22],
            [111.55, 32.68],
            [110.65, 33.62],
            [110.35, 34.62],
          ],
        ],
      },
    },

    // =========================================================================
    // 2. TRÙNG CHÂU: Giang Tô, Thượng Hải, An Huy, Chiết Giang
    // =========================================================================
    {
      type: 'Feature',
      properties: {
        id: 'prov-jiangsu',
        name: 'Giang Tô',
        chauId: 'trung-chau',
        capital: 'Minh Đình (Đặc khu Thủ đô)',
        populationMillions: 91.4,
        densityPerKm2: 853,
        areaKm2: 107200,
        labelCoord: [33.05, 119.45],
        note: 'Vùng lõi đồng bằng Trường Giang; chứa Đặc khu Thủ đô Minh Đình, Fab chip nhớ SK Hynix Vô Tích và cụm Tô Châu.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [116.55, 34.62],
            [117.95, 34.55],
            [119.4, 34.82],
            [120.42, 33.85],
            [121.45, 32.22],
            [121.85, 31.65],
            [121.15, 31.38],
            [120.75, 30.88],
            [119.55, 31.12],
            [118.75, 31.72],
            [118.42, 32.68],
            [117.95, 33.65],
            [116.55, 34.62],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-shanghai',
        name: 'Thượng Hải',
        chauId: 'trung-chau',
        capital: 'Thượng Hải',
        populationMillions: 26.8,
        densityPerKm2: 4227,
        areaKm2: 6340,
        labelCoord: [31.22, 121.52],
        note: 'Siêu cảng tài chính – hàng hải cửa sông Trường Giang và trung tâm đặt Bộ Tư lệnh Quân khu Trùng Châu.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [121.15, 31.38],
            [121.85, 31.65],
            [121.95, 30.92],
            [121.35, 30.72],
            [120.92, 30.98],
            [121.15, 31.38],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-anhui',
        name: 'An Huy',
        chauId: 'trung-chau',
        capital: 'Hợp Phì',
        populationMillions: 64.5,
        densityPerKm2: 460,
        areaKm2: 140100,
        labelCoord: [31.82, 117.22],
        note: 'Hành lang nội địa nối Minh Đình với lưu vực Hoài Hà và trung lưu Trường Giang.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [116.55, 34.62],
            [117.95, 33.65],
            [118.42, 32.68],
            [118.75, 31.72],
            [119.55, 31.12],
            [118.92, 29.85],
            [117.55, 29.45],
            [116.12, 29.88],
            [115.65, 31.22],
            [115.65, 32.15],
            [115.85, 33.45],
            [116.55, 34.62],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-zhejiang',
        name: 'Chiết Giang',
        chauId: 'trung-chau',
        capital: 'Hàng Châu',
        populationMillions: 69.2,
        densityPerKm2: 656,
        areaKm2: 105500,
        labelCoord: [29.15, 120.15],
        note: 'Vịnh Hàng Châu – Ninh Ba – Ôn Châu; cực tăng trưởng công nghệ số, cảng nước sâu và chế tạo chính xác.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [119.55, 31.12],
            [120.75, 30.88],
            [121.35, 30.72],
            [121.65, 30.22],
            [122.15, 29.55],
            [121.65, 28.45],
            [120.68, 27.22],
            [119.25, 27.45],
            [118.22, 28.65],
            [118.92, 29.85],
            [119.55, 31.12],
          ],
        ],
      },
    },

    // =========================================================================
    // 3. MỘNG CHÂU: Hồ Bắc, Hồ Nam, Giang Tây
    // =========================================================================
    {
      type: 'Feature',
      properties: {
        id: 'prov-hubei',
        name: 'Hồ Bắc',
        chauId: 'mong-chau',
        capital: 'Vũ Hán',
        populationMillions: 61.8,
        densityPerKm2: 332,
        areaKm2: 185900,
        labelCoord: [31.1, 112.45],
        note: 'Ngã ba Trường Giang – Hán Thủy; đặt Bộ Tư lệnh Quân khu Mộng Châu và Viện Nghiên cứu Robot học Quốc gia.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [109.45, 32.85],
            [110.65, 33.62],
            [111.55, 32.68],
            [113.1, 32.22],
            [114.35, 31.55],
            [115.65, 31.22],
            [116.12, 29.88],
            [114.55, 29.22],
            [112.85, 29.68],
            [110.95, 29.75],
            [109.15, 29.45],
            [108.95, 30.85],
            [109.45, 32.85],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-hunan',
        name: 'Hồ Nam',
        chauId: 'mong-chau',
        capital: 'Trường Sa',
        populationMillions: 69.5,
        densityPerKm2: 328,
        areaKm2: 211800,
        labelCoord: [27.65, 111.65],
        note: 'Lưu vực hồ Động Đình – sông Tương; trung tâm cơ khí nặng, đường sắt cao tốc và nông nghiệp trọng điểm.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [109.15, 29.45],
            [110.95, 29.75],
            [112.85, 29.68],
            [114.05, 28.85],
            [114.15, 26.85],
            [113.65, 25.35],
            [112.25, 24.75],
            [110.95, 25.32],
            [109.65, 26.25],
            [108.95, 27.68],
            [109.15, 29.45],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-jiangxi',
        name: 'Giang Tây',
        chauId: 'mong-chau',
        capital: 'Nam Xương',
        populationMillions: 47.4,
        densityPerKm2: 284,
        areaKm2: 166900,
        labelCoord: [27.45, 115.75],
        note: 'Lưu vực hồ Bà Dương và dãy núi phía đông Mộng Châu; hành lang khoáng sản đất hiếm và hàng không.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [114.55, 29.22],
            [116.12, 29.88],
            [117.55, 29.45],
            [118.22, 28.65],
            [117.75, 27.25],
            [116.65, 25.85],
            [115.65, 24.65],
            [114.35, 24.75],
            [113.65, 25.35],
            [114.15, 26.85],
            [114.05, 28.85],
            [114.55, 29.22],
          ],
        ],
      },
    },

    // =========================================================================
    // 4. NHUNG CHÂU: Quảng Đông (Hồng Kông, Ma Cao), Quảng Tây, Hải Nam, Phúc Kiến
    // =========================================================================
    {
      type: 'Feature',
      properties: {
        id: 'prov-fujian',
        name: 'Phúc Kiến',
        chauId: 'nhung-chau',
        capital: 'Phúc Châu',
        populationMillions: 44.1,
        densityPerKm2: 356,
        areaKm2: 124000,
        labelCoord: [26.05, 118.15],
        note: 'Duyên hải đối diện đảo Takasogo (CHND Nhật); tuyến cảng Hạ Môn – Phúc Châu và phòng thủ eo biển.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [117.75, 27.25],
            [118.22, 28.65],
            [119.25, 27.45],
            [120.68, 27.22],
            [119.85, 26.05],
            [118.95, 24.85],
            [117.65, 23.68],
            [116.85, 24.25],
            [116.65, 25.85],
            [117.75, 27.25],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-guangdong',
        name: 'Quảng Đông (gồm Hồng Kông & Ma Cao)',
        chauId: 'nhung-chau',
        capital: 'Quảng Châu',
        populationMillions: 142.8,
        densityPerKm2: 789,
        areaKm2: 181000,
        labelCoord: [23.35, 113.65],
        note: 'Siêu vùng Vịnh Lớn Quảng Châu – Thâm Quyến – Hồng Kông – Ma Cao; đặt Bộ Tư lệnh Quân khu Nhung Châu.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [112.25, 24.75],
            [113.65, 25.35],
            [114.35, 24.75],
            [115.65, 24.65],
            [116.85, 24.25],
            [117.65, 23.68],
            [116.65, 23.25],
            [115.15, 22.72],
            [114.22, 22.25],
            [113.45, 22.12],
            [112.15, 21.65],
            [110.55, 21.15],
            [110.15, 20.22],
            [109.75, 21.25],
            [110.65, 22.65],
            [111.55, 23.85],
            [112.25, 24.75],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-guangxi',
        name: 'Quảng Tây',
        chauId: 'nhung-chau',
        capital: 'Nam Ninh',
        populationMillions: 52.6,
        densityPerKm2: 221,
        areaKm2: 237600,
        labelCoord: [23.85, 108.65],
        note: 'Cửa ngõ đường bộ – vịnh Bắc Bộ kết nối Nhung Châu với Đông Nam Á và hành lang Tây Nam.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [105.65, 24.65],
            [107.65, 25.25],
            [109.65, 26.25],
            [110.95, 25.32],
            [112.25, 24.75],
            [111.55, 23.85],
            [110.65, 22.65],
            [109.75, 21.25],
            [108.05, 21.52],
            [106.75, 22.05],
            [105.65, 23.25],
            [105.65, 24.65],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-hainan',
        name: 'Hải Nam',
        chauId: 'nhung-chau',
        capital: 'Hải Khẩu',
        populationMillions: 10.9,
        densityPerKm2: 308,
        areaKm2: 35400,
        labelCoord: [19.18, 109.78],
        note: 'Đảo tiền tiêu Nam Hải của Nhung Châu; cảng thương mại tự do, bãi phóng hàng không và căn cứ hải quân.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [109.1, 19.65],
            [110.35, 20.05],
            [111.02, 19.55],
            [110.52, 18.68],
            [109.52, 18.2],
            [108.68, 18.55],
            [108.62, 19.22],
            [109.1, 19.65],
          ],
        ],
      },
    },

    // =========================================================================
    // 5. KIM CHÂU: Toàn bộ Mãn Châu (Hắc Long Giang, Cát Lâm, Liêu Ninh, Đông Nội Mông)
    // =========================================================================
    {
      type: 'Feature',
      properties: {
        id: 'prov-heilongjiang',
        name: 'Hắc Long Giang',
        chauId: 'kim-chau',
        capital: 'Cáp Nhĩ Tân',
        populationMillions: 33.4,
        densityPerKm2: 71,
        areaKm2: 473000,
        labelCoord: [47.45, 128.15],
        note: 'Biên giới sông Amur – Ussuri giáp Liên Xô; vựa ngũ cốc phương Bắc và tổ hợp công nghiệp nặng Cáp Nhĩ Tân.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [121.35, 53.35],
            [124.2, 53.45],
            [127.55, 50.25],
            [130.65, 48.85],
            [134.75, 48.42],
            [133.25, 45.25],
            [131.15, 44.32],
            [128.45, 44.62],
            [125.65, 45.55],
            [123.55, 46.85],
            [123.25, 49.45],
            [121.35, 53.35],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-jilin',
        name: 'Cát Lâm',
        chauId: 'kim-chau',
        capital: 'Trường Xuân',
        populationMillions: 25.1,
        densityPerKm2: 134,
        areaKm2: 187400,
        labelCoord: [43.55, 126.15],
        note: 'Trái tim công nghiệp ô tô, quang học và đường sắt Mãn Châu; giáp Liên Xô và CHLB Triều Tiên.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [122.25, 45.55],
            [123.55, 46.85],
            [125.65, 45.55],
            [128.45, 44.62],
            [131.15, 44.32],
            [130.65, 42.45],
            [128.15, 41.95],
            [126.15, 41.15],
            [124.35, 42.35],
            [123.45, 43.45],
            [122.25, 45.55],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-liaoning',
        name: 'Liêu Ninh',
        chauId: 'kim-chau',
        capital: 'Thẩm Dương',
        populationMillions: 44.2,
        densityPerKm2: 298,
        areaKm2: 148400,
        labelCoord: [41.25, 122.65],
        note: 'Bán đảo Liêu Đông – Đại Liên – Thẩm Dương; đặt Bộ Tư lệnh Quân khu Kim Châu và cụm luyện kim An Sơn.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [119.35, 41.2],
            [121.45, 42.65],
            [123.45, 43.45],
            [124.35, 42.35],
            [126.15, 41.15],
            [124.25, 39.85],
            [122.45, 39.12],
            [121.15, 38.85],
            [122.15, 40.55],
            [120.75, 40.75],
            [119.8, 40.0],
            [119.35, 41.2],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-east-inner-mongolia',
        name: 'Đông Nội Mông',
        chauId: 'kim-chau',
        capital: 'Thông Liêu · Xích Phong',
        populationMillions: 12.1,
        densityPerKm2: 24,
        areaKm2: 495000,
        labelCoord: [46.3, 120.35],
        note: 'Gồm Hô Luân Bối Nhĩ, Hưng An, Thông Liêu và Xích Phong — thuộc hành chính Mãn Châu (Kim Châu).',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [116.8, 42.45],
            [116.8, 46.65],
            [115.65, 48.05],
            [116.95, 49.85],
            [119.45, 51.65],
            [121.35, 53.35],
            [123.25, 49.45],
            [123.55, 46.85],
            [122.25, 45.55],
            [123.45, 43.45],
            [121.45, 42.65],
            [119.35, 41.2],
            [117.85, 42.55],
            [116.8, 42.45],
          ],
        ],
      },
    },

    // =========================================================================
    // 6. PHONG CHÂU: Thanh Hải, Cam Túc, Ninh Hạ, Thiểm Tây, Tây & Trung Nội Mông
    // =========================================================================
    {
      type: 'Feature',
      properties: {
        id: 'prov-west-central-inner-mongolia',
        name: 'Tây & Trung Nội Mông',
        chauId: 'phong-chau',
        capital: 'Hô Hòa Hạo Đặc · Bao Đầu',
        populationMillions: 13.8,
        densityPerKm2: 20,
        areaKm2: 688000,
        labelCoord: [41.55, 108.2],
        note: 'Gồm Tích Lâm Quách Lặc, Hô Hòa Hạo Đặc, Bao Đầu, Ngạc Nhĩ Đa Tư và A Lạp Thiện — thuộc Phong Châu.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [97.25, 42.75],
            [105.0, 41.85],
            [111.55, 43.85],
            [116.8, 46.65],
            [116.8, 42.45],
            [115.6, 42.15],
            [113.85, 40.95],
            [112.45, 40.55],
            [110.95, 39.55],
            [109.25, 39.15],
            [107.25, 39.35],
            [105.45, 38.65],
            [102.65, 38.85],
            [99.45, 40.55],
            [97.25, 42.75],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-shaanxi',
        name: 'Thiểm Tây',
        chauId: 'phong-chau',
        capital: 'Tây An',
        populationMillions: 41.2,
        densityPerKm2: 200,
        areaKm2: 205800,
        labelCoord: [35.35, 108.95],
        note: 'Đồng bằng Quan Trung và dãy Tần Lĩnh; tọa lạc Đặc khu Học thuật Spacetrek Collective (Tây Nam Tây An).',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [107.25, 39.35],
            [109.25, 39.15],
            [110.95, 39.55],
            [110.9, 38.05],
            [110.45, 36.25],
            [110.35, 34.62],
            [110.65, 33.62],
            [109.45, 32.85],
            [108.45, 31.85],
            [106.55, 32.65],
            [106.15, 33.85],
            [107.35, 35.45],
            [107.55, 37.35],
            [107.25, 39.35],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-ningxia',
        name: 'Ninh Hạ',
        chauId: 'phong-chau',
        capital: 'Ngân Xuyên',
        populationMillions: 7.6,
        densityPerKm2: 114,
        areaKm2: 66400,
        labelCoord: [37.35, 106.15],
        note: 'Thung lũng thượng lưu Hoàng Hà và trung tâm năng lượng sạch nội địa Phong Châu.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [105.45, 38.65],
            [107.25, 39.35],
            [107.55, 37.35],
            [106.55, 35.45],
            [105.45, 35.85],
            [104.75, 37.35],
            [105.45, 38.65],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-gansu',
        name: 'Cam Túc',
        chauId: 'phong-chau',
        capital: 'Lan Châu',
        populationMillions: 26.2,
        densityPerKm2: 61,
        areaKm2: 425800,
        labelCoord: [38.25, 101.65],
        note: 'Hành lang Hà Tây huyết mạch; đặt Bộ Tư lệnh Quân khu Phong Châu và Tổ hợp Nhiệt điện Mặt Trời Gobi.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [93.25, 42.15],
            [97.25, 42.75],
            [99.45, 40.55],
            [102.65, 38.85],
            [105.45, 38.65],
            [104.75, 37.35],
            [105.45, 35.85],
            [106.55, 35.45],
            [107.35, 35.45],
            [106.15, 33.85],
            [104.55, 32.85],
            [102.85, 34.45],
            [102.25, 36.85],
            [98.65, 38.75],
            [94.45, 39.15],
            [93.25, 42.15],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-qinghai',
        name: 'Thanh Hải',
        chauId: 'phong-chau',
        capital: 'Tây Ninh',
        populationMillions: 6.3,
        densityPerKm2: 9,
        areaKm2: 722300,
        labelCoord: [35.65, 95.85],
        note: 'Đầu nguồn Trường Giang – Hoàng Hà – Lan Thương và lưu vực muối khoáng Sái Đạt Mộc giàu Lithium.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [89.65, 36.25],
            [94.45, 39.15],
            [98.65, 38.75],
            [102.25, 36.85],
            [102.85, 34.45],
            [101.45, 32.85],
            [98.45, 31.85],
            [95.45, 32.15],
            [91.85, 33.25],
            [89.65, 36.25],
          ],
        ],
      },
    },

    // =========================================================================
    // 7. VIỆT CHÂU: Tứ Xuyên, Trùng Khánh, Vân Nam, Quý Châu
    // =========================================================================
    {
      type: 'Feature',
      properties: {
        id: 'prov-sichuan',
        name: 'Tứ Xuyên',
        chauId: 'viet-chau',
        capital: 'Thành Đô',
        populationMillions: 87.9,
        densityPerKm2: 181,
        areaKm2: 486000,
        labelCoord: [30.65, 102.65],
        note: 'Bồn địa Thiên Phủ và rìa đông dãy Hoành Đoạn; đặt Bộ Tư lệnh Quân khu Việt Châu và cụm hàng không vũ trụ.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [98.45, 31.85],
            [101.45, 32.85],
            [104.55, 32.85],
            [106.55, 32.65],
            [108.45, 31.85],
            [107.15, 30.85],
            [105.55, 29.85],
            [105.65, 28.15],
            [103.65, 27.65],
            [101.65, 26.35],
            [99.25, 28.45],
            [97.55, 31.15],
            [98.45, 31.85],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-chongqing',
        name: 'Trùng Khánh',
        chauId: 'viet-chau',
        capital: 'Trùng Khánh',
        populationMillions: 33.6,
        densityPerKm2: 408,
        areaKm2: 82400,
        labelCoord: [29.82, 107.45],
        note: 'Siêu đô thị thượng lưu Trường Giang và căn cứ công nghiệp cơ khí – hậu cần chiến lược Việt Châu.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [105.55, 29.85],
            [107.15, 30.85],
            [108.45, 31.85],
            [109.45, 32.85],
            [108.95, 30.85],
            [109.15, 29.45],
            [108.65, 28.45],
            [106.85, 28.55],
            [105.65, 28.15],
            [105.55, 29.85],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-guizhou',
        name: 'Quý Châu',
        chauId: 'viet-chau',
        capital: 'Quý Dương',
        populationMillions: 40.4,
        densityPerKm2: 229,
        areaKm2: 176167,
        labelCoord: [26.85, 106.75],
        note: 'Cao nguyên karst giàu thủy điện và trung tâm lưu trữ dữ liệu quốc gia phía tây nam.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [103.65, 27.65],
            [105.65, 28.15],
            [106.85, 28.55],
            [108.65, 28.45],
            [109.15, 29.45],
            [108.95, 27.68],
            [109.65, 26.25],
            [107.65, 25.25],
            [105.65, 24.65],
            [104.35, 25.15],
            [103.65, 27.65],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-yunnan',
        name: 'Vân Nam',
        chauId: 'viet-chau',
        capital: 'Côn Minh',
        populationMillions: 49.8,
        densityPerKm2: 126,
        areaKm2: 394100,
        labelCoord: [24.65, 101.45],
        note: 'Cửa ngõ Tây Nam tiếp giáp Việt Nam, Lào và Myanmar; hành lang năng lượng và đường sắt xuyên bán đảo.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [97.55, 28.35],
            [99.25, 28.45],
            [101.65, 26.35],
            [103.65, 27.65],
            [104.35, 25.15],
            [105.65, 24.65],
            [105.65, 23.25],
            [102.65, 22.45],
            [101.15, 21.15],
            [99.25, 22.15],
            [97.85, 24.15],
            [98.45, 26.25],
            [97.55, 28.35],
          ],
        ],
      },
    },

    // =========================================================================
    // 8. LƯƠNG CHÂU: Tân Cương, Ngoại Mông, Tuva
    // =========================================================================
    {
      type: 'Feature',
      properties: {
        id: 'prov-xinjiang',
        name: 'Tân Cương',
        chauId: 'luong-chau',
        capital: 'Ô Lỗ Mộc Tề',
        populationMillions: 27.4,
        densityPerKm2: 16,
        areaKm2: 1664900,
        labelCoord: [41.25, 85.15],
        note: 'Lòng chảo Tarim – Dzungaria; đặt Bộ Tư lệnh Quân khu Lương Châu, hành lang Âu – Á và mỏ năng lượng Karamay.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [73.55, 39.45],
            [79.85, 42.25],
            [82.65, 46.85],
            [87.65, 49.15],
            [90.85, 46.55],
            [96.35, 42.85],
            [93.25, 42.15],
            [94.45, 39.15],
            [89.65, 36.25],
            [83.55, 35.65],
            [78.65, 34.85],
            [75.85, 36.85],
            [73.55, 39.45],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-outer-mongolia',
        name: 'Ngoại Mông',
        chauId: 'luong-chau',
        capital: 'Khố Luân (Ulaanbaatar)',
        populationMillions: 4.1,
        densityPerKm2: 3,
        areaKm2: 1564116,
        labelCoord: [46.85, 103.85],
        note: 'Thảo nguyên phía bắc Gobi thuộc Lương Châu; tuyến phòng thủ chiều sâu và khai khoáng đồng – than chiến lược.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [87.65, 49.15],
            [89.25, 50.65],
            [90.5, 50.0],
            [94.5, 49.8],
            [97.8, 49.9],
            [99.5, 51.9],
            [102.45, 51.45],
            [106.85, 50.35],
            [111.65, 49.55],
            [115.65, 49.85],
            [116.95, 49.85],
            [115.65, 48.05],
            [116.8, 46.65],
            [111.55, 43.85],
            [105.0, 41.85],
            [97.25, 42.75],
            [96.35, 42.85],
            [90.85, 46.55],
            [87.65, 49.15],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'prov-tuva',
        name: 'Tuva',
        chauId: 'luong-chau',
        capital: 'Kyzyl',
        populationMillions: 0.42,
        densityPerKm2: 2.5,
        areaKm2: 168604,
        labelCoord: [51.55, 94.45],
        note: 'Vùng Đường Nỗ Ô Lương Hải cực bắc thuộc Lương Châu, án ngữ thượng nguồn sông Yenisei giáp Liên Xô.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [89.25, 50.65],
            [90.85, 52.25],
            [94.45, 53.55],
            [98.85, 53.45],
            [99.5, 51.9],
            [97.8, 49.9],
            [94.5, 49.8],
            [90.5, 50.0],
            [89.25, 50.65],
          ],
        ],
      },
    },

    // =========================================================================
    // 9. PHẬT CHÂU: Tây Tạng
    // =========================================================================
    {
      type: 'Feature',
      properties: {
        id: 'prov-tibet',
        name: 'Tây Tạng',
        chauId: 'phat-chau',
        capital: 'Lhasa',
        populationMillions: 3.9,
        densityPerKm2: 3.2,
        areaKm2: 1228400,
        labelCoord: [31.35, 88.25],
        note: 'Toàn bộ Cao nguyên Thanh Tạng thuộc Phật Châu; đặt Bộ Tư lệnh Quân khu Phật Châu và tuyến phòng thủ Himalaya.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [78.65, 34.85],
            [83.55, 35.65],
            [89.65, 36.25],
            [91.85, 33.25],
            [95.45, 32.15],
            [98.45, 31.85],
            [97.55, 31.15],
            [97.55, 28.35],
            [95.25, 28.95],
            [92.05, 27.85],
            [88.95, 27.65],
            [85.25, 28.35],
            [81.15, 30.25],
            [78.85, 32.15],
            [78.65, 34.85],
          ],
        ],
      },
    },
  ],
};

/**
 * Surrounding alternate-history sovereign states filling the full East/North/Central/South Asian
 * rectangular GIS frame (approx. 8°N–62°N, 62°E–152°E) with zero empty border voids.
 */
export const NEIGHBOR_COUNTRIES_GEOJSON: GeoFeatureCollection<NeighborCountryProps> = {
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: {
        id: 'nbr-ussr',
        name: 'Liên Xô (Tân Liên bang Xô viết)',
        shortLabel: 'LIÊN XÔ',
        bloc: 'Cường quốc Lục địa Á – Âu',
        capital: 'Moskva · Viễn Đông: Vladivostok / Khabarovsk',
        labelCoord: [55.2, 102.5],
        summary:
          'Lãnh thổ rộng lớn trải dài từ Trung Á (Kazakhstan, Kyrgyzstan, Tajikistan) tới Siberia và Viễn Đông, giáp trực tiếp Lương Châu và Kim Châu.',
      },
      geometry: {
        type: 'MultiPolygon',
        coordinates: [
          [
            [
              [58.0, 65.0],
              [158.0, 65.0],
              [158.0, 42.5],
              [141.5, 45.2],
              [136.8, 44.5],
              [131.5, 42.45],
              [130.65, 42.45],
              [131.15, 44.32],
              [133.25, 45.25],
              [134.75, 48.42],
              [130.65, 48.85],
              [127.55, 50.25],
              [124.2, 53.45],
              [121.35, 53.35],
              [119.45, 51.65],
              [116.95, 49.85],
              [115.65, 49.85],
              [111.65, 49.55],
              [106.85, 50.35],
              [102.45, 51.45],
              [99.5, 51.9],
              [98.85, 53.45],
              [94.45, 53.55],
              [90.85, 52.25],
              [89.25, 50.65],
              [87.65, 49.15],
              [82.65, 46.85],
              [79.85, 42.25],
              [73.55, 39.45],
              [71.25, 37.25],
              [67.25, 37.45],
              [58.0, 38.5],
              [58.0, 65.0],
            ],
          ],
          // Sakhalin
          [
            [
              [141.8, 54.3],
              [143.2, 53.8],
              [143.5, 49.2],
              [143.1, 46.2],
              [141.9, 46.1],
              [141.8, 50.5],
              [141.8, 54.3],
            ],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-korea',
        name: 'Cộng hòa Liên bang Triều Tiên (Thống nhất)',
        shortLabel: 'CHLB TRIỀU TIÊN',
        bloc: 'Bán đảo Triều Tiên Thống nhất',
        capital: 'Seoul · Bình Nhưỡng',
        labelCoord: [38.25, 127.35],
        summary:
          'Bán đảo Triều Tiên thống nhất không chia cắt DMZ, giáp trực tiếp Kim Châu dọc sông Áp Lục – Đồ Môn và Liên Xô ở cực đông bắc.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [124.25, 39.85],
            [126.15, 41.15],
            [128.15, 41.95],
            [130.65, 42.45],
            [129.65, 40.35],
            [127.85, 39.15],
            [129.45, 36.25],
            [128.95, 34.95],
            [126.45, 34.45],
            [126.15, 36.55],
            [125.15, 38.15],
            [124.25, 39.85],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-japan',
        name: 'Cộng hòa Nhân dân Nhật Bản (CHND Nhật)',
        shortLabel: 'CHND NHẬT',
        bloc: 'Quần đảo Đông Hải · Bao gồm Đảo Takasogo',
        capital: 'Tokyo',
        labelCoord: [36.4, 138.8],
        summary:
          'Cộng hòa Nhân dân Nhật Bản trải dài từ Hokkaido, Honshu, Shikoku, Kyushu qua chuỗi Ryukyu xuống tận tỉnh đảo Takasogo (Đài Loan).',
        isJapaneseTerritory: true,
      },
      geometry: {
        type: 'MultiPolygon',
        coordinates: [
          // Hokkaido
          [
            [
              [140.1, 42.2],
              [141.6, 45.4],
              [145.4, 43.4],
              [143.2, 42.1],
              [140.7, 41.5],
              [140.1, 42.2],
            ],
          ],
          // Honshu
          [
            [
              [130.9, 34.0],
              [133.5, 35.5],
              [136.8, 37.2],
              [139.8, 39.8],
              [141.3, 41.4],
              [141.9, 39.2],
              [140.8, 36.1],
              [139.8, 35.1],
              [137.0, 34.6],
              [135.2, 33.6],
              [133.2, 34.3],
              [130.9, 34.0],
            ],
          ],
          // Shikoku
          [
            [
              [132.2, 33.4],
              [134.1, 34.3],
              [134.7, 33.7],
              [133.2, 32.8],
              [132.2, 33.4],
            ],
          ],
          // Kyushu
          [
            [
              [129.6, 33.4],
              [131.6, 33.9],
              [131.8, 31.8],
              [130.6, 31.0],
              [129.9, 32.3],
              [129.6, 33.4],
            ],
          ],
          // Okinawa / Ryukyu highlight
          [
            [
              [127.6, 26.1],
              [128.3, 26.8],
              [128.0, 26.9],
              [127.5, 26.2],
              [127.6, 26.1],
            ],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-takasogo',
        name: 'Takasogo (Thuộc CHND Nhật)',
        shortLabel: 'TAKASOGO (CHND NHẬT)',
        bloc: 'Lãnh thổ Hải đảo của CHND Nhật',
        capital: 'Taihoku (Đài Bắc)',
        labelCoord: [23.75, 121.0],
        summary:
          'Đảo Takasogo (Đài Loan) thuộc chủ quyền hành chính của Cộng hòa Nhân dân Nhật Bản, đối diện trực tiếp Phúc Kiến (Nhung Châu) qua eo biển.',
        isJapaneseTerritory: true,
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [121.52, 25.28],
            [122.02, 24.92],
            [121.62, 23.82],
            [121.15, 22.62],
            [120.82, 21.92],
            [120.22, 22.68],
            [120.08, 23.62],
            [120.68, 24.62],
            [121.22, 25.12],
            [121.52, 25.28],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-vietnam',
        name: 'Việt Nam',
        shortLabel: 'VIỆT NAM',
        bloc: 'Đông Nam Á',
        capital: 'Hà Nội',
        labelCoord: [17.8, 106.4],
        summary: 'Quốc gia láng giềng phía nam tiếp giáp Vân Nam (Việt Châu) và Quảng Tây (Nhung Châu).',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [102.65, 22.45],
            [105.65, 23.25],
            [106.75, 22.05],
            [108.05, 21.52],
            [106.55, 19.65],
            [108.55, 16.05],
            [109.45, 12.25],
            [105.15, 8.65],
            [104.55, 10.35],
            [106.85, 11.65],
            [107.65, 14.85],
            [104.25, 19.55],
            [102.65, 22.45],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-laos',
        name: 'Lào',
        shortLabel: 'LÀO',
        bloc: 'Đông Nam Á',
        capital: 'Viêng Chăn',
        labelCoord: [19.4, 102.8],
        summary: 'Quốc gia nội lục bán đảo Đông Dương tiếp giáp cực nam Vân Nam (Việt Châu).',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [100.15, 20.45],
            [101.15, 21.15],
            [102.65, 22.45],
            [104.25, 19.55],
            [107.65, 14.85],
            [105.85, 13.95],
            [105.05, 15.65],
            [102.45, 18.05],
            [100.15, 20.45],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-cambodia',
        name: 'Campuchia',
        shortLabel: 'CAMPUCHIA',
        bloc: 'Đông Nam Á',
        capital: 'Phnôm Pênh',
        labelCoord: [12.5, 104.9],
        summary: 'Quốc gia vùng hạ lưu sông Mê Kông thuộc khu vực Đông Nam Á lục địa.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [102.45, 13.85],
            [105.85, 13.95],
            [107.65, 14.85],
            [106.85, 11.65],
            [104.55, 10.35],
            [102.65, 11.65],
            [102.45, 13.85],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-thailand',
        name: 'Thái Lan',
        shortLabel: 'THÁI LAN',
        bloc: 'Đông Nam Á',
        capital: 'Bangkok',
        labelCoord: [15.4, 101.0],
        summary: 'Trung tâm lục địa Đông Nam Á nằm giữa vịnh Thái Lan và biển Andaman.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [97.85, 19.85],
            [100.15, 20.45],
            [102.45, 18.05],
            [105.05, 15.65],
            [105.85, 13.95],
            [102.45, 13.85],
            [102.65, 11.65],
            [100.25, 13.25],
            [99.85, 8.0],
            [98.25, 8.0],
            [98.65, 15.25],
            [97.85, 19.85],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-myanmar',
        name: 'Myanmar',
        shortLabel: 'MYANMAR',
        bloc: 'Đông Nam Á',
        capital: 'Naypyidaw · Yangon',
        labelCoord: [21.3, 96.1],
        summary: 'Quốc gia giáp Tây Tạng (Phật Châu) và Vân Nam (Việt Châu), mở lối ra vịnh Bengal.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [97.55, 28.35],
            [98.45, 26.25],
            [97.85, 24.15],
            [99.25, 22.15],
            [101.15, 21.15],
            [100.15, 20.45],
            [97.85, 19.85],
            [98.65, 15.25],
            [98.25, 10.0],
            [97.45, 10.0],
            [94.25, 16.05],
            [92.35, 20.85],
            [93.25, 24.45],
            [95.25, 27.15],
            [97.55, 28.35],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-bangladesh',
        name: 'Bangladesh',
        shortLabel: 'BANGLADESH',
        bloc: 'Nam Á',
        capital: 'Dhaka',
        labelCoord: [23.8, 90.3],
        summary: 'Quốc gia đồng bằng châu thổ sông Hằng – Brahmaputra bên vịnh Bengal.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [88.15, 26.25],
            [92.15, 25.15],
            [92.35, 20.85],
            [89.05, 21.65],
            [88.15, 24.65],
            [88.15, 26.25],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-bhutan',
        name: 'Bhutan',
        shortLabel: 'BHUTAN',
        bloc: 'Nam Á · Dãy Himalaya',
        capital: 'Thimphu',
        labelCoord: [27.45, 90.45],
        summary: 'Vương quốc vùng núi Himalaya tiếp giáp phía nam Tây Tạng (Phật Châu).',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [88.95, 27.65],
            [92.05, 27.85],
            [91.95, 26.85],
            [88.85, 26.75],
            [88.95, 27.65],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-nepal',
        name: 'Nepal',
        shortLabel: 'NEPAL',
        bloc: 'Nam Á · Dãy Himalaya',
        capital: 'Kathmandu',
        labelCoord: [28.35, 84.15],
        summary: 'Quốc gia dọc sống núi Himalaya nằm giữa Tây Tạng (Phật Châu) và bình nguyên sông Hằng Ấn Độ.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [80.25, 30.15],
            [81.15, 30.25],
            [85.25, 28.35],
            [88.95, 27.65],
            [88.15, 26.25],
            [83.85, 27.35],
            [80.05, 28.85],
            [80.25, 30.15],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-india',
        name: 'Ấn Độ',
        shortLabel: 'ẤN ĐỘ',
        bloc: 'Tiểu lục địa Nam Á',
        capital: 'New Delhi',
        labelCoord: [23.2, 78.9],
        summary: 'Cường quốc Nam Á giáp trực tiếp tuyến biên giới Himalaya của Phật Châu và vùng cực tây Lương Châu.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [74.25, 35.85],
            [75.85, 36.85],
            [78.65, 34.85],
            [78.85, 32.15],
            [81.15, 30.25],
            [80.25, 30.15],
            [80.05, 28.85],
            [83.85, 27.35],
            [88.15, 26.25],
            [88.85, 26.75],
            [91.95, 26.85],
            [92.05, 27.85],
            [95.25, 28.95],
            [97.55, 28.35],
            [95.25, 27.15],
            [93.25, 24.45],
            [92.15, 25.15],
            [88.15, 24.65],
            [89.05, 21.65],
            [85.15, 19.25],
            [80.25, 12.85],
            [77.55, 8.0],
            [72.65, 8.0],
            [72.85, 19.05],
            [68.45, 23.55],
            [70.85, 26.85],
            [74.25, 32.25],
            [74.25, 35.85],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-pakistan',
        name: 'Pakistan',
        shortLabel: 'PAKISTAN',
        bloc: 'Nam Á',
        capital: 'Islamabad',
        labelCoord: [30.2, 69.4],
        summary: 'Quốc gia lưu vực sông Ấn, kết nối Hành lang Karakoram với Tân Cương (Lương Châu).',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [71.25, 37.25],
            [73.55, 39.45],
            [75.85, 36.85],
            [74.25, 35.85],
            [74.25, 32.25],
            [70.85, 26.85],
            [68.45, 23.55],
            [61.5, 25.15],
            [61.5, 29.85],
            [66.5, 31.35],
            [69.85, 34.15],
            [71.25, 37.25],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-afghanistan',
        name: 'Afghanistan',
        shortLabel: 'AFGHANISTAN',
        bloc: 'Trung – Nam Á',
        capital: 'Kabul',
        labelCoord: [34.2, 65.8],
        summary: 'Quốc gia nội lục tiếp giáp hành lang Wakhan với Tân Cương (Lương Châu) và phía nam Liên Xô.',
      },
      geometry: {
        type: 'Polygon',
        coordinates: [
          [
            [58.0, 38.5],
            [67.25, 37.45],
            [71.25, 37.25],
            [69.85, 34.15],
            [66.5, 31.35],
            [61.5, 29.85],
            [58.0, 29.85],
            [58.0, 38.5],
          ],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'nbr-philippines',
        name: 'Philippines',
        shortLabel: 'PHILIPPINES',
        bloc: 'Đông Nam Á Hải đảo',
        capital: 'Manila',
        labelCoord: [15.4, 121.2],
        summary: 'Quốc đảo phía nam eo biển Bashi, đối diện đảo Takasogo (CHND Nhật) và Nam Hải.',
      },
      geometry: {
        type: 'MultiPolygon',
        coordinates: [
          // Luzon
          [
            [
              [120.5, 18.6],
              [122.3, 18.4],
              [124.2, 13.3],
              [122.4, 13.1],
              [120.0, 14.8],
              [120.5, 18.6],
            ],
          ],
          // Visayas & Mindanao simplified
          [
            [
              [122.2, 11.4],
              [125.6, 11.8],
              [126.4, 7.2],
              [122.0, 7.2],
              [122.2, 11.4],
            ],
          ],
        ],
      },
    },
  ],
};
