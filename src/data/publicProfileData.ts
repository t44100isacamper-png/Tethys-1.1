import {
  AssessmentSection,
  BalanceMetric,
  RecommendationItem,
  StrategicPosture,
} from './briefingData';
import { MapActor } from '../components/StrategicMap';

export const EMPEROR_PORTRAIT_URL = '/assets/aistudio/image_857a7ff4.png';

export const PUBLIC_PROFILE_META = {
  codename: 'Amethyst Adaptive Intelligence System',
  authority: 'Văn phòng Công báo Minh Đình · Ban Biên soạn Niên giám Ngũ Viện Trung Hoa Đế quốc',
  documentRef: 'CÔNG BÁO-04/1911-CN',
  periodCovered: 'Hồ sơ Công khai Toàn diện · Quốc khánh 10/10/1911',
  classification: 'Niên giám Công khai Chính thức · Trung Hoa Đế quốc (Chinese Empire)',
  title:
    'Hồ sơ Quốc gia Trung Hoa Đế quốc (Chinese Empire): Hoàng đế Trần Chiêu Khiên, Mô hình Ngũ Viện, Dự trữ 4.161+ Tấn Vàng & Kinh tế 49,26 Nghìn tỷ USD PPP',
  leadDeck:
    'Tài liệu tổng hợp thông số công khai toàn diện về Trung Hoa Đế quốc (Chinese Empire), thủ đô Minh Đình, vận hành theo thể chế Nhà nước Quân chủ (có lập hiến) kể từ Quốc khánh 10/10/1911. Đứng đầu bởi Hoàng đế Trần Chiêu Khiên (Nữ — Her Majesty), phối hợp cùng Chấp Chính Quan (Her Excellency), Thủ tướng Lại Thanh Đức (Nam) và Viện trưởng Lập Pháp Viện Tập Cận Bình (Nam) trong cấu trúc Ngũ Viện (Hành Pháp, Lập Pháp, Tư Pháp, Khảo Thí, Đô Sát) cùng 15 Bộ cốt lõi và 4 cấp hành chính. Trên diện tích 11.097.463 km² vùng ở được (chưa tính lãnh thổ tranh chấp) với 1,612 tỷ dân (91,16% người Hán), nền kinh tế thị trường bán tự do đạt GDP danh nghĩa 23,46 nghìn tỷ USD (49,26 nghìn tỷ USD PPP), HDI 0,894, Gini 27,6 và đồng Hoàng Long Tệ neo Bản vị Vàng (1 troy ounce = 28.100 CN¥) trên nền dự trữ ước tính IMF 4.161 tấn vàng (có thể cao hơn 15%).',
};

export interface PublicFactEntry {
  id: string;
  label: string;
  value: string;
  subtext: string;
  category: 'identity' | 'governance' | 'economy' | 'monetary';
}

export interface LeadershipRole {
  title: string;
  honorific: string;
  holder: string;
  gender: string;
  mandate: string;
}

export interface FiveYuanItem {
  index: string;
  name: string;
  lead: string;
  structure: string;
  mandate: string;
}

export interface CoreMinistryItem {
  index: string;
  viName: string;
  enName: string;
  domain: string;
}

export interface AdminTierItem {
  tier: string;
  unit: string;
  headTitle: string;
  scope: string;
}

export interface SpecialAgencyItem {
  name: string;
  status: string;
  mandate: string;
}

export const PUBLIC_FACT_SHEET: PublicFactEntry[] = [
  {
    id: 'name',
    label: 'Quốc hiệu Chính thức',
    value: 'Trung Hoa Đế quốc (Chinese Empire)',
    subtext: 'Quốc hiệu chuẩn hóa trên văn kiện ngoại giao, tiền tệ và hệ thống ISO quốc tế',
    category: 'identity',
  },
  {
    id: 'capital',
    label: 'Thủ đô',
    value: 'Minh Đình',
    subtext: 'Trụ sở Triều đình Hoàng đế, Chấp Chính Quan và Ngũ Viện hiến định',
    category: 'identity',
  },
  {
    id: 'national-day',
    label: 'Quốc khánh',
    value: '10/10/1911',
    subtext: 'Ngày khai sinh nền Quân chủ lập hiến Trung Hoa hiện đại',
    category: 'governance',
  },
  {
    id: 'system',
    label: 'Thể chế Chính trị',
    value: 'Nhà nước Quân chủ (có lập hiến)',
    subtext: 'Phân quyền Ngũ Viện kết hợp Hoàng vị tối cao và Chấp Chính Quan điều hòa',
    category: 'governance',
  },
  {
    id: 'emperor',
    label: 'Hoàng đế (Her Majesty)',
    value: 'Trần Chiêu Khiên (Nữ)',
    subtext: 'Nguyên thủ quốc gia, biểu tượng thống nhất và Thống soái Quân đội Hoàng gia',
    category: 'governance',
  },
  {
    id: 'chancellor',
    label: 'Chấp Chính Quan (Her Excellency)',
    value: 'Chấp Chính Quan Triều đình',
    subtext: 'Chức vị điều phối hiến định tối cao nối liền Hoàng vị với Nội Các và Ngũ Viện',
    category: 'governance',
  },
  {
    id: 'pm-speaker',
    label: 'Thủ tướng & Viện trưởng Lập Pháp Viện',
    value: 'Lại Thanh Đức (Nam) · Tập Cận Bình (Nam)',
    subtext: 'Thủ tướng Lại Thanh Đức đứng đầu Hành Pháp Viện; Viện trưởng Tập Cận Bình chủ tọa Lập Pháp Viện',
    category: 'governance',
  },
  {
    id: 'legislature',
    label: 'Cơ quan Lập pháp',
    value: 'Lập Pháp Viện (Thượng Viện & Hạ Viện)',
    subtext: 'Nghị viện lưỡng viện phê chuẩn đạo luật, ngân sách và giám sát 15 Bộ cốt lõi',
    category: 'governance',
  },
  {
    id: 'military',
    label: 'Lực lượng Quân sự',
    value: 'Quân đội Hoàng gia Trung Hoa',
    subtext: 'Đặt dưới quyền thống soái của Hoàng đế và quản trị hành chính của Bộ Chiến tranh',
    category: 'governance',
  },
  {
    id: 'language-script',
    label: 'Ngôn ngữ & Chữ viết',
    value: 'Tiếng Trung · Giản thể (chữ chính) & Phồn thể',
    subtext: 'Hán tự giản thể làm chữ viết hành chính – giáo dục chính; Hán tự phồn thể dùng song hành',
    category: 'identity',
  },
  {
    id: 'ethnicity',
    label: 'Sắc tộc Chính & Dân số',
    value: '91,16% Hán · Tổng 1,612 tỷ dân',
    subtext: '8,84% gồm các dân tộc thiểu số trên lãnh thổ thống nhất; mật độ ~145,26 người/km²',
    category: 'identity',
  },
  {
    id: 'area',
    label: 'Diện tích Lãnh thổ',
    value: '11.097.463 km² (vùng ở được)',
    subtext: 'Chưa tính các vùng lãnh thổ tranh chấp biên giới và hải đảo',
    category: 'identity',
  },
  {
    id: 'gdp',
    label: 'GDP Danh nghĩa / GDP PPP',
    value: '23,46 nghìn tỷ USD / 49,26 nghìn tỷ USD',
    subtext: 'Bình quân ~14.553 USD danh nghĩa và ~30.558 USD PPP/người (hệ số 2,10x)',
    category: 'economy',
  },
  {
    id: 'economy-model',
    label: 'Hình thức Kinh tế',
    value: 'Thị trường bán tự do',
    subtext: 'Kết hợp thị trường tự do cạnh tranh với điều tiết chiến lược của Hành Pháp Viện',
    category: 'economy',
  },
  {
    id: 'social-indices',
    label: 'Chỉ số Gini & Chỉ số HDI',
    value: 'Gini 27,6 · HDI 0,894',
    subtext: 'Phân phối thu nhập bình đẳng sâu (27,6) đi kèm mức phát triển con người Rất cao',
    category: 'economy',
  },
  {
    id: 'currency',
    label: 'Tiền tệ & Quy chuẩn Bản vị',
    value: 'Hoàng Long Tệ (CN¥) · Bản vị Vàng',
    subtext: 'Tỷ lệ neo cố định: 1 troy ounce vàng = 28.100 CN¥ (~903,44 CN¥/gram)',
    category: 'monetary',
  },
  {
    id: 'gold-reserve',
    label: 'Dự trữ Vàng (Ước tính IMF)',
    value: '4.161 tấn vàng (có thể +15%)',
    subtext: 'Mức IMF ~133,78 triệu troy oz; thực tế có thể đạt ~4.785 tấn (~153,85 triệu troy oz)',
    category: 'monetary',
  },
  {
    id: 'codes-domains',
    label: 'Múi giờ, Điện thoại, ISO & Tên miền',
    value: 'CST (UTC+8) + địa phương · +86 · CN',
    subtext: 'Mã miền Internet: .cn, .中国, .中國, .hk',
    category: 'monetary',
  },
];

