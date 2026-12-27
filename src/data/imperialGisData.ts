import {
  AssessmentSection,
  BalanceMetric,
  RecommendationItem,
  StrategicPosture,
} from './briefingData';
import type { MapActor } from '../components/StrategicMap';
import type { ChauId } from './imperialGisGeo';

export type GisPoiCategory =
  | 'sar'
  | 'military'
  | 'academy'
  | 'semiconductor'
  | 'solar'
  | 'industrial';

export interface ImperialChauInfo {
  id: ChauId;
  index: string;
  name: string;
  provinces: string[];
  capital: string;
  militaryRegion: string;
  specialNote?: string;
  center: [number, number]; // [lat, lng]
  focusZoom: number;
  populationMillions: number;
  darkFill: string;
  lightFill: string;
  strokeColor: string;
  summary: string;
}

export interface ImperialGisPoi {
  id: string;
  name: string;
  shortLabel: string;
  category: GisPoiCategory;
  categoryLabel: string;
  chauId: ChauId;
  provinceName: string;
  coords: [number, number]; // [lat, lng]
  summary: string;
  imageUrl?: string;
  imageAlt?: string;
  specs: { label: string; value: string }[];
  highlights: string[];
  minZoomVisible?: number;
}

export interface ImperialCityMarker {
  id: string;
  name: string;
  chauId?: ChauId;
  neighborName?: string;
  coords: [number, number];
  tier: 1 | 2 | 3; // 1 = Imperial Capital / Megacity, 2 = Provincial Capital, 3 = Key Prefectural / Border City
  populationLabel: string;
  role: string;
}

export const IMPERIAL_GIS_META = {
  codename: 'AMETHYST · IMPERIAL GIS',
  authority: 'Tổng cục Bản đồ Địa chính & Khảo sát Quốc gia (Minh Đình)',
  documentRef: 'CÔNG BÁO-GIS/07-CN',
  periodCovered: 'Phân vùng 9 Châu · 10 Quân khu · 3 Đặc khu (Hiện hành)',
  classification: 'CÔNG KHAI · BẢN ĐỒ HÀNH CHÍNH & GIS ĐẾ QUỐC TRUNG HOA (CẤP 1+)',
  title: 'Bản đồ hành chính & GIS Đế quốc Trung Hoa',
  leadDeck:
    'Hệ thống bản đồ địa chính và thông tin địa lý (GIS) công khai của Trung Hoa Đế quốc với tỷ lệ thu phóng liên tục từ 1.000 km xuống 500 m, tích hợp 4 chế độ hiển thị (Đường phố Sáng, Đường phố Đêm, Địa lý và Phân bố dân sự). Phản ánh đầy đủ cấu trúc 9 Châu cấp cao nhất (Chiếu Châu, Trùng Châu, Mộng Châu, Nhung Châu, Kim Châu, Phong Châu, Việt Châu, Lương Châu, Phật Châu) cùng ranh giới toàn bộ các tỉnh trực thuộc, 3 Đặc khu hành chính riêng (Spacetrek Collective, Minh Đình, Bắc Kinh), 10 Bộ Tư lệnh Quân khu, mạng lưới khu công nghiệp – bán dẫn – năng lượng mặt trời Gobi, các học viện trọng điểm và bối cảnh biên giới các quốc gia lân cận.',
};

export const IMPERIAL_CHAU_LIST: ImperialChauInfo[] = [
  {
    id: 'chieu-chau',
    index: '01',
    name: 'Chiếu Châu',
    provinces: ['Bắc Kinh', 'Thiên Tân', 'Hà Bắc', 'Sơn Tây', 'Sơn Đông', 'Hà Nam'],
    capital: 'Tế Nam · Đặc khu Bắc Kinh',
    militaryRegion: 'Quân khu Chiếu Châu',
    specialNote: 'Bao gồm Đặc khu Hành chính Bắc Kinh (Thành phố)',
    center: [37.4, 115.6],
    focusZoom: 6,
    populationMillions: 362.7,
    darkFill: '#3B82F6',
    lightFill: '#2563EB',
    strokeColor: '#60A5FA',
    summary:
      'Vùng đồng bằng Hoa Bắc – hạ lưu Hoàng Hà và vành đai Bột Hải; trung tâm đường sắt lục địa, cảng biển Thiên Tân – Thanh Đảo và cố đô phương Bắc.',
  },
  {
    id: 'trung-chau',
    index: '02',
    name: 'Trùng Châu',
    provinces: ['Giang Tô', 'Thượng Hải', 'An Huy', 'Chiết Giang'],
    capital: 'Minh Đình (Thủ đô Đế quốc)',
    militaryRegion: 'Quân khu Trùng Châu & Quân khu Kinh Đô (Minh Đình)',
    specialNote: 'Tọa lạc Đặc khu Thủ đô Minh Đình và Fab chip nhớ SK Hynix Vô Tích',
    center: [31.6, 119.3],
    focusZoom: 6,
    populationMillions: 251.9,
    darkFill: '#A855F7',
    lightFill: '#7E22CE',
    strokeColor: '#C084FC',
    summary:
      'Trục lõi chính trị – tài chính – bán dẫn của Đế quốc dọc châu thổ Trường Giang, quy tụ Kinh đô Minh Đình, siêu cảng Thượng Hải và vành đai công nghệ cao Giang Nam.',
  },
  {
    id: 'mong-chau',
    index: '03',
    name: 'Mộng Châu',
    provinces: ['Hồ Bắc', 'Hồ Nam', 'Giang Tây'],
    capital: 'Vũ Hán',
    militaryRegion: 'Quân khu Mộng Châu',
    specialNote: 'Hành lang trung lưu Trường Giang · Viện Nghiên cứu Robot học Quốc gia',
    center: [28.9, 113.3],
    focusZoom: 6,
    populationMillions: 178.7,
    darkFill: '#06B6D4',
    lightFill: '#0891B2',
    strokeColor: '#22D3EE',
    summary:
      'Khu vực hồ Động Đình – Bà Dương và ngã ba Trường Giang – Hán Thủy; trung tâm cơ khí tự động hóa, giao thông xuyên trục và dự bị chiến lược nội địa.',
  },
  {
    id: 'nhung-chau',
    index: '04',
    name: 'Nhung Châu',
    provinces: ['Quảng Đông (Hồng Kông, Ma Cao)', 'Quảng Tây', 'Hải Nam', 'Phúc Kiến'],
    capital: 'Quảng Châu',
    militaryRegion: 'Quân khu Nhung Châu',
    specialNote: 'Mặt tiền Biển Đông & Eo biển đối diện Takasogo (CHND Nhật)',
    center: [23.8, 113.2],
    focusZoom: 6,
    populationMillions: 250.4,
    darkFill: '#10B981',
    lightFill: '#059669',
    strokeColor: '#34D399',
    summary:
      'Vùng duyên hải Hoa Nam bao trọn Châu thổ Châu Giang (Quảng Châu, Thâm Quyến, Hồng Kông, Ma Cao), Phúc Kiến, Quảng Tây và đảo tiền tiêu Hải Nam.',
  },
  {
    id: 'kim-chau',
    index: '05',
    name: 'Kim Châu',
    provinces: ['Hắc Long Giang', 'Cát Lâm', 'Liêu Ninh', 'Đông Nội Mông'],
    capital: 'Thẩm Dương',
    militaryRegion: 'Quân khu Kim Châu',
    specialNote: 'Toàn bộ Mãn Châu mở rộng · Giáp Liên Xô & CHLB Triều Tiên',
    center: [45.6, 124.2],
    focusZoom: 5,
    populationMillions: 114.8,
    darkFill: '#F59E0B',
    lightFill: '#D97706',
    strokeColor: '#FBBF24',
    summary:
      'Toàn bộ vùng Mãn Châu gồm 3 tỉnh Đông Bắc và Đông Nội Mông; căn cứ công nghiệp nặng, luyện kim, chế tạo máy và tuyến phòng thủ biên giới Đông Bắc.',
  },
  {
    id: 'phong-chau',
    index: '06',
    name: 'Phong Châu',
    provinces: ['Thanh Hải', 'Cam Túc', 'Ninh Hạ', 'Thiểm Tây', 'Tây & Trung Nội Mông'],
    capital: 'Tây An · Lan Châu',
    militaryRegion: 'Quân khu Phong Châu',
    specialNote: 'Tọa lạc Đặc khu Spacetrek Collective (Tây An) & Nhiệt điện Mặt Trời Gobi',
    center: [37.9, 103.5],
    focusZoom: 5,
    populationMillions: 95.1,
    darkFill: '#EC4899',
    lightFill: '#BE185D',
    strokeColor: '#F472B6',
    summary:
      'Vùng Quan Trung – Hành lang Hà Tây – Tây & Trung Nội Mông và cao nguyên Thanh Hải; nơi đặt thành phố học thuật Spacetrek Collective và siêu tổ hợp điện mặt trời Gobi.',
  },
  {
    id: 'viet-chau',
    index: '07',
    name: 'Việt Châu',
    provinces: ['Tứ Xuyên', 'Trùng Khánh', 'Vân Nam', 'Quý Châu'],
    capital: 'Thành Đô · Trùng Khánh',
    militaryRegion: 'Quân khu Việt Châu',
    specialNote: 'Bồn địa Thiên Phủ · Cửa ngõ đường bộ Đông Nam Á',
    center: [28.4, 103.8],
    focusZoom: 6,
    populationMillions: 211.7,
    darkFill: '#14B8A6',
    lightFill: '#0D9488',
    strokeColor: '#2DD4BF',
    summary:
      'Vùng Tây Nam giàu thủy điện, công nghiệp hàng không vũ trụ và hậu cứ chiến lược Thành Đô – Trùng Khánh nối thẳng xuống Vân Nam và Quý Châu.',
  },
  {
    id: 'luong-chau',
    index: '08',
    name: 'Lương Châu',
    provinces: ['Tân Cương', 'Ngoại Mông', 'Tuva'],
    capital: 'Ô Lỗ Mộc Tề · Khố Luân',
    militaryRegion: 'Quân khu Lương Châu',
    specialNote: 'Trải dài tới Tuva cực bắc · Hành lang lục địa giáp Liên Xô',
    center: [44.8, 94.6],
    focusZoom: 4,
    populationMillions: 31.9,
    darkFill: '#EAB308',
    lightFill: '#CA8A04',
    strokeColor: '#FDE047',
    summary:
      'Châu có diện tích rộng lớn nhất Đế quốc gồm Tân Cương, Ngoại Mông và Tuva; kho dự trữ tài nguyên năng lượng, khoáng sản và tuyến biên phòng chiều sâu giáp Liên Xô.',
  },
  {
    id: 'phat-chau',
    index: '09',
    name: 'Phật Châu',
    provinces: ['Tây Tạng'],
    capital: 'Lhasa',
    militaryRegion: 'Quân khu Phật Châu',
    specialNote: 'Cao nguyên Thanh Tạng · Tuyến phòng thủ dãy Himalaya',
    center: [31.5, 88.4],
    focusZoom: 5,
    populationMillions: 3.9,
    darkFill: '#8B5CF6',
    lightFill: '#6D28D9',
    strokeColor: '#A78BFA',
    summary:
      'Toàn bộ Cao nguyên Tây Tạng với độ cao trung bình trên 4.500 m; tháp nước châu Á, tuyến phòng thủ biên giới Himalaya và trung tâm bảo tồn văn hóa Tạng.',
  },
];