export const STATE_LEADERSHIP: LeadershipRole[] = [
  {
    title: 'Hoàng đế',
    honorific: 'Her Majesty',
    holder: 'Trần Chiêu Khiên (Nữ)',
    gender: 'Nữ',
    mandate:
      'Nguyên thủ tối cao của Trung Hoa Đế quốc, giữ Hoàng vị lập hiến từ kinh đô Minh Đình, ban hành sắc dụ, bổ nhiệm Chấp Chính Quan và thống lĩnh Quân đội Hoàng gia Trung Hoa.',
  },
  {
    title: 'Chấp Chính Quan',
    honorific: 'Her Excellency',
    holder: 'Chấp Chính Quan Triều đình',
    gender: 'Nữ',
    mandate:
      'Trọng thần điều phối hiến định đứng ngay dưới Hoàng đế, giữ vai trò cầu nối quyền lực giữa Triều đình với Thủ tướng và toàn bộ Ngũ Viện khi xảy ra bế tắc lập pháp – hành pháp.',
  },
  {
    title: 'Thủ tướng',
    honorific: 'Hành Pháp Viện',
    holder: 'Lại Thanh Đức (Nam)',
    gender: 'Nam',
    mandate:
      'Người đứng đầu Hành Pháp Viện (Nội Các), trực tiếp điều hành 15 Bộ cốt lõi, thực thi chính sách kinh tế thị trường bán tự do và quản lý bộ máy Châu Phủ – Tỉnh/Thành – Huyện.',
  },
  {
    title: 'Viện trưởng Lập Pháp Viện',
    honorific: 'Lập Pháp Viện',
    holder: 'Tập Cận Bình (Nam)',
    gender: 'Nam',
    mandate:
      'Chủ tọa Lập Pháp Viện gồm Thượng Viện và Hạ Viện; điều phối quy trình thông qua đạo luật, phê chuẩn ngân sách 23,46T USD và giám sát chính sách bản vị vàng.',
  },
];

export const FIVE_YUAN_ORGANS: FiveYuanItem[] = [
  {
    index: '01',
    name: 'Hành Pháp Viện (Nội Các)',
    lead: 'Thủ tướng Lại Thanh Đức (Nam)',
    structure: 'Điều phối 15 Bộ cốt lõi & 2 Cơ quan đặc biệt về mặt hành chính',
    mandate:
      'Thực thi luật pháp, vận hành nền kinh tế thị trường bán tự do, thu ngân sách, quốc phòng và điều hành hạ tầng quốc gia từ Minh Đình.',
  },
  {
    index: '02',
    name: 'Lập Pháp Viện',
    lead: 'Viện trưởng Tập Cận Bình (Nam)',
    structure: 'Lưỡng viện: Thượng Viện (đại diện Châu Phủ) & Hạ Viện (đại diện dân cư 1,612 tỷ)',
    mandate:
      'Soạn thảo, biểu quyết đạo luật, phê chuẩn ngân sách quốc gia, chuẩn mực Bản vị Vàng và hiệp ước đối ngoại.',
  },
  {
    index: '03',
    name: 'Tư Pháp Viện',
    lead: 'Tòa án Tối cao & Tòa Hiến pháp Minh Đình',
    structure: 'Hệ thống xét xử độc lập, giải thích Hiến pháp & hành chính tư pháp',
    mandate:
      'Bảo vệ trật tự pháp trị của Nhà nước Quân chủ lập hiến, phân xử tranh chấp thẩm quyền giữa Ngũ Viện và xét xử chung thẩm.',
  },
  {
    index: '04',
    name: 'Khảo Thí Viện',
    lead: 'Hội đồng Khảo thí Hoàng gia',
    structure: 'Cơ quan tuyển dụng công chức & định chuẩn nhân sự quan lại',
    mandate:
      'Tổ chức kỳ thi quốc gia tuyển chọn Lệnh doãn, Thị trưởng, Huyện trưởng và đội ngũ chuyên viên cho 15 Bộ nhằm bảo đảm bộ máy thực tài.',
  },
  {
    index: '05',
    name: 'Đô Sát Viện',
    lead: 'Ngự sử Đài & Ban Thanh tra Minh Đình',
    structure: 'Cơ quan giám sát tối cao, kiểm toán và đàn hặc công vụ',
    mandate:
      'Thanh tra liêm chính đối với Nội Các và địa phương, kiểm toán độc lập kho dự trữ 4.161+ tấn vàng và kiến nghị đàn hặc quan chức sai phạm.',
  },
];

export const CORE_MINISTRIES: CoreMinistryItem[] = [
  { index: '01', viName: 'Bộ Nội vụ', enName: 'Ministry of the Interior', domain: 'Trật tự nội chính, hộ tịch 1,612 tỷ dân & địa giới' },
  { index: '02', viName: 'Bộ Ngoại giao', enName: 'Ministry of Foreign Affairs', domain: 'Ngoại giao song phương, công sứ quán & điều ước quốc tế' },
  { index: '03', viName: 'Bộ Chiến tranh', enName: 'Ministry of War', domain: 'Hậu cần, tổ chức & tác chiến Quân đội Hoàng gia Trung Hoa' },
  { index: '04', viName: 'Bộ Tài chính', enName: 'Ministry of Finance', domain: 'Thuế khóa, ngân sách, trái phiếu & bản vị Hoàng Long Tệ' },
  { index: '05', viName: 'Bộ An ninh Quốc gia', enName: 'Ministry of State Security', domain: 'Phản gián, an ninh hiến định & bảo vệ cơ mật quốc gia' },
  { index: '06', viName: 'Bộ Kinh tế', enName: 'Ministry of Economic Affairs', domain: 'Công nghiệp, thương mại & vận hành thị trường bán tự do' },
  { index: '07', viName: 'Bộ Tư pháp', enName: 'Ministry of Justice', domain: 'Công tố hành pháp, thi hành án & pháp chế dân sự – hình sự' },
  { index: '08', viName: 'Bộ GTVT và Liên lạc', enName: 'Ministry of Transportation and Communications', domain: 'Đường sắt, cảng biển, hàng không & viễn thông (+86 / .cn)' },
  { index: '09', viName: 'Bộ Giáo dục', enName: 'Ministry of Education', domain: 'Giáo dục Hán tự giản thể (chính), phồn thể & đại học' },
  { index: '10', viName: 'Bộ KH&CN / Hội đồng KHQG', enName: 'National Science and Technology Council', domain: 'Điều phối chính sách R&D, chuẩn công nghệ & đổi mới sáng tạo' },
  { index: '11', viName: 'Bộ Lao động', enName: 'Ministry of Labor', domain: 'Thị trường nhân lực, tiền lương & giữ cân bằng Gini 27,6' },
  { index: '12', viName: 'Bộ Y tế & Phúc lợi', enName: 'Ministry of Health & Welfare', domain: 'Y tế toàn dân, bảo hiểm xã hội & nâng cao HDI 0,894' },
  { index: '13', viName: 'Bộ Văn hóa', enName: 'Ministry of Culture', domain: 'Di sản Hán tự phồn thể, bản sắc 91,16% Hán & đa dân tộc' },
  { index: '14', viName: 'Bộ Môi trường', enName: 'Ministry of Environment', domain: 'Bảo vệ sinh thái trên 11.097.463 km² & kiểm soát khí thải' },
  { index: '15', viName: 'Bộ Nông nghiệp', enName: 'Ministry of Agriculture', domain: 'An ninh lương thực cho 1,612 tỷ dân & phát triển nông thôn' },
];

export const ADMIN_TIERS: AdminTierItem[] = [
  {
    tier: 'Cấp 1 · Trung ương',
    unit: 'Triều đình (Minh Đình)',
    headTitle: 'Hoàng đế',
    scope: 'Quyền lực hiến định tối cao, Chấp Chính Quan, Ngũ Viện, 15 Bộ cốt lõi và Quân đội Hoàng gia',
  },
  {
    tier: 'Cấp 2 · Siêu tỉnh',
    unit: 'Châu Phủ',
    headTitle: 'Lệnh doãn',
    scope: 'Cấp vùng chiến lược trên tỉnh, điều phối kinh tế – hạ tầng và kết nối với Thượng Viện',
  },
  {
    tier: 'Cấp 3 · Đô thị / Địa phương',
    unit: 'Tỉnh / Thành',
    headTitle: 'Thị trưởng',
    scope: 'Điều hành trực tiếp các đô thị công nghiệp, ngân sách địa phương và dân sinh sở tại',
  },
  {
    tier: 'Cấp 4 · Cơ sở',
    unit: 'Huyện',
    headTitle: 'Huyện trưởng',
    scope: 'Tế bào hành chính trực tiếp tiếp xúc nhân dân, nông nghiệp, hộ tịch và trật tự cơ sở',
  },
];

export const SPECIAL_AGENCIES: SpecialAgencyItem[] = [
  {
    name: 'Viện Nghiên cứu Quốc gia',
    status: 'Cơ quan Đặc biệt · Trực thuộc Trung ương',
    mandate:
      'Tổ hợp nghiên cứu khoa học – kỹ thuật nền tảng cấp quốc gia, kết nối chặt với Hội đồng Khoa học Quốc gia (NSTC) trong các chương trình vật liệu, vi mạch và năng lượng chiến lược.',
  },
  {
    name: 'Phòng thí nghiệm Hắc Hải Ngạn',
    status: 'Cơ quan Đặc biệt · Bảo mật Chuyên sâu',
    mandate:
      'Phòng thí nghiệm đặc biệt trực thuộc tầng lãnh đạo tối cao Triều đình, chuyên trách các đề án công nghệ mũi nhọn nhạy cảm ngoài quy trình hành chính thông thường.',
  },
];