export const IMPERIAL_GIS_POIS: ImperialGisPoi[] = [
  // =========================================================================
  // 3 ĐẶC KHU HÀNH CHÍNH RIÊNG (SARs)
  // =========================================================================
  {
    id: 'sar-mingting',
    name: 'Đặc khu Hành chính Minh Đình (Thủ đô Đế quốc)',
    shortLabel: 'Đặc khu Minh Đình',
    category: 'sar',
    categoryLabel: 'Đặc khu Hành chính · Thủ đô',
    chauId: 'trung-chau',
    provinceName: 'Đặc khu Minh Đình (Trùng Châu)',
    coords: [32.0603, 118.7969],
    imageUrl: '/assets/aistudio/image_857a7ff4.png',
    imageAlt: 'Chân dung chính thức Hoàng đế Trung Hoa Đế quốc tại Thủ đô Minh Đình',
    summary:
      'Thủ đô hiến định của Trung Hoa Đế quốc (tọa lạc tại vùng Nam Kinh), đặt trụ sở Triều đình Hoàng đế Trần Chiêu Khiên, Ngũ Viện, 15 Bộ cốt lõi và Bộ Tư lệnh Quân khu Kinh Đô.',
    specs: [
      { label: 'Quy chế', value: 'Đặc khu Thủ đô Trực thuộc Trung ương' },
      { label: 'Quân khu riêng', value: 'Quân khu Kinh Đô (Minh Đình)' },
      { label: 'Thể chế', value: 'Hoàng vị · Chấp Chính Quan · Ngũ Viện' },
      { label: 'Tọa độ chuẩn', value: '32.0603°N, 118.7969°E' },
    ],
    highlights: [
      'Đầu não hành chính, lập pháp và trung tâm dự trữ Bản vị Vàng (1 troy ounce = 28.100 CN¥).',
      'Kết nối trực tiếp trục công nghiệp – bán dẫn Vô Tích, Tô Châu và siêu cảng Thượng Hải dọc hạ lưu Trường Giang.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'sar-spacetrek',
    name: 'Đặc khu Hành chính Spacetrek Collective (TP Học thuật Tây An)',
    shortLabel: 'Spacetrek Collective',
    category: 'sar',
    categoryLabel: 'Đặc khu Hành chính · Khoa học Siêu quốc gia',
    chauId: 'phong-chau',
    provinceName: 'Đặc khu Spacetrek (Thiểm Tây · Phong Châu)',
    coords: [34.142, 108.842],
    imageUrl: '/assets/aistudio/image_f063d6d7.png',
    imageAlt: 'Quảng trường Trung tâm Thâm Không Liên Hiệp tại Thành phố Học thuật Tây An',
    summary:
      'Đặc khu bán tự trị thành lập thập niên 1970 ở tây nam cố đô Tây An theo Hiến chương 14/10/1970 (bảo trợ UNESCO), quy tụ hàng chục nghìn học giả từ hơn 90 quốc gia dưới sự điều hành của Chủ tịch Chase C. Briscoe.',
    specs: [
      { label: 'Quy chế', value: 'Đặc khu Tri thức Bán tự trị · Luật SHTT riêng' },
      { label: 'Hai Trụ cột', value: 'Viện Thâm Không ↔ Học viện Tinh Cự (1974)' },
      { label: 'Vị trí địa lý', value: 'Đồng bằng Quan Trung · Chân dãy Tần Lĩnh' },
      { label: 'Tọa độ chuẩn', value: '34.1420°N, 108.8420°E' },
    ],
    highlights: [
      'Không có công nghiệp nặng hay trung tâm thương mại đại trà; vận hành bằng mạng giao thông ngầm xanh sạch.',
      'Phóng to xuống mức 500 m – 2 km để xem riêng 3 khu công trình lõi (Quảng trường, Viện Thâm Không và Học viện Tinh Cự).',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'sar-beijing',
    name: 'Đặc khu Hành chính Bắc Kinh (Thành phố)',
    shortLabel: 'Đặc khu Bắc Kinh',
    category: 'sar',
    categoryLabel: 'Đặc khu Hành chính · Cố đô Phương Bắc',
    chauId: 'chieu-chau',
    provinceName: 'Đặc khu Bắc Kinh (Chiếu Châu)',
    coords: [39.9042, 116.4074],
    summary:
      'Đặc khu thành phố trực thuộc đặc biệt tại Hoa Bắc, giữ vai trò trung tâm bảo tồn di sản cố đô, đầu mối đường sắt cao tốc kết nối Kim Châu – Chiếu Châu – Phong Châu và trung tâm học thuật phương Bắc.',
    specs: [
      { label: 'Quy chế', value: 'Đặc khu Hành chính Thành phố (Chiếu Châu)' },
      { label: 'Dân số vùng lõi', value: '~22,8 triệu cư dân' },
      { label: 'Vai trò chiến lược', value: 'Đầu mối Hoa Bắc · Văn hóa & Ngoại giao' },
      { label: 'Tọa độ chuẩn', value: '39.9042°N, 116.4074°E' },
    ],
    highlights: [
      'Kết hợp chặt chẽ cùng cảng Thiên Tân tạo thành cực tăng trưởng lớn nhất miền Bắc Đế quốc.',
      'Nơi tập trung cụm trường đại học nghiên cứu hàng đầu phương Bắc và hệ thống kho lưu trữ lịch sử quốc gia.',
    ],
    minZoomVisible: 4,
  },

  // =========================================================================
  // 10 BỘ TƯ LỆNH QUÂN KHU (9 CHÂU + QUÂN KHU KINH ĐÔ MINH ĐÌNH)
  // =========================================================================
  {
    id: 'mil-capital',
    name: 'Quân khu Kinh Đô (Minh Đình)',
    shortLabel: 'QK Kinh Đô',
    category: 'military',
    categoryLabel: 'Quân khu Đặc biệt · Phòng thủ Thủ đô',
    chauId: 'trung-chau',
    provinceName: 'Đặc khu Minh Đình',
    coords: [32.025, 118.885],
    summary:
      'Bộ Tư lệnh Quân khu riêng biệt trực thuộc Hoàng đế và Bộ Chiến tranh, chuyên trách bảo vệ Thủ đô Minh Đình, Ngũ Viện, Kho Dự trữ Vàng Hoàng gia và hành lang phòng không – phòng thủ cửa ngõ Kinh đô.',
    specs: [
      { label: 'Phạm vi trách nhiệm', value: 'Đặc khu Minh Đình & Vành đai Bảo vệ Kinh Đô' },
      { label: 'Trực thuộc', value: 'Bộ Tổng Tham mưu Hoàng gia · Minh Đình' },
      { label: 'Cấp sẵn sàng', value: 'Thường trực Bậc Nhất · Độc lập với QK Trùng Châu' },
    ],
    highlights: [
      'Phối hợp tác chiến hiệp đồng cùng Quân khu Trùng Châu nhưng có chuỗi chỉ huy riêng trực tiếp bảo vệ nguyên thủ và Ngũ Viện.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'mil-chieu',
    name: 'Quân khu Chiếu Châu',
    shortLabel: 'QK Chiếu Châu',
    category: 'military',
    categoryLabel: 'Bộ Tư lệnh Quân khu Cấp Châu',
    chauId: 'chieu-chau',
    provinceName: 'Sơn Đông (Tế Nam)',
    coords: [36.668, 117.02],
    summary:
      'Phụ trách phòng thủ toàn bộ Chiếu Châu (Bắc Kinh, Thiên Tân, Hà Bắc, Sơn Tây, Sơn Đông, Hà Nam), bảo vệ vịnh Bột Hải, tuyến hạm đội Bắc Hải và cơ động chi viện Hoa Bắc.',
    specs: [
      { label: 'Sở chỉ huy', value: 'Tế Nam (Sơn Đông) · Sở tiền phương Thiên Tân' },
      { label: 'Địa bàn', value: '6 tỉnh/thành Chiếu Châu & Vịnh Bột Hải' },
      { label: 'Trọng tâm', value: 'Phòng thủ bờ biển Hoàng Hải & Hậu cần đường sắt' },
    ],
    highlights: [
      'Đảm bảo hành lang cơ động lục quân từ Trung Nguyên ra bán đảo Sơn Đông và vùng thủ phủ phương Bắc.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'mil-trung',
    name: 'Quân khu Trùng Châu',
    shortLabel: 'QK Trùng Châu',
    category: 'military',
    categoryLabel: 'Bộ Tư lệnh Quân khu Cấp Châu',
    chauId: 'trung-chau',
    provinceName: 'Thượng Hải · Giang Tô',
    coords: [31.23, 121.474],
    summary:
      'Phụ trách phòng thủ Hoa Đông (Giang Tô, Thượng Hải, An Huy, Chiết Giang), bảo vệ tuyến hàng hải Biển Hoa Đông, cụm công nghiệp bán dẫn Vô Tích – Tô Châu và cửa sông Trường Giang.',
    specs: [
      { label: 'Sở chỉ huy', value: 'Thượng Hải · Hạm đội Hoa Đông (Ninh Ba)' },
      { label: 'Địa bàn', value: '4 tỉnh/thành Trùng Châu' },
      { label: 'Trọng tâm', value: 'Hải – Không quân Hoa Đông & Bảo vệ chuỗi bán dẫn' },
    ],
    highlights: [
      'Tạo tuyến phòng thủ vòng ngoài hướng Biển Hoa Đông hỗ trợ cho Quân khu Kinh Đô ở nội địa Minh Đình.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'mil-mong',
    name: 'Quân khu Mộng Châu',
    shortLabel: 'QK Mộng Châu',
    category: 'military',
    categoryLabel: 'Bộ Tư lệnh Quân khu Cấp Châu',
    chauId: 'mong-chau',
    provinceName: 'Hồ Bắc (Vũ Hán)',
    coords: [30.593, 114.305],
    summary:
      'Bộ Tư lệnh trung tâm nội địa quản lý Hồ Bắc, Hồ Nam và Giang Tây; đóng vai trò lực lượng dự bị chiến lược cơ động đường không và đường sắt tốc độ cao chi viện bốn hướng.',
    specs: [
      { label: 'Sở chỉ huy', value: 'Vũ Hán (Hồ Bắc)' },
      { label: 'Địa bàn', value: 'Hồ Bắc · Hồ Nam · Giang Tây' },
      { label: 'Trọng tâm', value: 'Dự bị Chiến lược Trung Nguyên & Đổ bộ đường không' },
    ],
    highlights: [
      'Bảo vệ hành lang Trường Giang trung lưu nối thẳng về Minh Đình cùng các cơ sở công nghiệp quốc phòng nội địa.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'mil-nhung',
    name: 'Quân khu Nhung Châu',
    shortLabel: 'QK Nhung Châu',
    category: 'military',
    categoryLabel: 'Bộ Tư lệnh Quân khu Cấp Châu',
    chauId: 'nhung-chau',
    provinceName: 'Quảng Đông (Quảng Châu)',
    coords: [23.129, 113.264],
    summary:
      'Quản lý mặt trận Hoa Nam gồm Quảng Đông (Hồng Kông, Ma Cao), Quảng Tây, Hải Nam và Phúc Kiến; giám sát trực diện eo biển đối diện đảo Takasogo (CHND Nhật) và Biển Đông.',
    specs: [
      { label: 'Sở chỉ huy', value: 'Quảng Châu · Căn cứ Hải quân Hải Nam – Hạ Môn' },
      { label: 'Địa bàn', value: '4 tỉnh Nhung Châu & Vùng biển Hoa Nam' },
      { label: 'Trọng tâm', value: 'Phòng thủ eo biển Takasogo & Chủ quyền Nam Hải' },
    ],
    highlights: [
      'Nắm giữ hệ thống căn cứ hải – không quân tuyến đầu tại Phúc Kiến, Quảng Đông và đảo Hải Nam.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'mil-kim',
    name: 'Quân khu Kim Châu',
    shortLabel: 'QK Kim Châu',
    category: 'military',
    categoryLabel: 'Bộ Tư lệnh Quân khu Cấp Châu',
    chauId: 'kim-chau',
    provinceName: 'Liêu Ninh (Thẩm Dương)',
    coords: [41.805, 123.431],
    summary:
      'Quản lý toàn bộ Mãn Châu (Hắc Long Giang, Cát Lâm, Liêu Ninh, Đông Nội Mông); đảm nhận phòng thủ tuyến biên giới sông Amur – Ussuri giáp Liên Xô và biên giới CHLB Triều Tiên.',
    specs: [
      { label: 'Sở chỉ huy', value: 'Thẩm Dương (Liêu Ninh)' },
      { label: 'Địa bàn', value: 'Toàn bộ Kim Châu (Mãn Châu & Đông Nội Mông)' },
      { label: 'Trọng tâm', value: 'Tác chiến cơ giới hóa mùa đông & Biên phòng Viễn Đông' },
    ],
    highlights: [
      'Tập trung các tập đoàn quân thiết giáp hạng nặng và lưới phòng không tuyến đầu vùng Đông Bắc.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'mil-phong',
    name: 'Quân khu Phong Châu',
    shortLabel: 'QK Phong Châu',
    category: 'military',
    categoryLabel: 'Bộ Tư lệnh Quân khu Cấp Châu',
    chauId: 'phong-chau',
    provinceName: 'Cam Túc (Lan Châu)',
    coords: [36.061, 103.834],
    summary:
      'Quản lý Thanh Hải, Cam Túc, Ninh Hạ, Thiểm Tây và Tây – Trung Nội Mông; bảo vệ Hành lang Hà Tây, an ninh vòng ngoài Đặc khu Spacetrek Tây An và hạ tầng năng lượng Gobi.',
    specs: [
      { label: 'Sở chỉ huy', value: 'Lan Châu (Cam Túc)' },
      { label: 'Địa bàn', value: '5 đơn vị cấp tỉnh Phong Châu' },
      { label: 'Trọng tâm', value: 'An ninh Hành lang Hà Tây & Phòng thủ tên lửa chiến lược' },
    ],
    highlights: [
      'Chốt chặn kết nối giữa vùng trung tâm nội địa với Lương Châu và Phật Châu.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'mil-viet',
    name: 'Quân khu Việt Châu',
    shortLabel: 'QK Việt Châu',
    category: 'military',
    categoryLabel: 'Bộ Tư lệnh Quân khu Cấp Châu',
    chauId: 'viet-chau',
    provinceName: 'Tứ Xuyên (Thành Đô)',
    coords: [30.659, 104.066],
    summary:
      'Quản lý Tứ Xuyên, Trùng Khánh, Vân Nam và Quý Châu; bảo vệ tuyến biên giới Tây Nam (Myanmar, Lào, Việt Nam) đồng thời làm hậu phương chi viện trực tiếp lên Phật Châu.',
    specs: [
      { label: 'Sở chỉ huy', value: 'Thành Đô (Tứ Xuyên)' },
      { label: 'Địa bàn', value: 'Tứ Xuyên · Trùng Khánh · Vân Nam · Quý Châu' },
      { label: 'Trọng tâm', value: 'Hậu cần chiến lược Tây Nam & Chi viện Cao nguyên' },
    ],
    highlights: [
      'Nắm giữ hệ thống công nghiệp hàng không và cơ khí quốc phòng phân tán sâu trong bồn địa Tứ Xuyên – Trùng Khánh.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'mil-luong',
    name: 'Quân khu Lương Châu',
    shortLabel: 'QK Lương Châu',
    category: 'military',
    categoryLabel: 'Bộ Tư lệnh Quân khu Cấp Châu',
    chauId: 'luong-chau',
    provinceName: 'Tân Cương (Ô Lỗ Mộc Tề)',
    coords: [43.825, 87.617],
    summary:
      'Quân khu có diện tích lớn nhất Đế quốc, phụ trách Tân Cương, Ngoại Mông và Tuva; bảo vệ đường biên giới dài hàng nghìn km giáp Liên Xô từ dãy Pamir qua Altai tới thượng nguồn Yenisei.',
    specs: [
      { label: 'Sở chỉ huy', value: 'Ô Lỗ Mộc Tề · Sở tiền phương Khố Luân (Ngoại Mông)' },
      { label: 'Địa bàn', value: 'Tân Cương · Ngoại Mông · Tuva' },
      { label: 'Trọng tâm', value: 'Tác chiến cơ động sa mạc – thảo nguyên & Biên phòng Bắc Á' },
    ],
    highlights: [
      'Phối hợp mạng lưới radar cảnh báo sớm tầm xa và các sư đoàn cơ giới bảo vệ hành lang năng lượng Âu – Á.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'mil-phat',
    name: 'Quân khu Phật Châu',
    shortLabel: 'QK Phật Châu',
    category: 'military',
    categoryLabel: 'Bộ Tư lệnh Quân khu Cấp Châu',
    chauId: 'phat-chau',
    provinceName: 'Tây Tạng (Lhasa)',
    coords: [29.652, 91.172],
    summary:
      'Quản lý toàn bộ Tây Tạng (Phật Châu); chuyên trách tác chiến sơn cước độ cao trên 4.500 m dọc dãy Himalaya giáp Ấn Độ, Nepal và Bhutan.',
    specs: [
      { label: 'Sở chỉ huy', value: 'Lhasa (Tây Tạng)' },
      { label: 'Địa bàn', value: 'Toàn bộ Phật Châu (Cao nguyên Tây Tạng)' },
      { label: 'Trọng tâm', value: 'Phòng thủ biên giới Himalaya & Hậu cần đường sắt cao nguyên' },
    ],
    highlights: [
      'Trang bị lực lượng cơ giới hóa thích nghi oxy loãng và hệ thống sân bay – đường sắt nối liền với Phong Châu, Việt Châu.',
    ],
    minZoomVisible: 4,
  },

  // =========================================================================
  // KHU HỌC VIỆN & VIỆN NGHIÊN CỨU (KÈM ẢNH TỪ CÁC HỒ SƠ TRƯỚC)
  // =========================================================================
  {
    id: 'acad-spacetrek-plaza',
    name: 'Quảng trường Trung tâm · Trụ sở Thâm Không Liên Hiệp',
    shortLabel: 'Quảng trường Tây An',
    category: 'academy',
    categoryLabel: 'Tổ hợp Học thuật · Spacetrek Collective',
    chauId: 'phong-chau',
    provinceName: 'Đặc khu Spacetrek · Thiểm Tây',
    coords: [34.152, 108.858],
    imageUrl: '/assets/aistudio/image_f063d6d7.png',
    imageAlt: 'Quảng trường trung tâm trụ sở Thâm Không Liên Hiệp tại Thành phố Học thuật Tây An',
    summary:
      'Quảng trường biểu tượng của Thành phố Học thuật Tây An với quả cầu toàn ảnh quỹ đạo và tuyến cầu trên cao, nơi hội tụ hàng chục nghìn nhà khoa học từ hơn 90 quốc gia.',
    specs: [
      { label: 'Vị trí', value: 'Khu trung tâm TP Học thuật Tây An (Tây Nam cố đô)' },
      { label: 'Quy mô cư dân', value: '> 90 quốc tịch · Học giả & kỹ sư toàn cầu' },
      { label: 'Quy hoạch', value: 'Giao thông ngầm xanh sạch · Tựa lưng dãy Tần Lĩnh' },
    ],
    highlights: [
      'Điểm giao kết hành chính công khai của Hội đồng Quản trị Thâm Không Liên Hiệp dưới sự bảo trợ của UNESCO.',
    ],
    minZoomVisible: 6,
  },
  {
    id: 'acad-spacetrek-institute',
    name: 'Viện Nghiên cứu Thâm Không (Spacetrek Research Institute)',
    shortLabel: 'Viện Thâm Không',
    category: 'academy',
    categoryLabel: 'Viện Nghiên cứu Nền tảng · Trụ cột 01',
    chauId: 'phong-chau',
    provinceName: 'Đặc khu Spacetrek · Thiểm Tây',
    coords: [34.132, 108.822],
    imageUrl: '/assets/aistudio/image_b6e32a61.png',
    imageAlt: 'Sảnh chính Viện Nghiên cứu Thâm Không với bệ điều phối toàn ảnh và các vòm nghiên cứu',
    summary:
      'Trụ cột 01 của Thâm Không Liên Hiệp, đảm nhiệm các siêu dự án khoa học nền tảng tầm nhìn 20–50 năm về đẩy không gian sâu, siêu dẫn cực hạn, khoa học nhận thức và mô phỏng khí hậu.',
    specs: [
      { label: 'Tầm nhìn dự án', value: 'Siêu dự án liên ngành 20–50 năm' },
      { label: 'Cơ chế tài chính', value: 'Quỹ Ủy thác Đa phương độc lập (4 trụ vốn)' },
      { label: 'Vai trò quốc tế', value: 'Trung tâm đàm phán hiệp ước chia sẻ dữ liệu khoa học' },
    ],
    highlights: [
      'Trực tiếp tiếp nhận sinh viên năm cuối xuất sắc từ Học viện Tinh Cự vào các nhóm nghiên cứu thực chiến.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'acad-startorch',
    name: 'Học viện Tinh Cự (Startorch Academy · Est. 1974)',
    shortLabel: 'Học viện Tinh Cự',
    category: 'academy',
    categoryLabel: 'Đại học Hàng đầu Thế giới · Trụ cột 02',
    chauId: 'phong-chau',
    provinceName: 'Đặc khu Spacetrek · Thiểm Tây',
    coords: [34.118, 108.876],
    imageUrl: '/assets/aistudio/image_29c2fe47.png',
    imageAlt: 'Toàn cảnh khuôn viên Học viện Tinh Cự với các vòng cung quỹ đạo trắng và xanh ngọc',
    summary:
      'Thành lập năm 1974 làm cánh tay đào tạo kế cận của Thâm Không Liên Hiệp, đứng đầu thế giới năm 2023 trên cả ba lĩnh vực Kỹ thuật, Khoa học và Xã hội học nhờ giáo trình liên ngành bắt buộc.',
    specs: [
      { label: 'Năm thành lập', value: '1974 · Vành đai Học thuật Tây An' },
      { label: 'Triết lý đào tạo', value: 'STEM học Đạo đức & Thể chế ↔ Xã hội học Mô hình toán' },
      { label: 'Vị thế', value: 'Top 1 toàn cầu về đào tạo liên ngành công nghệ – xã hội' },
    ],
    highlights: [
      'Văn bằng Học viện Tinh Cự được mệnh danh là "tấm hộ chiếu quyền lực" trong giới nghiên cứu toàn cầu.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'acad-wuhan-robotics',
    name: 'Viện Nghiên cứu Robot học Quốc gia (Vũ Hán)',
    shortLabel: 'Viện Robot Vũ Hán',
    category: 'academy',
    categoryLabel: 'Viện Nghiên cứu Kỹ thuật · Công khai',
    chauId: 'mong-chau',
    provinceName: 'Hồ Bắc (Cách Vũ Hán 37 km)',
    coords: [30.485, 114.668],
    imageUrl: '/assets/aistudio/IMG_0015_03adeff8.webp',
    imageAlt: 'Khuôn viên Viện Nghiên cứu Robot học Quốc gia tọa lạc tại vùng đồi cách Vũ Hán 37 km',
    summary:
      'Tổ hợp nghiên cứu cơ khí siêu chính xác, truyền động harmonic, hệ thống tự động hóa công nghiệp và vật liệu pin an toàn thế hệ mới nằm tại vùng đồi ngoại ô cách trung tâm Vũ Hán 37 km.',
    specs: [
      { label: 'Địa điểm', value: 'Vùng đồi cách Vũ Hán 37 km · Mộng Châu' },
      { label: 'Lĩnh vực công khai', value: 'Robot công nghiệp · Cơ khí chính xác · Pin LTO/Niobium' },
      { label: 'Kết nối', value: 'Hành lang công nghiệp Trường Giang Vũ Hán – Minh Đình' },
    ],
    highlights: [
      'Cơ sở kiểm định dây chuyền tự động hóa công suất cao phục vụ chuỗi cung ứng cơ – điện tử nội địa.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'acad-mingting-uni',
    name: 'Quốc lập Minh Đình Đại học & Viện Hàn lâm Đế quốc',
    shortLabel: 'ĐH Quốc lập Minh Đình',
    category: 'academy',
    categoryLabel: 'Học viện Quốc gia · Thủ đô',
    chauId: 'trung-chau',
    provinceName: 'Đặc khu Minh Đình (Trùng Châu)',
    coords: [32.056, 118.778],
    summary:
      'Định chế đại học và hàn lâm lâu đời nhất tại Kinh đô Minh Đình, phối hợp trực tiếp cùng Khảo Thí Viện trong chuẩn hóa học thuật, luật hiến định và nghiên cứu khoa học cơ bản.',
    specs: [
      { label: 'Vị trí', value: 'Trung tâm Đặc khu Minh Đình' },
      { label: 'Trọng tâm', value: 'Khoa học Cơ bản · Pháp trị Hiến định · Khảo thí Quốc gia' },
    ],
    highlights: [
      'Đầu mối hợp tác trao đổi học giả trực tiếp với Học viện Tinh Cự (Tây An) và cụm đại học Bắc Kinh.',
    ],
    minZoomVisible: 6,
  },
  {
    id: 'acad-beijing-cluster',
    name: 'Cụm Học viện Thanh Hoa – Bắc Kinh',
    shortLabel: 'Cụm ĐH Bắc Kinh',
    category: 'academy',
    categoryLabel: 'Cụm Đại học Trọng điểm Phương Bắc',
    chauId: 'chieu-chau',
    provinceName: 'Đặc khu Bắc Kinh (Chiếu Châu)',
    coords: [39.998, 116.326],
    summary:
      'Khu đô thị đại học phía tây bắc Đặc khu Bắc Kinh, trung tâm đào tạo hàng đầu về kỹ thuật thông tin, toán ứng dụng, kiến trúc và sử học Trung Hoa.',
    specs: [
      { label: 'Vị trí', value: 'Quận Hải Điến · Đặc khu Bắc Kinh' },
      { label: 'Trọng tâm', value: 'Toán – Tin · Vật lý Ứng dụng · Nhân văn & Sử học' },
    ],
    highlights: [
      'Cung ứng nguồn kỹ sư chủ lực cho vành đai công nghệ cao Hoa Bắc và bán đảo Sơn Đông.',
    ],
    minZoomVisible: 6,
  },

  // =========================================================================
  // FAB CHIP NHỚ SK HYNIX VÔ TÍCH & NHIỆT ĐIỆN MẶT TRỜI GOBI
  // =========================================================================
  {
    id: 'fab-sk-hynix-wuxi',
    name: 'Fab Chip nhớ SK Hynix — Vô Tích (Wuxi)',
    shortLabel: 'SK Hynix Vô Tích',
    category: 'semiconductor',
    categoryLabel: 'Tổ hợp Bán dẫn · Fab Chip nhớ DRAM',
    chauId: 'trung-chau',
    provinceName: 'Giang Tô (TP Vô Tích · Trùng Châu)',
    coords: [31.545, 120.382],
    summary:
      'Siêu nhà máy chế tạo chip nhớ bán dẫn (DRAM & bộ nhớ băng thông cao) của SK Hynix đặt tại Khu Công nghệ Cao Tân Ngô, thành phố Vô Tích (Giang Tô), là một trong những mắt xích sản xuất bộ nhớ lớn nhất châu Á.',
    specs: [
      { label: 'Chủ đầu tư / Vận hành', value: 'SK Hynix (Liên kết chuỗi cung ứng Trùng Châu)' },
      { label: 'Sản phẩm lõi', value: 'Wafer DRAM 300 mm · Chip nhớ hiệu năng cao' },
      { label: 'Vị trí', value: 'Khu Công nghệ Cao Vô Tích · Giang Tô (Trùng Châu)' },
      { label: 'Tọa độ chuẩn', value: '31.5450°N, 120.3820°E' },
    ],
    highlights: [
      'Nằm ngay trục đường sắt cao tốc Minh Đình – Vô Tích – Tô Châu – Thượng Hải, tiếp cận nguồn nước siêu tinh khiết và lưới điện ổn định.',
      'Phóng to xuống tỷ lệ 500 m – 2 km để quan sát rõ cụm khu công nghiệp bán dẫn phía đông nam Vô Tích.',
    ],
    minZoomVisible: 4,
  },
  {
    id: 'solar-gobi-csp',
    name: 'Tổ hợp Nhà máy Điện Nhiệt Mặt Trời (CSP) Sa mạc Gobi — Đôn Hoàng',
    shortLabel: 'Nhiệt điện Mặt Trời Gobi',
    category: 'solar',
    categoryLabel: 'Siêu Dự án Năng lượng · Nhiệt điện Mặt Trời (CSP)',
    chauId: 'phong-chau',
    provinceName: 'Cam Túc (Sa mạc Gobi · Đôn Hoàng)',
    coords: [40.075, 94.42],
    summary:
      'Siêu tổ hợp điện nhiệt mặt trời tập trung (Concentrating Solar Power) quy mô gigawatt đặt trên bình nguyên sa mạc Gobi phía tây Đôn Hoàng (Cam Túc), sử dụng hàng chục nghìn gương định nhật hội tụ nhiệt vào tháp muối nóng chảy phát điện liên tục 24/7.',
    specs: [
      { label: 'Công nghệ lõi', value: 'Tháp thu nhiệt muối nóng chảy (Molten-Salt CSP)' },
      { label: 'Công suất thiết kế', value: '1.200 MW tổ hợp + Lưu trữ nhiệt 15 giờ ban đêm' },
      { label: 'Vị trí Gobi', value: 'Sa mạc Gobi · Tây Đôn Hoàng (Cam Túc · Phong Châu)' },
      { label: 'Tọa độ chuẩn', value: '40.0750°N, 94.4200°E' },
    ],
    highlights: [
      'Tận dụng trên 3.200 giờ nắng/năm và độ trong khí quyển cực cao của sa mạc Gobi để cấp điện nền sạch qua đường dây siêu cao áp HVDC về Phong Châu và Trùng Châu.',
      'Hoạt động ổn định xuyên đêm nhờ bể tích trữ muối nitrat nóng chảy trên 560°C.',
    ],
    minZoomVisible: 4,
  },

  // =========================================================================
  // CÁC KHU CÔNG NGHIỆP TRỌNG ĐIỂM KHẮP CÁC CHÂU (CÓ ICON BẤM XEM TÓM TẮT)
  // =========================================================================
  {
    id: 'ind-shenyang-anshan',
    name: 'Tổ hợp Công nghiệp Nặng Thẩm Dương – An Sơn',
    shortLabel: 'KCN Thẩm Dương – An Sơn',
    category: 'industrial',
    categoryLabel: 'Khu Công nghiệp Nặng · Kim Châu',
    chauId: 'kim-chau',
    provinceName: 'Liêu Ninh (Kim Châu)',
    coords: [41.11, 122.99],
    summary:
      'Cụm luyện kim thép hợp kim đặc chủng, chế tạo máy công cụ CNC cỡ lớn, đầu máy đường sắt và động cơ hàng không chủ lực của toàn vùng Mãn Châu.',
    specs: [
      { label: 'Chuyên ngành', value: 'Thép đặc chủng · Máy công cụ nặng · Cơ khí quốc phòng' },
      { label: 'Thuộc Châu', value: 'Kim Châu (Liêu Ninh)' },
    ],
    highlights: [
      'Xương sống công nghiệp nặng cung cấp phôi thép và thiết bị siêu trường siêu trọng cho toàn Đế quốc.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'ind-tianjin-binhai',
    name: 'Khu Công nghiệp Cảng & Hóa dầu Thiên Tân – Binh Hải',
    shortLabel: 'KCN Thiên Tân Binh Hải',
    category: 'industrial',
    categoryLabel: 'Khu Công nghiệp Cảng Biển · Chiếu Châu',
    chauId: 'chieu-chau',
    provinceName: 'Thiên Tân (Chiếu Châu)',
    coords: [39.003, 117.71],
    summary:
      'Khu công nghiệp tổng hợp cửa ngõ vịnh Bột Hải gồm tổ hợp hóa dầu, lắp ráp hàng không dân dụng, logistics container và đóng tàu chuyên dụng.',
    specs: [
      { label: 'Chuyên ngành', value: 'Hóa dầu · Hàng không · Cảng container nước sâu' },
      { label: 'Thuộc Châu', value: 'Chiếu Châu (Thiên Tân)' },
    ],
    highlights: [
      'Cửa ngõ xuất nhập khẩu biển trực tiếp của Đặc khu Bắc Kinh và đồng bằng Hà Bắc.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'ind-shanghai-suzhou',
    name: 'Khu Công nghệ Cao & Đóng tàu Thượng Hải – Tô Châu',
    shortLabel: 'KCN Thượng Hải – Tô Châu',
    category: 'industrial',
    categoryLabel: 'Khu Công nghiệp Công nghệ Cao · Trùng Châu',
    chauId: 'trung-chau',
    provinceName: 'Thượng Hải · Giang Tô (Trùng Châu)',
    coords: [31.298, 120.72],
    summary:
      'Vành đai chế tạo vi mạch, quang khắc chính xác, dược phẩm sinh học và đóng tàu viễn dương hạng nặng lớn nhất châu thổ Trường Giang.',
    specs: [
      { label: 'Chuyên ngành', value: 'Bán dẫn · Quang học · Đóng tàu viễn dương' },
      { label: 'Thuộc Châu', value: 'Trùng Châu (Tô Châu – Thượng Hải)' },
    ],
    highlights: [
      'Liên kết trực tiếp với Fab chip nhớ SK Hynix Vô Tích tạo thành tam giác bán dẫn Giang Nam.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'ind-shenzhen-guangzhou',
    name: 'Vành đai Công nghiệp Điện tử Thâm Quyến – Quảng Châu',
    shortLabel: 'KCN Thâm Quyến – Quảng Châu',
    category: 'industrial',
    categoryLabel: 'Khu Công nghiệp Điện tử & Viễn thông · Nhung Châu',
    chauId: 'nhung-chau',
    provinceName: 'Quảng Đông (Nhung Châu)',
    coords: [22.62, 114.05],
    summary:
      'Trung tâm sản xuất phần cứng điện tử, thiết bị viễn thông, drone tự hành và logistics cảng biển nối liền Quảng Châu, Thâm Quyến, Hồng Kông và Ma Cao.',
    specs: [
      { label: 'Chuyên ngành', value: 'Điện tử tiêu dùng · Viễn thông · Tự động hóa' },
      { label: 'Thuộc Châu', value: 'Nhung Châu (Quảng Đông)' },
    ],
    highlights: [
      'Tốc độ tạo mẫu phần cứng và xuất khẩu cảng nước sâu dẫn đầu khu vực Hoa Nam.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'ind-wuhan-huangshi',
    name: 'Tổ hợp Quang điện & Ô tô Vũ Hán – Hoàng Thạch',
    shortLabel: 'KCN Vũ Hán – Quang Cốc',
    category: 'industrial',
    categoryLabel: 'Khu Công nghiệp Quang điện · Mộng Châu',
    chauId: 'mong-chau',
    provinceName: 'Hồ Bắc (Mộng Châu)',
    coords: [30.48, 114.42],
    summary:
      'Tổ hợp "Quang Cốc" chuyên sản xuất sợi quang, laser công suất cao, dây chuyền cơ khí tự động hóa và lắp ráp phương tiện vận tải dọc sông Trường Giang.',
    specs: [
      { label: 'Chuyên ngành', value: 'Quang điện · Laser công nghiệp · Ô tô & Cơ khí' },
      { label: 'Thuộc Châu', value: 'Mộng Châu (Hồ Bắc)' },
    ],
    highlights: [
      'Phối hợp chặt chẽ cùng Viện Nghiên cứu Robot học Quốc gia Vũ Hán trong tự động hóa dây chuyền.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'ind-chengdu-chongqing',
    name: 'Tổ hợp Hàng không Vũ trụ & Cơ khí Thành Đô – Trùng Khánh',
    shortLabel: 'KCN Thành Đô – Trùng Khánh',
    category: 'industrial',
    categoryLabel: 'Khu Công nghiệp Hàng không · Việt Châu',
    chauId: 'viet-chau',
    provinceName: 'Trùng Khánh · Tứ Xuyên (Việt Châu)',
    coords: [29.62, 106.52],
    summary:
      'Cụm công nghiệp chế tạo khung thân máy bay, thiết bị điện tử hàng không, xe điện và cơ khí chính xác đặt sâu trong bồn địa Tây Nam an toàn chiến lược.',
    specs: [
      { label: 'Chuyên ngành', value: 'Hàng không vũ trụ · Điện tử · Công nghiệp ô tô' },
      { label: 'Thuộc Châu', value: 'Việt Châu (Trùng Khánh – Tứ Xuyên)' },
    ],
    highlights: [
      'Cung cấp nguồn điện thủy điện giá rẻ dồi dào từ lưu vực thượng nguồn Trường Giang.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'ind-baotou-rareearth',
    name: 'Tổ hợp Luyện kim Đất hiếm & Vật liệu Mới Bao Đầu',
    shortLabel: 'KCN Đất hiếm Bao Đầu',
    category: 'industrial',
    categoryLabel: 'Khu Công nghiệp Vật liệu Chiến lược · Phong Châu',
    chauId: 'phong-chau',
    provinceName: 'Tây & Trung Nội Mông (Phong Châu)',
    coords: [40.657, 109.84],
    summary:
      'Trung tâm tinh luyện đất hiếm (Neodymium, Dysprosium, Niobium), nam châm vĩnh cửu hiệu năng cao và thép đường ray chiến lược của Phong Châu.',
    specs: [
      { label: 'Chuyên ngành', value: 'Tinh luyện Đất hiếm · Nam châm · Luyện kim' },
      { label: 'Thuộc Châu', value: 'Phong Châu (Tây & Trung Nội Mông)' },
    ],
    highlights: [
      'Cung ứng trực tiếp nguyên liệu đất hiếm cho ngành điện gió, động cơ chính xác và bán dẫn toàn Đế quốc.',
    ],
    minZoomVisible: 5,
  },
  {
    id: 'ind-karamay-energy',
    name: 'Tổ hợp Năng lượng & Hóa dầu Karamay – Ô Lỗ Mộc Tề',
    shortLabel: 'KCN Năng lượng Karamay',
    category: 'industrial',
    categoryLabel: 'Khu Công nghiệp Năng lượng · Lương Châu',
    chauId: 'luong-chau',
    provinceName: 'Tân Cương (Lương Châu)',
    coords: [45.58, 84.889],
    summary:
      'Cụm khai thác lọc hóa dầu, điện gió quy mô lớn và hóa chất than sạch tại bồn địa Dzungaria, cấp nhiên liệu chiến lược cho toàn khu vực Tây Bắc.',
    specs: [
      { label: 'Chuyên ngành', value: 'Lọc hóa dầu · Điện gió · Trung tâm dữ liệu khí hậu lạnh' },
      { label: 'Thuộc Châu', value: 'Lương Châu (Tân Cương)' },
    ],
    highlights: [
      'Điểm nút huyết mạch của tuyến đường ống và đường sắt xuyên lục địa Âu – Á.',
    ],
    minZoomVisible: 5,
  },
];

export const IMPERIAL_CITIES: ImperialCityMarker[] = [
  // Tier 1: Imperial Capital, SARs & Primary Megacities (visible from 1000 km / z=4)
  { id: 'city-mingting', name: 'Minh Đình', chauId: 'trung-chau', coords: [32.0603, 118.7969], tier: 1, populationLabel: '10,4 triệu', role: 'Thủ đô Đế quốc · Đặc khu Hành chính' },
  { id: 'city-beijing', name: 'Bắc Kinh', chauId: 'chieu-chau', coords: [39.9042, 116.4074], tier: 1, populationLabel: '22,8 triệu', role: 'Đặc khu Hành chính · Chiếu Châu' },
  { id: 'city-shanghai', name: 'Thượng Hải', chauId: 'trung-chau', coords: [31.2304, 121.4737], tier: 1, populationLabel: '26,8 triệu', role: 'Siêu đô thị Cảng · Trùng Châu' },
  { id: 'city-guangzhou', name: 'Quảng Châu', chauId: 'nhung-chau', coords: [23.1291, 113.2644], tier: 1, populationLabel: '19,4 triệu', role: 'Thủ phủ Nhung Châu' },
  { id: 'city-wuhan', name: 'Vũ Hán', chauId: 'mong-chau', coords: [30.5928, 114.3055], tier: 1, populationLabel: '14,2 triệu', role: 'Thủ phủ Mộng Châu' },
  { id: 'city-chengdu', name: 'Thành Đô', chauId: 'viet-chau', coords: [30.6598, 104.0633], tier: 1, populationLabel: '21,6 triệu', role: 'Thủ phủ Việt Châu' },
  { id: 'city-xian', name: 'Tây An', chauId: 'phong-chau', coords: [34.3416, 108.9398], tier: 1, populationLabel: '13,5 triệu', role: 'Trung tâm Phong Châu · Cạnh Spacetrek' },
  { id: 'city-shenyang', name: 'Thẩm Dương', chauId: 'kim-chau', coords: [41.8057, 123.4315], tier: 1, populationLabel: '9,4 triệu', role: 'Thủ phủ Kim Châu' },
  { id: 'city-urumqi', name: 'Ô Lỗ Mộc Tề', chauId: 'luong-chau', coords: [43.8256, 87.6168], tier: 1, populationLabel: '4,3 triệu', role: 'Trung tâm Lương Châu' },
  { id: 'city-ulaanbaatar', name: 'Khố Luân (Ulaanbaatar)', chauId: 'luong-chau', coords: [47.9184, 106.9177], tier: 1, populationLabel: '1,8 triệu', role: 'Đô thị trọng tâm Ngoại Mông' },
  { id: 'city-lhasa', name: 'Lhasa', chauId: 'phat-chau', coords: [29.6525, 91.1721], tier: 1, populationLabel: '0,9 triệu', role: 'Thủ phủ Phật Châu' },

  // Tier 2: Provincial Capitals & Major Economic Hubs (visible from z=5)
  { id: 'city-tianjin', name: 'Thiên Tân', chauId: 'chieu-chau', coords: [39.0842, 117.201], tier: 2, populationLabel: '14,6 triệu', role: 'Thành phố Cảng · Chiếu Châu' },
  { id: 'city-jinan', name: 'Tế Nam', chauId: 'chieu-chau', coords: [36.6512, 117.1201], tier: 2, populationLabel: '9,6 triệu', role: 'Thủ phủ Sơn Đông · QK Chiếu Châu' },
  { id: 'city-qingdao', name: 'Thanh Đảo', chauId: 'chieu-chau', coords: [36.0671, 120.3826], tier: 2, populationLabel: '10,4 triệu', role: 'Cảng biển Hoàng Hải · Sơn Đông' },
  { id: 'city-zhengzhou', name: 'Trịnh Châu', chauId: 'chieu-chau', coords: [34.7466, 113.6253], tier: 2, populationLabel: '13,1 triệu', role: 'Thủ phủ Hà Nam' },
  { id: 'city-taiyuan', name: 'Thái Nguyên', chauId: 'chieu-chau', coords: [37.8706, 112.5489], tier: 2, populationLabel: '5,5 triệu', role: 'Thủ phủ Sơn Tây' },
  { id: 'city-shijiazhuang', name: 'Thạch Gia Trang', chauId: 'chieu-chau', coords: [38.0428, 114.5149], tier: 2, populationLabel: '11,2 triệu', role: 'Thủ phủ Hà Bắc' },
  { id: 'city-hangzhou', name: 'Hàng Châu', chauId: 'trung-chau', coords: [30.2741, 120.1551], tier: 2, populationLabel: '12,6 triệu', role: 'Thủ phủ Chiết Giang' },
  { id: 'city-hefei', name: 'Hợp Phì', chauId: 'trung-chau', coords: [31.8206, 117.2272], tier: 2, populationLabel: '9,9 triệu', role: 'Thủ phủ An Huy' },
  { id: 'city-wuxi', name: 'Vô Tích', chauId: 'trung-chau', coords: [31.4912, 120.3119], tier: 2, populationLabel: '7,6 triệu', role: 'Trung tâm Bán dẫn · Fab SK Hynix' },
  { id: 'city-suzhou', name: 'Tô Châu', chauId: 'trung-chau', coords: [31.2989, 120.5853], tier: 2, populationLabel: '13,0 triệu', role: 'Đô thị Công nghiệp · Giang Tô' },
  { id: 'city-changsha', name: 'Trường Sa', chauId: 'mong-chau', coords: [28.2282, 112.9388], tier: 2, populationLabel: '10,6 triệu', role: 'Thủ phủ Hồ Nam' },
  { id: 'city-nanchang', name: 'Nam Xương', chauId: 'mong-chau', coords: [28.6829, 115.8582], tier: 2, populationLabel: '6,6 triệu', role: 'Thủ phủ Giang Tây' },
  { id: 'city-shenzhen', name: 'Thâm Quyến', chauId: 'nhung-chau', coords: [22.5431, 114.0579], tier: 2, populationLabel: '18,2 triệu', role: 'Đô thị Công nghệ · Quảng Đông' },
  { id: 'city-hongkong', name: 'Hồng Kông', chauId: 'nhung-chau', coords: [22.3193, 114.1694], tier: 2, populationLabel: '7,7 triệu', role: 'Cảng Tài chính · Quảng Đông (Nhung Châu)' },
  { id: 'city-macau', name: 'Ma Cao', chauId: 'nhung-chau', coords: [22.1987, 113.5439], tier: 2, populationLabel: '0,7 triệu', role: 'Cảng Tự do · Quảng Đông (Nhung Châu)' },
  { id: 'city-fuzhou', name: 'Phúc Châu', chauId: 'nhung-chau', coords: [26.0745, 119.2965], tier: 2, populationLabel: '8,5 triệu', role: 'Thủ phủ Phúc Kiến' },
  { id: 'city-xiamen', name: 'Hạ Môn', chauId: 'nhung-chau', coords: [24.4798, 118.0894], tier: 2, populationLabel: '5,4 triệu', role: 'Cảng Eo biển · Phúc Kiến' },
  { id: 'city-nanning', name: 'Nam Ninh', chauId: 'nhung-chau', coords: [22.817, 108.3665], tier: 2, populationLabel: '8,9 triệu', role: 'Thủ phủ Quảng Tây' },
  { id: 'city-haikou', name: 'Hải Khẩu', chauId: 'nhung-chau', coords: [20.044, 110.1999], tier: 2, populationLabel: '3,0 triệu', role: 'Thủ phủ Hải Nam' },
  { id: 'city-harbin', name: 'Cáp Nhĩ Tân', chauId: 'kim-chau', coords: [45.8038, 126.5349], tier: 2, populationLabel: '9,8 triệu', role: 'Thủ phủ Hắc Long Giang' },
  { id: 'city-changchun', name: 'Trường Xuân', chauId: 'kim-chau', coords: [43.8171, 125.3235], tier: 2, populationLabel: '9,1 triệu', role: 'Thủ phủ Cát Lâm' },
  { id: 'city-dalian', name: 'Đại Liên', chauId: 'kim-chau', coords: [38.914, 121.6147], tier: 2, populationLabel: '7,5 triệu', role: 'Cảng nước sâu · Liêu Ninh' },
  { id: 'city-lanzhou', name: 'Lan Châu', chauId: 'phong-chau', coords: [36.0611, 103.8343], tier: 2, populationLabel: '4,5 triệu', role: 'Thủ phủ Cam Túc · QK Phong Châu' },
  { id: 'city-xining', name: 'Tây Ninh', chauId: 'phong-chau', coords: [36.6171, 101.7782], tier: 2, populationLabel: '2,5 triệu', role: 'Thủ phủ Thanh Hải' },
  { id: 'city-yinchuan', name: 'Ngân Xuyên', chauId: 'phong-chau', coords: [38.4872, 106.2309], tier: 2, populationLabel: '2,9 triệu', role: 'Thủ phủ Ninh Hạ' },
  { id: 'city-hohhot', name: 'Hô Hòa Hạo Đặc', chauId: 'phong-chau', coords: [40.8424, 111.749], tier: 2, populationLabel: '3,6 triệu', role: 'Trung tâm Tây & Trung Nội Mông' },
  { id: 'city-chongqing', name: 'Trùng Khánh', chauId: 'viet-chau', coords: [29.563, 106.5516], tier: 2, populationLabel: '33,6 triệu', role: 'Thành phố Trực thuộc · Việt Châu' },
  { id: 'city-kunming', name: 'Côn Minh', chauId: 'viet-chau', coords: [24.8801, 102.8329], tier: 2, populationLabel: '8,6 triệu', role: 'Thủ phủ Vân Nam' },
  { id: 'city-guiyang', name: 'Quý Dương', chauId: 'viet-chau', coords: [26.647, 106.6302], tier: 2, populationLabel: '6,3 triệu', role: 'Thủ phủ Quý Châu' },
  { id: 'city-kyzyl', name: 'Kyzyl', chauId: 'luong-chau', coords: [51.7191, 94.4378], tier: 2, populationLabel: '0,13 triệu', role: 'Thủ phủ Tuva (Lương Châu)' },

  // Tier 3: Strategic Border, Industrial & Neighboring Cities (visible from z=6)
  { id: 'city-kashgar', name: 'Khách Thập (Kashgar)', chauId: 'luong-chau', coords: [39.4677, 75.9938], tier: 3, populationLabel: '0,8 triệu', role: 'Cửa ngõ Tây Vực · Tân Cương' },
  { id: 'city-dunhuang', name: 'Đôn Hoàng', chauId: 'phong-chau', coords: [40.1421, 94.6619], tier: 3, populationLabel: '0,2 triệu', role: 'Trạm Sa mạc Gobi · Cạnh CSP' },
  { id: 'city-tongliao', name: 'Thông Liêu', chauId: 'kim-chau', coords: [43.6525, 122.2442], tier: 3, populationLabel: '2,8 triệu', role: 'Trung tâm Đông Nội Mông' },
  { id: 'city-ningbo', name: 'Ninh Ba', chauId: 'trung-chau', coords: [29.8683, 121.544], tier: 3, populationLabel: '9,7 triệu', role: 'Siêu cảng nước sâu · Chiết Giang' },
  { id: 'city-tokyo', name: 'Tokyo', neighborName: 'CHND Nhật', coords: [35.6762, 139.6503], tier: 2, populationLabel: 'Thủ đô', role: 'Thủ đô CHND Nhật' },
  { id: 'city-taihoku', name: 'Taihoku (Takasogo)', neighborName: 'Takasogo (CHND Nhật)', coords: [25.033, 121.5654], tier: 2, populationLabel: 'Trung tâm đảo', role: 'Thủ phủ Takasogo (CHND Nhật)' },
  { id: 'city-seoul', name: 'Seoul', neighborName: 'CHLB Triều Tiên', coords: [37.5665, 126.978], tier: 2, populationLabel: 'Đô thị trung tâm', role: 'Trung tâm CHLB Triều Tiên (Thống nhất)' },
  { id: 'city-pyongyang', name: 'Bình Nhưỡng', neighborName: 'CHLB Triều Tiên', coords: [39.0392, 125.7625], tier: 3, populationLabel: 'Đô thị phía Bắc', role: 'Trung tâm hành chính phía Bắc · CHLB Triều Tiên' },
  { id: 'city-vladivostok', name: 'Vladivostok', neighborName: 'Liên Xô', coords: [43.1155, 131.8855], tier: 2, populationLabel: 'Cảng Viễn Đông', role: 'Cảng Hạm đội Thái Bình Dương · Liên Xô' },
  { id: 'city-hanoi', name: 'Hà Nội', neighborName: 'Việt Nam', coords: [21.0278, 105.8342], tier: 2, populationLabel: 'Thủ đô', role: 'Thủ đô Việt Nam' },
];

// Standard Dossier Bundle Sections (for full Amethyst archive integration & Word/Markdown export)
export const IMPERIAL_GIS_ACTORS: MapActor[] = IMPERIAL_CHAU_LIST.map((chau, idx) => ({
  id: chau.id,
  name: `${chau.name} (${chau.militaryRegion})`,
  shortName: chau.name,
  bloc: `Châu ${chau.index} · Thủ phủ ${chau.capital}`,
  alignment: `${chau.provinces.length} đơn vị cấp tỉnh · Dân số ~${chau.populationMillions.toFixed(1)} triệu`,
  threatLevel: chau.id === 'trung-chau' || chau.id === 'chieu-chau' ? 'Trung tâm' : 'Biến số',
  riskIndex: 15 + idx * 4,
  mapCoords: { x: 200 + idx * 40, y: 200 },
  summary: chau.summary,
  keySignals: [
    `Các tỉnh trực thuộc: ${chau.provinces.join(', ')}.`,
    `Lực lượng bảo vệ địa bàn: ${chau.militaryRegion}.`,
    chau.specialNote ?? `Quản trị trực tiếp theo phân cấp Ngũ Viện từ Thủ đô Minh Đình.`,
  ],
  imperialLeverage: `Tích hợp hoàn chỉnh trên bản đồ GIS Đế quốc với đầy đủ biên giới cấp Châu, biên giới tỉnh nội bộ và mạng lưới hạ tầng trọng điểm.`,
}));

export const IMPERIAL_GIS_ASSESSMENTS: AssessmentSection[] = [
  {
    index: '01',
    title: 'Cấu trúc 9 Châu Cấp Cao nhất & Bảo toàn Ranh giới Tỉnh Nội bộ',
    subtitle: 'Phân vùng Địa chính Quy mô Lục địa từ Hoàng Hải tới Tuva & Tây Tạng',
    leadParagraph:
      'Hệ thống hành chính công khai của Trung Hoa Đế quốc tổ chức lãnh thổ lục địa theo 9 Châu cấp cao nhất (Chiếu Châu, Trùng Châu, Mộng Châu, Nhung Châu, Kim Châu, Phong Châu, Việt Châu, Lương Châu và Phật Châu), đồng thời duy trì toàn vẹn đường biên giới hành chính của từng tỉnh, thành phố trực thuộc bên trong mỗi Châu để đảm bảo hiệu quả quản trị địa phương.',
    points: [
      {
        heading: 'Phân tách Chiến lược Nội Mông giữa Kim Châu và Phong Châu',
        detail:
          'Đông Nội Mông (Hô Luân Bối Nhĩ, Hưng An, Thông Liêu, Xích Phong) được hợp nhất hành chính cùng Hắc Long Giang, Cát Lâm và Liêu Ninh vào Kim Châu (Mãn Châu toàn phần), trong khi Tây và Trung Nội Mông gắn với hành lang Thanh Hải – Cam Túc – Ninh Hạ – Thiểm Tây thuộc Phong Châu.',
        evidence: 'Đảm bảo sự liền mạch về hạ tầng đường sắt Đông Bắc và tuyến phòng thủ thảo nguyên – sa mạc Gobi.',
      },
      {
        heading: 'Lương Châu mở rộng tới Ngoại Mông & Tuva và Phật Châu quản trị Tây Tạng',
        detail:
          'Lương Châu bao trọn Tân Cương, Ngoại Mông và Tuva tạo thành vành đai biên giới chiến lược rộng lớn nhất giáp trực tiếp Liên Xô; Phật Châu đảm nhận quản lý riêng toàn bộ Cao nguyên Tây Tạng dọc tuyến Himalaya.',
        evidence: 'Phản ánh đầy đủ trên cả 4 chế độ bản đồ GIS từ tỷ lệ 1.000 km đến chi tiết cấp thành phố 500 m.',
      },
    ],
  },
  {
    index: '02',
    title: 'Hệ thống 3 Đặc khu Hành chính, 10 Quân khu & Hạ tầng Công nghiệp – Học thuật',
    subtitle: 'Liên kết Trực tiếp Địa lý Thực địa với Chuỗi Bán dẫn, Năng lượng Gobi và Học viện',
    leadParagraph:
      'Song hành cùng 9 Châu, Đế quốc thiết lập 3 Đặc khu hành chính có quy chế đặc biệt (Spacetrek Collective tại Tây An, Thủ đô Minh Đình và Thành phố Bắc Kinh) cùng hệ thống 10 Quân khu gồm 9 Quân khu theo từng Châu và 1 Quân khu Kinh Đô độc lập bảo vệ Minh Đình.',
    points: [
      {
        heading: 'Cụm Bán dẫn SK Hynix Vô Tích & Siêu tổ hợp Nhiệt điện Mặt Trời Gobi',
        detail:
          'Fab chip nhớ SK Hynix tại Vô Tích (Giang Tô · Trùng Châu) đóng vai trò mắt xích cung ứng DRAM trọng yếu bên cạnh trục công nghiệp Thượng Hải – Tô Châu; trong khi Tổ hợp Nhiệt điện Mặt Trời (CSP) muối nóng chảy trên sa mạc Gobi (Đôn Hoàng · Phong Châu) cung cấp nguồn điện nền sạch quy mô gigawatt.',
        evidence: 'Toàn bộ các khu công nghiệp, nhà máy bán dẫn và trạm năng lượng đều được gắn biểu tượng tương tác bấm xem tóm tắt ngay trên bản đồ.',
      },
      {
        heading: 'Mạng lưới Học viện & Bối cảnh Địa chính trị Lân cận',
        detail:
          'Các tổ hợp học thuật lớn (Quảng trường Trung tâm Tây An, Viện Nghiên cứu Thâm Không, Học viện Tinh Cự 1974 và Viện Nghiên cứu Robot học Quốc gia Vũ Hán — mặt công khai) đều gắn hình ảnh thực địa trong pop-up. Vùng biên giới xung quanh hiển thị đầy đủ Liên Xô, CHLB Triều Tiên thống nhất và CHND Nhật bao gồm đảo Takasogo.',
        evidence: 'Dữ liệu hoàn toàn tuân thủ phân cấp Công khai (Cấp 1+), tách biệt khỏi các hồ sơ tối mật Cấp 3–4.',
      },
    ],
  },
];

export const IMPERIAL_GIS_BALANCE: BalanceMetric[] = IMPERIAL_CHAU_LIST.map((chau) => ({
  actor: `${chau.index}. ${chau.name}`,
  posture: chau.provinces.join(' · '),
  militaryIndex: chau.militaryRegion,
  economicLeverage: `~${chau.populationMillions.toFixed(1)} triệu dân`,
  thawProbability: chau.capital,
  priority: chau.specialNote ?? 'Hành chính chuẩn',
}));

export const IMPERIAL_GIS_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'gis-rec-01',
    code: 'GIS-01',
    horizon: 'short',
    horizonLabel: 'Vận hành Hệ thống',
    title: 'Khai thác 4 Chế độ Bản đồ theo Nhu cầu Tra cứu',
    target: 'Mọi tài khoản từ Cấp 1 (Công khai) trở lên',
    objective: 'Chuyển đổi linh hoạt giữa Đường phố Sáng, Đường phố Đêm, Địa lý và Phân bố dân sự mà không mất vị trí tọa độ đang xem.',
    execution: [
      'Dùng chế độ Đường phố (Sáng / Đêm) khi phóng sâu tới mức 500 m – 5 km để quan sát mạng đường bộ quanh Minh Đình, Vô Tích hay Tây An.',
      'Dùng chế độ Địa lý để đối chiếu địa hình Cao nguyên Tây Tạng, Sa mạc Gobi và đồng bằng Trường Giang.',
      'Dùng chế độ Phân bố dân sự để quan sát sự phân hóa mật độ dân cư dọc đường Hắc Hà – Đằng Xung.',
    ],
    riskTradeoff: 'Nền bản đồ không nhãn gốc giúp giữ 100% tính nhất quán lịch sử giả định mà vẫn tận dụng độ chi tiết thực địa tới 500 m.',
  },
  {
    id: 'gis-rec-02',
    code: 'GIS-02',
    horizon: 'medium',
    horizonLabel: 'Quản trị Dữ liệu',
    title: 'Tách biệt Lớp Công khai khỏi Dữ liệu Tối mật Cấp 3–4',
    target: 'Tổng cục Bản đồ Địa chính & Ban Quản trị Amethyst',
    objective: 'Đảm bảo hồ sơ GIS công khai không tiết lộ vị trí các cơ sở mật hoặc dự án bị hạn chế quyền truy cập.',
    execution: [
      'Chỉ gắn ảnh và mô tả công khai cho các học viện Spacetrek và khuôn viên công khai Viện Robot Vũ Hán.',
      'Giữ toàn bộ dữ liệu mật (như Hắc Hải Ngạn hay phân ban tuyệt mật) tách riêng trong các hồ sơ Cấp 3–4.',
    ],
    riskTradeoff: 'Cân bằng giữa mức độ phong phú trực quan cho người dùng Cấp 1 và kỷ luật bảo mật nhiều tầng của hệ thống.',
  },
];

export const IMPERIAL_GIS_POSTURES: StrategicPosture[] = [
  {
    id: 'wedge',
    name: 'Chế độ Tra cứu Hành chính · 9 Châu & 3 Đặc khu',
    tagline: 'Ưu tiên lớp biên giới Châu, biên giới tỉnh, Đặc khu và Thành phố',
    description: 'Hiển thị rành mạch toàn bộ 9 Châu, 35+ đơn vị cấp tỉnh, 3 Đặc khu hành chính và các quốc gia lân cận phủ kín khung bản đồ.',
    projectedOutcome: {
      japanRetention: 'Đầy đủ 9 Châu & tỉnh',
      dprkRetention: '3 Đặc khu nổi bật',
      encirclementRisk: 'Hiển thị rõ lân cận',
      domesticCost: 'Phân cấp Công khai C1+',
    },
    directiveSummary: 'Phù hợp cho tra cứu hành chính, đối chiếu ranh giới tỉnh và tìm nhanh tọa độ các đô thị Đế quốc.',
  },
  {
    id: 'deterrence',
    name: 'Chế độ Phòng thủ · 10 Quân khu Đế quốc',
    tagline: 'Tập trung bố trí 9 Quân khu cấp Châu & Quân khu Kinh Đô Minh Đình',
    description: 'Làm nổi bật mạng lưới Bộ Tư lệnh Quân khu từ Quân khu Kinh Đô tới các mặt trận Kim Châu, Lương Châu, Phật Châu và Nhung Châu.',
    projectedOutcome: {
      japanRetention: '10/10 Quân khu chuẩn',
      dprkRetention: 'Liên kết vùng biên',
      encirclementRisk: 'Đối chiếu rõ mặt trận',
      domesticCost: 'Dữ liệu công khai',
    },
    directiveSummary: 'Hỗ trợ quan sát tổng thể cấu trúc bố phòng lục địa và duyên hải của Quân đội Hoàng gia.',
  },
  {
    id: 'bargain',
    name: 'Chế độ Công nghiệp, Năng lượng & Học viện',
    tagline: 'Tập trung SK Hynix Vô Tích, Nhiệt điện Gobi, KCN và Hệ thống Học viện',
    description: 'Kết nối trực quan chuỗi công nghiệp bán dẫn, năng lượng sạch sa mạc Gobi và các tổ hợp học thuật có ảnh minh họa.',
    projectedOutcome: {
      japanRetention: '10+ tổ hợp KCN/Năng lượng',
      dprkRetention: '6 Học viện & Viện NC',
      encirclementRisk: 'Zoom chi tiết 500 m',
      domesticCost: 'Gắn ảnh pop-up đầy đủ',
    },
    directiveSummary: 'Lý tưởng để khảo sát phân bố công nghiệp mũi nhọn, bán dẫn và mạng lưới tri thức của Đế quốc.',
  },
];