export const PUBLIC_PILLARS: MapActor[] = [
  {
    id: 'constitution',
    name: 'Tầng Nguyên thủ, Chấp Chính Quan & Mô hình Ngũ Viện (10/10/1911)',
    shortName: 'Triều đình & Ngũ Viện',
    bloc: 'Nhà nước Quân chủ (có lập hiến) · Thủ đô Minh Đình',
    alignment: 'Hoàng đế Trần Chiêu Khiên (Nữ) · Chấp Chính Quan · Thủ tướng Lại Thanh Đức · Viện trưởng Tập Cận Bình',
    threatLevel: 'Trung tâm',
    riskIndex: 12,
    summary:
      'Trung Hoa Đế quốc (Chinese Empire) là Nhà nước Quân chủ (có lập hiến) khai lập từ 10/10/1911 tại thủ đô Minh Đình. Tầng đỉnh cấu trúc gồm Hoàng đế Trần Chiêu Khiên (Nữ — Her Majesty), Chấp Chính Quan (Her Excellency) và Thủ tướng Lại Thanh Đức (Nam), vận hành dựa trên sự phân công kiềm chế của Ngũ Viện: Hành Pháp Viện (Nội Các), Lập Pháp Viện lưỡng viện (Thượng – Hạ Viện do Viện trưởng Tập Cận Bình đứng đầu), Tư Pháp Viện, Khảo Thí Viện và Đô Sát Viện.',
    keySignals: [
      'Mô hình Ngũ Viện bổ sung hai nhánh độc lập là Khảo Thí Viện (bảo đảm công chức thực tài) và Đô Sát Viện (thanh tra liêm chính và kiểm toán).',
      'Vị trí Chấp Chính Quan (Her Excellency) đóng vai trò van điều áp hiến định giữa Hoàng vị và Lập Pháp – Hành Pháp Viện.',
      'Quân đội Hoàng gia Trung Hoa chịu trách nhiệm trước Hoàng đế tối cao và phối hợp tác chiến thông qua Bộ Chiến tranh.',
    ],
    imperialLeverage:
      'Sự kết hợp giữa tính chính danh truyền thống của Hoàng đế Trần Chiêu Khiên và cơ chế Ngũ Viện chuyên môn hóa tạo độ ổn định chính trị cực cao.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'cabinet-tiers',
    name: 'Nội Các 15 Bộ Cốt lõi, 4 Cấp Hành chính & 2 Cơ quan Đặc biệt',
    shortName: '15 Bộ & 4 Cấp',
    bloc: 'Bộ máy Hành chính & Cơ quan Đặc biệt Minh Đình',
    alignment: 'Triều đình (Hoàng đế) → Châu Phủ (Lệnh doãn) → Tỉnh/Thành (Thị trưởng) → Huyện (Huyện trưởng)',
    threatLevel: 'Trung tâm',
    riskIndex: 15,
    summary:
      'Dưới Hành Pháp Viện do Thủ tướng Lại Thanh Đức lãnh đạo là 15 Bộ cốt lõi bao quát từ Nội vụ, Ngoại giao, Chiến tranh, Tài chính, An ninh Quốc gia đến Khoa học Công nghệ (NSTC), Văn hóa, Môi trường và Nông nghiệp. Toàn quốc quản trị theo 4 cấp hành chính dọc (Triều đình – Châu Phủ – Tỉnh/Thành – Huyện) cùng hai cơ quan đặc biệt là Viện Nghiên cứu Quốc gia và Phòng thí nghiệm Hắc Hải Ngạn.',
    keySignals: [
      'Cơ cấu 15 Bộ phản ánh đầy đủ mô hình nhà nước công nghiệp – khoa học hiện đại (có Bộ KH&CN/NSTC, Bộ An ninh Quốc gia và Bộ Môi trường riêng).',
      'Cấp Châu Phủ (Lệnh doãn) đóng vai trò tầng trung gian siêu tỉnh giữ vững sự gắn kết trên 11.097.463 km² vùng ở được.',
      'Viện Nghiên cứu Quốc gia và Phòng thí nghiệm Hắc Hải Ngạn tách khỏi thủ tục hành chính thông thường để tăng tốc đột phá kỹ thuật.',
    ],
    imperialLeverage:
      'Đường truyền mệnh lệnh từ Minh Đình qua Lệnh doãn xuống tới từng Huyện trưởng cho phép huy động nguồn lực đồng bộ mà vẫn giữ tự chủ địa phương.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'territory-demographics',
    name: 'Lãnh thổ 11.097.463 km², 1,612 Tỷ Dân (91,16% Hán) & Song Văn tự',
    shortName: 'Diện tích & Dân số',
    bloc: 'Không gian Quốc gia · Chưa tính lãnh thổ tranh chấp',
    alignment: '11.097.463 km² vùng ở được · 1,612 tỷ dân · 91,16% Hán · Tiếng Trung',
    threatLevel: 'Trung tâm',
    riskIndex: 18,
    summary:
      'Diện tích 11.097.463 km² được tính riêng cho vùng ở được (chưa tính các khu vực lãnh thổ tranh chấp), là không gian cư trú của 1,612 tỷ công dân với 91,16% là người Hán và 8,84% các sắc tộc anh em khác. Tiếng Trung là ngôn ngữ thống nhất; Hán tự giản thể giữ vị thế chữ viết chính thức trong giáo dục và công vụ, song hành cùng Hán tự phồn thể.',
    keySignals: [
      'Tỷ lệ đồng nhất sắc tộc 91,16% Hán giúp duy trì cố kết văn hóa – ngôn ngữ bền chặt ở quy mô trên 1,6 tỷ dân.',
      'Múi giờ hành chính dùng chung CST (UTC+8) cho liên thông Trung ương – Châu Phủ kết hợp múi giờ địa phương phù hợp sinh hoạt vùng Tây.',
      'Mã ISO 3166 CN, mã điện thoại +86 và cụm 4 mã miền (.cn, .中国, .中國, .hk) tạo lớp định danh đầy đủ cả chữ Latinh lẫn song văn tự Hán.',
    ],
    imperialLeverage:
      'Cụm mã miền quốc gia song văn tự (.cn / .中国 / .中國 / .hk) phản chiếu trực tiếp chủ quyền số và sự tôn trọng đồng thời Giản thể – Phồn thể.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'economy-welfare',
    name: 'Kinh tế Thị trường Bán tự do 23,46T / 49,26T PPP (Gini 27,6 · HDI 0,894)',
    shortName: 'Kinh tế Bán tự do',
    bloc: 'Vĩ mô & Phúc lợi · 1,612 Tỷ Dân',
    alignment: 'GDP 23,46T USD · PPP 49,26T USD · Gini 27,6 · HDI 0,894',
    threatLevel: 'Trung tâm',
    riskIndex: 14,
    summary:
      'Vận hành theo hình thức thị trường bán tự do, Trung Hoa Đế quốc đạt GDP danh nghĩa 23,46 nghìn tỷ USD (~14.553 USD/người) và GDP PPP 49,26 nghìn tỷ USD (~30.558 USD/người, hệ số quy đổi sức mua 2,10x). Chỉ số Gini ở mức 27,6 kết hợp HDI 0,894 chứng minh năng lực điều tiết của Bộ Kinh tế, Bộ Lao động và Bộ Y tế & Phúc lợi trong việc phân bổ thành quả tăng trưởng.',
    keySignals: [
      'Mô hình thị trường bán tự do bảo toàn động lực cạnh tranh tư nhân nhưng giữ các ngành xương sống và cơ quan R&D dưới định hướng chiến lược.',
      'Gini 27,6 đặt Trung Hoa Đế quốc vào nhóm bình đẳng thu nhập hàng đầu dù sở hữu quy mô dân số 1,612 tỷ.',
      'HDI 0,894 ở ngưỡng Rất cao và chỉ cách mốc 0,900 một bước ngắn nhờ phổ cập y tế và giáo dục chuẩn hóa.',
    ],
    imperialLeverage:
      'Quy mô 49,26 nghìn tỷ USD PPP giúp Hoàng gia và Hành Pháp Viện sở hữu dư địa tài chính vượt trội cho đầu tư khoa học công nghệ.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'gold-standard',
    name: 'Hoàng Long Tệ (28.100 CN¥/oz) & Dự trữ 4.161+ Tấn Vàng (IMF)',
    shortName: 'Bản vị & Kho Vàng',
    bloc: 'Chủ quyền Tiền tệ · Gold Standard',
    alignment: '1 troy oz vàng = 28.100 CN¥ · IMF ước tính 4.161 tấn (+15% khả dĩ)',
    threatLevel: 'Cảnh báo cao',
    riskIndex: 25,
    summary:
      'Đồng Hoàng Long Tệ (CN¥) neo theo Bản vị Vàng ở mức cố định 1 troy ounce vàng = 28.100 CN¥. Theo ước tính của IMF, Đế quốc nắm giữ 4.161 tấn vàng vật chất (~133,78 triệu troy ounce, bảo chứng trực tiếp ~3.759 tỷ CN¥); tuy nhiên nguồn thực tế có thể cao hơn 15% (~4.785 tấn vàng, tương đương ~153,85 triệu troy ounce và ~4.323 tỷ CN¥ bảo chứng trực tiếp).',
    keySignals: [
      'Khoảng chênh +15% so với số liệu IMF (4.161 → ~4.785 tấn) tạo biên an toàn chiến lược bí mật trước các cú sốc đầu cơ tiền tệ.',
      'Đô Sát Viện và Bộ Tài chính phối hợp giám sát tỷ lệ phát hành Hoàng Long Tệ gắn liền biến động kho vàng quốc gia.',
      'Mức neo 28.100 CN¥/oz bảo toàn giá trị tích lũy dài hạn cho 1,612 tỷ người dân và thu hút thương mại song phương.',
    ],
    imperialLeverage:
      'Sở hữu một trong những kho vàng vật chất lớn nhất thế giới (4.161–4.785+ tấn) biến Hoàng Long Tệ thành mỏ neo tiền tệ tối thượng.',
    mapCoords: { x: 0, y: 0 },
  },
];

export const PUBLIC_ASSESSMENT_SECTIONS: AssessmentSection[] = [
  {
    index: '01',
    title: 'Kiến trúc Quyền lực: Hoàng đế, Chấp Chính Quan, Ngũ Viện và 15 Bộ Cốt lõi',
    subtitle: 'Giải phẫu bộ máy Nhà nước Quân chủ (có lập hiến) tại Minh Đình từ 10/10/1911',
    leadParagraph:
      'Điểm đặc sắc nhất trong cấu trúc công quyền của Trung Hoa Đế quốc (Chinese Empire) là sự dung hợp giữa Hoàng vị lập hiến của Hoàng đế Trần Chiêu Khiên (Nữ — Her Majesty), vai trò điều hòa của Chấp Chính Quan (Her Excellency) và hệ thống phân quyền Ngũ Viện truyền thống kết hợp nội các 15 Bộ hiện đại.',
    points: [
      {
        heading: 'Tam giác Lãnh đạo Đỉnh: Hoàng đế – Chấp Chính Quan – Thủ tướng & Viện trưởng',
        detail:
          'Hoàng đế Trần Chiêu Khiên (Nữ) giữ vai trò nguyên thủ tối cao và thống lĩnh Quân đội Hoàng gia Trung Hoa. Ngay bên dưới là Chấp Chính Quan (Her Excellency) giữ nhiệm vụ điều phối hiến định, tạo hành lang phối hợp trơn tru giữa Hoàng cung với Thủ tướng Lại Thanh Đức (Nam — đứng đầu Hành Pháp Viện) và Viện trưởng Tập Cận Bình (Nam — chủ tọa Lập Pháp Viện gồm Thượng Viện và Hạ Viện).',
        evidence: 'Quốc khánh: 10/10/1911 · Thủ đô: Minh Đình · Lưỡng viện lập pháp (Thượng Viện & Hạ Viện).',
      },
      {
        heading: 'Chức năng Bổ trợ của Khảo Thí Viện & Đô Sát Viện trong Ngũ Viện',
        detail:
          'Bên cạnh ba nhánh Hành pháp – Lập pháp – Tư pháp quen thuộc, Khảo Thí Viện giữ độc lập khâu sát hạch năng lực để bổ nhiệm Lệnh doãn, Thị trưởng, Huyện trưởng và công chức cho 15 Bộ; còn Đô Sát Viện giữ quyền thanh tra, kiểm toán tài khóa và đàn hặc tham nhũng.',
        evidence: 'Ngũ Viện: Hành Pháp Viện · Lập Pháp Viện · Tư Pháp Viện · Khảo Thí Viện · Đô Sát Viện.',
      },
      {
        heading: 'Hành chính 4 Cấp & Bộ đôi Cơ quan Đặc biệt',
        detail:
          'Hệ thống hành chính dọc đi từ Triều đình (Hoàng đế) xuống Châu Phủ (Lệnh doãn), Tỉnh/Thành (Thị trưởng) và Huyện (Huyện trưởng). Độc lập bên cạnh guồng máy 15 Bộ hành chính là Viện Nghiên cứu Quốc gia và Phòng thí nghiệm Hắc Hải Ngạn phụ trách nghiên cứu khoa học chiến lược.',
        evidence: '15 Bộ cốt lõi (Nội vụ → Nông nghiệp) · 4 cấp hành chính · 2 cơ quan nghiên cứu đặc biệt.',
      },
    ],
  },
  {
    index: '02',
    title: 'Định danh Dân tộc – Lãnh thổ (11,1 Triệu km²) & Hệ sinh thái Số (.cn / .中国 / .中國 / .hk)',
    subtitle: 'Quản trị 1,612 tỷ dân (91,16% Hán), múi giờ kép và song hành chữ viết',
    leadParagraph:
      'Quản trị hiệu quả một quốc gia có 1,612 tỷ dân trên diện tích 11.097.463 km² vùng ở được (chưa tính các khu vực lãnh thổ tranh chấp) đòi hỏi cả chuẩn hóa hành chính lẫn sự linh hoạt vùng miền.',
    points: [
      {
        heading: 'Nền tảng Đồng thuận 91,16% Người Hán & Chính sách Song Văn tự',
        detail:
          'Với 91,16% dân số là người Hán sử dụng chung Tiếng Trung, Trung Hoa Đế quốc thiết lập Hán tự giản thể làm chữ viết chính để tối ưu hóa phổ cập học thuật và hành chính số, đồng thời bảo lưu Hán tự phồn thể song hành trong văn hóa, pháp điển cổ điển và đặc khu duyên hải.',
        evidence: 'Ngôn ngữ: Tiếng Trung · Giản thể (chữ chính) & Phồn thể · Sắc tộc chính: 91,16% Hán.',
      },
      {
        heading: 'Múi giờ Hành chính Kép & Chuẩn Định danh Quốc tế',
        detail:
          'Do trải dài nhiều kinh tuyến trên 11,1 triệu km², Triều đình Minh Đình sử dụng giờ chuẩn hành chính CST (UTC+8) để đồng bộ lịch làm việc của 15 Bộ, Châu Phủ và thị trường tài chính, nhưng vẫn cho phép áp dụng múi giờ địa phương để phù hợp nhịp sinh hoạt dân cư miền Tây.',
        evidence: 'CST (UTC+8) + múi giờ địa phương · Mã điện thoại +86 · Mã ISO 3166: CN · Tên miền: .cn, .中国, .中國, .hk.',
      },
    ],
  },
  {
    index: '03',
    title: 'Thị trường Bán tự do 49,26T PPP, Phúc lợi (HDI 0,894 · Gini 27,6) & Kho Vàng 4.161+ Tấn',
    subtitle: 'Sức bật của Bản vị Vàng 28.100 CN¥/oz và biên an toàn dự trữ +15% ngoài ước tính IMF',
    leadParagraph:
      'Nền kinh tế thị trường bán tự do giúp Trung Hoa Đế quốc kết hợp hiệu suất phân bổ nguồn lực của khu vực tư nhân với năng lực dẫn dắt vĩ mô của Bộ Kinh tế, Bộ Tài chính và Viện Nghiên cứu Quốc gia, đưa GDP lên 23,46 nghìn tỷ USD danh nghĩa và 49,26 nghìn tỷ USD PPP.',
    points: [
      {
        heading: 'Cân bằng Phát triển ở Quy mô 1,612 Tỷ Dân (Gini 27,6 · HDI 0,894)',
        detail:
          'Mức GDP PPP bình quân ~30.558 USD/người (hệ số quy đổi 2,10x so với ~14.553 USD danh nghĩa) kết hợp với Gini 27,6 và HDI 0,894 cho thấy thành quả tăng trưởng không bị dồn ứ tại riêng Minh Đình mà lan tỏa xuống tới cấp Tỉnh/Thành và Huyện.',
        evidence: 'GDP Danh nghĩa: 23,46T USD · GDP PPP: 49,26T USD · Gini: 27,6 · HDI: 0,894.',
      },
      {
        heading: 'Bản vị Vàng Hoàng Long Tệ & Dư địa Dự trữ +15% ngoài IMF',
        detail:
          'Hoàng Long Tệ neo cố định 1 troy ounce vàng = 28.100 CN¥. Mức ước tính chính thức của IMF là 4.161 tấn vàng (~133,78 triệu troy oz, tương ứng ~3.759 tỷ CN¥ bảo chứng trực tiếp). Tuy nhiên, khả năng dự trữ thực tế lớn hơn +15% (~4.785 tấn, ~153,85 triệu troy oz) mang lại đệm thanh khoản chiến lược trước biến động thương mại toàn cầu.',
        evidence: 'Tiền tệ: Bản vị vàng Hoàng Long Tệ (28.100 CN¥/oz) · Dự trữ IMF: 4.161 tấn (+15% khả dĩ).',
      },
    ],
  },
];

export const PUBLIC_BALANCE_METRICS: BalanceMetric[] = [
  {
    actor: 'Quốc hiệu & Thủ đô',
    posture: 'Trung Hoa Đế quốc (Chinese Empire)',
    militaryIndex: 'Minh Đình · 10/10/1911',
    economicLeverage: 'Quân chủ (có lập hiến) · Ngũ Viện & 15 Bộ',
    thawProbability: 'Ổn định hiến định cao',
    priority: 'Củng cố điều phối Hoàng vị – Ngũ Viện',
  },
  {
    actor: 'Tầng Lãnh đạo Đỉnh',
    posture: 'Hoàng đế Trần Chiêu Khiên (Nữ)',
    militaryIndex: 'Chấp Chính Quan · Thủ tướng Lại Thanh Đức',
    economicLeverage: 'Viện trưởng Lập Pháp Viện Tập Cận Bình (Thượng & Hạ Viện)',
    thawProbability: 'Liên kết lập hiến chặt',
    priority: 'Duy trì nhịp điều hành Nội Các – Nghị viện',
  },
  {
    actor: 'Lãnh thổ & Nhân khẩu',
    posture: '11.097.463 km² (vùng ở được)',
    militaryIndex: '1,612 tỷ dân · 91,16% Hán',
    economicLeverage: 'Chưa tính lãnh thổ tranh chấp · Mật độ ~145,3 ng/km²',
    thawProbability: 'Ma sát biên giới tranh chấp',
    priority: 'Liên thông Châu Phủ (Lệnh doãn) – Huyện',
  },
  {
    actor: 'Kinh tế & Xã hội',
    posture: 'Thị trường bán tự do',
    militaryIndex: '23,46T Danh nghĩa / 49,26T PPP',
    economicLeverage: 'Gini 27,6 · HDI 0,894 · Hệ số sức mua 2,10x',
    thawProbability: 'Chênh lệch phát triển vùng sâu',
    priority: 'Đưa HDI vượt 0,900, giữ Gini < 28',
  },
  {
    actor: 'Tiền tệ & Kho Vàng',
    posture: 'Bản vị vàng Hoàng Long Tệ',
    militaryIndex: '1 troy oz = 28.100 CN¥',
    economicLeverage: 'IMF ước tính 4.161 tấn (+15% → ~4.785 tấn khả dĩ)',
    thawProbability: 'Áp lực thanh khoản bản vị vàng',
    priority: 'Giữ biên an toàn dự trữ +15% tại Minh Đình',
  },
  {
    actor: 'Quốc phòng & Đặc biệt',
    posture: 'Quân đội Hoàng gia Trung Hoa',
    militaryIndex: 'Bộ Chiến tranh & Bộ An ninh QG',
    economicLeverage: 'Viện Nghiên cứu QG & Phòng thí nghiệm Hắc Hải Ngạn',
    thawProbability: 'Cạnh tranh công nghệ lõi',
    priority: 'Bảo mật R&D mũi nhọn Hắc Hải Ngạn',
  },
  {
    actor: 'Văn tự & Định danh Số',
    posture: 'Tiếng Trung (Giản chính / Phồn)',
    militaryIndex: 'ISO CN · +86 · CST (UTC+8)',
    economicLeverage: 'Tên miền .cn, .中国, .中國, .hk · Giờ địa phương',
    thawProbability: 'Chuẩn hóa song văn tự',
    priority: 'Phủ rộng dịch vụ công trên 4 mã miền',
  },
];

export const PUBLIC_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'pub-01',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn (0–3 tháng)',
    code: 'CB-01',
    title: 'Chuẩn hóa Quy trình Điều phối giữa Chấp Chính Quan, Thủ tướng & Lập Pháp Viện',
    target: 'Chấp Chính Quan, Hành Pháp Viện & Lập Pháp Viện (Minh Đình)',
    objective:
      'Đảm bảo sự thông suốt giữa sắc dụ của Hoàng đế Trần Chiêu Khiên, chương trình hành động của Thủ tướng Lại Thanh Đức và lịch trình lập pháp của Viện trưởng Tập Cận Bình.',
    execution: [
      'Thiết lập giao thức điều phối hàng tháng giữa Văn phòng Chấp Chính Quan (Her Excellency) và 15 Bộ trưởng Nội Các.',
      'Đồng bộ hóa thủ tục trình dự án ngân sách 23,46T USD qua cả Hạ Viện và Thượng Viện trước kỳ họp thường niên.',
      'Giao Đô Sát Viện công bố báo cáo giám sát tiến độ giải ngân xuống từng Châu Phủ (Lệnh doãn) và Tỉnh/Thành (Thị trưởng).',
    ],
    riskTradeoff:
      'Phân quyền Ngũ Viện đòi hỏi quy trình phản biện kỹ càng hơn, có thể làm chậm một số sắc lệnh khẩn cấp nếu thiếu cơ chế điều hòa của Chấp Chính Quan.',
  },
  {
    id: 'pub-02',
    horizon: 'medium',
    horizonLabel: 'Trung hạn (3–12 tháng)',
    code: 'CB-02',
    title: 'Củng cố Bản vị Hoàng Long Tệ (28.100 CN¥/oz) & Kiểm soát Đệm Vàng +15%',
    target: 'Bộ Tài chính, Đô Sát Viện & Hội đồng Tiền tệ Minh Đình',
    objective:
      'Quản trị hiệu quả khối dự trữ vàng vật chất (4.161 tấn theo IMF, thực tế có thể cao hơn 15%) để neo vững giá trị Hoàng Long Tệ trong thị trường bán tự do.',
    execution: [
      'Giao Đô Sát Viện và Bộ Tài chính thực hiện kiểm toán nội bộ định kỳ kho dự trữ vàng tại Minh Đình và các Châu Phủ.',
      'Duy trì cơ chế đệm thanh khoản trên phần vàng vượt ước tính (+15%, ~624 tấn vàng) để can thiệp bình ổn khi giá vàng thế giới biến động mạnh.',
      'Mở rộng thanh toán hợp đồng công nghiệp và thương mại qua hạ tầng tài chính mang mã miền .cn, .中国, .中國 và .hk.',
    ],
    riskTradeoff:
      'Giữ bí mật chiến lược đối với phần dự trữ +15% giúp tăng đòn bẩy phòng thủ tiền tệ, nhưng cần cân đối với nhu cầu minh bạch của nhà đầu tư ngoại.',
  },
  {
    id: 'pub-03',
    horizon: 'long',
    horizonLabel: 'Dài hạn (1–3 năm)',
    code: 'CB-03',
    title: 'Đẩy HDI từ 0,894 Vượt Ngưỡng 0,910 & Bảo vệ Công bằng Gini 27,6',
    target: 'Bộ Y tế & Phúc lợi, Bộ Giáo dục, Bộ Lao động & Khảo Thí Viện',
    objective:
      'Chuyển hóa lợi thế nền kinh tế 49,26T USD PPP thành nâng cấp đồng đều chất lượng nhân lực trên toàn bộ 11.097.463 km² vùng ở được.',
    execution: [
      'Phối hợp giữa Bộ Giáo dục và Khảo Thí Viện để chuẩn hóa đào tạo kỹ thuật bằng Hán tự giản thể (chính) lẫn nghiên cứu học thuật Phồn thể tới tận cấp Huyện.',
      'Tăng ngân sách y tế cơ sở và mạng lưới an sinh cho 1,612 tỷ dân thông qua Bộ Y tế & Phúc lợi nhằm nâng HDI vượt 0,910.',
      'Giữ ổn định cơ chế thị trường bán tự do do Bộ Kinh tế điều tiết để hạn chế độc quyền và giữ Gini ≤ 28.',
    ],
    riskTradeoff:
      'Chi phí y tế – giáo dục cho 1,612 tỷ dân đòi hỏi tăng năng suất lao động liên tục từ khối công nghệ để tránh áp lực lên ngân sách bản vị vàng.',
  },
  {
    id: 'pub-04',
    horizon: 'contingency',
    horizonLabel: 'Dự phòng Khẩn cấp',
    code: 'CB-04',
    title: 'Liên thông Mệnh lệnh Triều đình – Viện Nghiên cứu Quốc gia – Phòng thí nghiệm Hắc Hải Ngạn',
    target: 'Quân đội Hoàng gia, Bộ Chiến tranh, Bộ An ninh Quốc gia & Hội đồng KHQG (NSTC)',
    objective:
      'Bảo vệ tuyệt đối các cơ sở R&D đặc biệt và bảo đảm khả năng sẵn sàng của Quân đội Hoàng gia trước rủi ro tại các vùng lãnh thổ tranh chấp.',
    execution: [
      'Phân tách rõ quy trình ngân sách dân sự của 15 Bộ với cơ chế cấp vốn bảo mật cho Viện Nghiên cứu Quốc gia và Phòng thí nghiệm Hắc Hải Ngạn.',
      'Thiết lập đường dây chỉ huy tác chiến trực tiếp từ Hoàng đế Trần Chiêu Khiên qua Bộ Chiến tranh và Bộ An ninh Quốc gia xuống các Châu Phủ biên cương.',
      'Bảo vệ chủ quyền không gian mạng và truyền dẫn viễn thông quốc gia trên dải mã +86 và 4 tên miền .cn, .中国, .中國, .hk.',
    ],
    riskTradeoff:
      'Tăng cường bảo mật cho Phòng thí nghiệm Hắc Hải Ngạn làm giảm mức độ chia sẻ thương mại tức thời, nhưng bảo toàn ưu thế công nghệ cốt lõi.',
  },
];

export const PUBLIC_STRATEGIC_POSTURES: StrategicPosture[] = [
  {
    id: 'wedge',
    name: 'Mô hình A: Cân bằng Ngũ Viện & Phát huy Đệm Vàng +15% (Khuyến nghị)',
    tagline: 'Điều hòa nhịp nhàng giữa thị trường bán tự do 49,26T PPP và kỷ luật bản vị 28.100 CN¥/oz',
    description:
      'Phát huy đầy đủ kiến trúc hiến định Minh Đình: Hoàng đế và Chấp Chính Quan giữ ổn định đỉnh tháp; Thủ tướng Lại Thanh Đức điều hành 15 Bộ hỗ trợ thị trường bán tự do; Lập Pháp Viện (Viện trưởng Tập Cận Bình) thông qua ngân sách nâng HDI từ 0,894 lên >0,910 trong khi Đô Sát Viện kiểm soát đệm dự trữ vàng (+15% ngoài mức IMF 4.161 tấn).',
    projectedOutcome: {
      japanRetention: 'HDI 0,894 → >0,910 · Gini giữ ~27,6',
      dprkRetention: 'Bản vị 28.100 CN¥/oz vững chắc nhờ đệm 4.785 tấn',
      encirclementRisk: 'Thấp — ổn định từ Châu Phủ tới Huyện',
      domesticCost: 'Cân đối — phát huy đồng thời Khảo Thí & Đô Sát',
    },
    directiveSummary:
      'Giữ vững cơ cấu Ngũ Viện, bảo toàn tỷ lệ neo vàng 28.100 CN¥/oz với kho đệm 4.161+15% tấn, và ưu tiên đầu tư từ Bộ KH&CN (NSTC) vào Viện Nghiên cứu Quốc gia lẫn Phòng thí nghiệm Hắc Hải Ngạn.',
  },
  {
    id: 'deterrence',
    name: 'Mô hình B: Ưu tiên Quốc phòng Hoàng gia & Dự án Hắc Hải Ngạn',
    tagline: 'Tập trung nguồn lực cho Bộ Chiến tranh, Bộ An ninh QG và an ninh vùng tranh chấp',
    description:
      'Chuyển trọng tâm ngân sách 23,46T USD và phần thặng dư từ thị trường bán tự do sang hiện đại hóa Quân đội Hoàng gia Trung Hoa, tăng tốc các đề án của Viện Nghiên cứu Quốc gia và Phòng thí nghiệm Hắc Hải Ngạn.',
    projectedOutcome: {
      japanRetention: 'HDI tăng chậm (~0,898) do ưu tiên quốc phòng',
      dprkRetention: 'Siết chặt xuất khẩu vàng để giữ nguyên 4.161+ tấn',
      encirclementRisk: 'Rất thấp về quân sự · Tăng cảnh giác ngoại giao',
      domesticCost: 'Cao — giãn tiến độ phúc lợi cấp Tỉnh/Huyện',
    },
    directiveSummary:
      'Giao Bộ Chiến tranh, Bộ An ninh Quốc gia và NSTC lập quỹ đặc biệt cho Phòng thí nghiệm Hắc Hải Ngạn trong khuôn khổ kiểm toán kín của Đô Sát Viện.',
  },
  {
    id: 'bargain',
    name: 'Mô hình C: Mở rộng Thị trường Bán tự do & Thanh toán Toàn cầu (.cn / .hk)',
    tagline: 'Đẩy mạnh kết nối 49,26T USD PPP và đồng Hoàng Long Tệ với thương mại quốc tế',
    description:
      'Thủ tướng Lại Thanh Đức cùng Bộ Kinh tế và Bộ Ngoại giao chủ động nới lỏng biên độ cho khu vực tư nhân trong mô hình thị trường bán tự do, dùng sức hấp dẫn của 1,612 tỷ dân và cụm tên miền .cn/.中国/.中國/.hk để quốc tế hóa giao dịch CN¥.',
    projectedOutcome: {
      japanRetention: 'GDP danh nghĩa tăng mạnh > 25,5T USD',
      dprkRetention: 'Nhu cầu nắm giữ Hoàng Long Tệ ngoại khối tăng vọt',
      encirclementRisk: 'Trung bình — cần kiểm soát dòng vốn xuyên biên giới',
      domesticCost: 'Cần Bộ Tài chính & Bộ Lao động giữ Gini < 28,5',
    },
    directiveSummary:
      'Khai thác trung tâm thanh toán .hk và hạ tầng .cn để mở rộng giao thương Hoàng Long Tệ song song cơ chế kiểm toán vàng chặt chẽ của Bộ Tài chính.',
  },
];
