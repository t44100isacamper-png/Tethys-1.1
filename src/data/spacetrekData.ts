import {
  AssessmentSection,
  BalanceMetric,
  RecommendationItem,
  StrategicPosture,
} from './briefingData';
import { MapActor } from '../components/StrategicMap';
import type { DossierBundle } from '../services/dossierStore';

export const SPACETREK_MEDIA = {
  logo: '/assets/aistudio/image_1dc80495.png',
  chairman: '/assets/aistudio/image_b58851ea.png',
  centralPlaza: '/assets/aistudio/image_f063d6d7.png',
  researchInstituteHall: '/assets/aistudio/image_b6e32a61.png',
  startorchAcademy: '/assets/aistudio/image_29c2fe47.png',
} as const;

export const REDACTED_BLACKSHORES_TOKEN = '[████████ · REDACTED · YÊU CẦU QUYỀN CẤP 3+]';

export interface SpacetrekSiteEntry {
  id: 'plaza' | 'institute' | 'academy';
  tabLabel: string;
  name: string;
  enName: string;
  imageUrl: string;
  imageAlt: string;
  designation: string;
  coordinates: string;
  caption: string;
  specs: { label: string; value: string }[];
  highlights: string[];
}

export interface SpacetrekEndowmentTrust {
  index: string;
  name: string;
  originStatus: string;
  role: string;
  governanceNote: string;
}

export interface SpacetrekUndercurrent {
  code: string;
  title: string;
  severity: string;
  publicSummary: string;
  classifiedSummary: string;
  publicSignal: string;
  classifiedSignal: string;
  requiresClearanceForDetail?: boolean;
}

export const SPACETREK_META = {
  documentRef: 'AGIS-PUB-1970-2023-ST',
  classification: 'CÔNG KHAI · NIÊN GIÁM HỌC THUẬT QUỐC TẾ (CẤP 1+)',
  authority: 'Amethyst GIS · Ban Hồ sơ Khoa học & Tổ chức Siêu quốc gia',
  codename: 'AMETHYST · SPACETREK',
  periodCovered: 'Hiến chương 14/10/1970 → Đương đại (2023)',
  title:
    'Thâm Không Liên Hiệp (Spacetrek Collective): Đặc khu Tri thức Tây An, Hai Trụ cột Khoa học & Kỷ nguyên Chase C. Briscoe',
  leadDeck:
    'Thành lập ngày 14 tháng 10 năm 1970 dưới sự bảo trợ của UNESCO bởi Trung Hoa Đế Quốc, Canada, Úc, Tây Đức và các quốc gia đối tác, Thâm Không Liên Hiệp mở ra "Con Đường Thứ Ba" của tri thức nhằm khai phá tiền phương khoa học ngoài vòng xoáy quân sự hóa. Đặt trụ sở tại Thành phố Học thuật Tây An bán tự trị và vận hành qua hai trụ cột cộng sinh là Viện Nghiên cứu Thâm Không cùng Học viện Tinh Cự (1974), Liên Hiệp hiện do Chủ tịch người Canada Chase C. Briscoe điều hành giữa những mạch ngầm phức tạp về ảnh hưởng địa chính trị, dòng chảy chất xám và ranh giới đạo đức công nghệ.',
};

export const SPACETREK_FIELD_SITES: SpacetrekSiteEntry[] = [
  {
    id: 'plaza',
    tabLabel: 'Quảng trường Tây An',
    name: 'Quảng trường Trung tâm · Trụ sở Thâm Không Liên Hiệp',
    enName: "Xi'an Academic City · Collective Central Plaza",
    imageUrl: SPACETREK_MEDIA.centralPlaza,
    imageAlt:
      'Quảng trường trung tâm trụ sở Thâm Không Liên Hiệp tại Thành phố Học thuật Tây An với quả cầu toàn ảnh quỹ đạo và tuyến cầu trên cao hiện đại',
    designation: 'Đặc khu Bán tự trị · Tây Nam Cố đô Tây An',
    coordinates: 'Đồng bằng Quan Trung · Chân dãy Tần Lĩnh',
    caption:
      'Không gian hội tụ của hàng chục nghìn nhà khoa học, kỹ sư và học giả đến từ hơn 90 quốc gia tại Thành phố Học thuật Tây An, tách biệt hoàn toàn với khu bảo tồn di sản cố đô.',
    specs: [
      { label: 'Thành lập đặc khu', value: 'Giữa thập niên 1970 (Quy chế đặc biệt Đế quốc)' },
      { label: 'Cấu trúc đô thị', value: 'Không công nghiệp nặng · Không TTTM đại trà' },
      { label: 'Quy chế pháp lý', value: 'Luật dân sự riêng về SHTT, dữ liệu & thị thực nhanh' },
      { label: 'Cư dân học thuật', value: 'Hàng chục nghìn nhà khoa học & sinh viên (>90 nước)' },
    ],
    highlights: [
      'Giao thông ngầm xanh sạch kết nối xuyên suốt các phòng thí nghiệm, thư viện dữ liệu và khu nội trú đa văn hóa.',
      'Quy chế miễn xung đột quy hoạch với di sản lịch sử cố đô Tây An, tựa lưng vào sườn bắc dãy Tần Lĩnh.',
    ],
  },
  {
    id: 'institute',
    tabLabel: 'Viện Nghiên cứu Thâm Không',
    name: 'Sảnh Chính · Viện Nghiên cứu Thâm Không',
    enName: 'Spacetrek Research Institute · Main Telemetry Hall',
    imageUrl: SPACETREK_MEDIA.researchInstituteHall,
    imageAlt:
      'Sảnh chính Viện Nghiên cứu Thâm Không với bệ điều phối toàn ảnh xanh lam và các vòm sinh học nghiên cứu bao quanh',
    designation: 'Trụ cột 01 · Đầu não Siêu dự án 20–50 năm',
    coordinates: 'Khu Lõi Trụ sở Chính · TP Học thuật Tây An',
    caption:
      'Trung tâm hoạch định các chương trình nghiên cứu nền tảng tầm nhìn nhiều thập kỷ và nơi đàm phán các hiệp ước chia sẻ dữ liệu khoa học đa phương giữa các cường quốc.',
    specs: [
      { label: 'Tầm nhìn dự án', value: 'Siêu dự án liên ngành dài hạn 20–50 năm' },
      { label: 'Mũi nhọn vật lý', value: 'Hệ thống đẩy không gian sâu · Siêu dẫn cực hạn' },
      { label: 'Mũi nhọn hệ thống', value: 'Khoa học nhận thức · Mô phỏng khí hậu hành tinh' },
      { label: 'Vai trò ngoại giao', value: 'Trung tâm đàm phán hiệp ước chia sẻ dữ liệu khoa học' },
    ],
    highlights: [
      'Miễn nhiễm áp lực thương mại hóa ngắn hạn nhờ quỹ ủy thác đa phương độc lập và ngân sách đồng tài trợ.',
      'Trực tiếp tiếp nhận sinh viên năm cuối xuất sắc từ Học viện Tinh Cự vào các nhóm nghiên cứu thực chiến.',
    ],
  },
  {
    id: 'academy',
    tabLabel: 'Học viện Tinh Cự (1974)',
    name: 'Khuôn viên Học viện Tinh Cự (Startorch Academy)',
    enName: 'Startorch Academy · Global Top-Tier University (Est. 1974)',
    imageUrl: SPACETREK_MEDIA.startorchAcademy,
    imageAlt:
      'Toàn cảnh khuôn viên Học viện Tinh Cự nằm dưới các vòng cung quỹ đạo trắng và xanh ngọc bích bao quanh khu giảng đường',
    designation: 'Trụ cột 02 · Đại học Hàng đầu Thế giới (2023)',
    coordinates: 'Vành đai Học thuật · Thành phố Học thuật Tây An',
    caption:
      'Cánh tay đào tạo nhân lực kế cận thành lập năm 1974, đứng đầu thế giới ở cả ba khối Kỹ thuật, Khoa học và Xã hội học nhờ triết lý đào tạo liên ngành bắt buộc.',
    specs: [
      { label: 'Năm thành lập', value: '1974 (Cánh tay đào tạo của Thâm Không Liên Hiệp)' },
      { label: 'Vị thế năm 2023', value: 'Hàng đầu thế giới về Kỹ thuật, Khoa học & Xã hội học' },
      { label: 'Đào tạo bắt buộc', value: 'STEM học Đạo đức & Thể chế ↔ Xã hội học Mô hình toán' },
      { label: 'Giá trị văn bằng', value: '"Tấm hộ chiếu quyền lực" qua thực chiến năm cuối tại Viện' },
    ],
    highlights: [
      'Sinh viên kỹ thuật & khoa học tự nhiên bắt buộc hoàn thành tín chỉ sâu về đạo đức công nghệ, lịch sử thể chế và xã hội học hệ thống.',
      'Sinh viên xã hội học bắt buộc thành thạo mô hình hóa toán học, khoa học dữ liệu và cơ chế vận hành công nghệ mũi nhọn.',
    ],
  },
];

export const SPACETREK_ENDOWMENT_TRUSTS: SpacetrekEndowmentTrust[] = [
  {
    index: '01',
    name: 'Hội đồng Khoa học Quốc gia Trung Hoa',
    originStatus: 'Sáng lập 1970 · Tài trợ Thường niên (Nước Chủ nhà)',
    role: 'Đồng cấp vốn hạt giống 1970, bảo trợ quy chế đặc khu Tây An và đóng góp ngân sách thường niên lớn nhất.',
    governanceNote:
      'Đóng vai trò đầu mối phối hợp hạ tầng đất đai, an ninh dân sự vòng ngoài và hợp tác học thuật quốc gia.',
  },
  {
    index: '02',
    name: 'Quỹ Ủy thác Cộng đồng Đại học British Commonwealth (cũ)',
    originStatus: 'Vốn hạt giống 1970 · Vận hành Độc lập',
    role: 'Đảm bảo nguồn sinh lời dài hạn cho học bổng, ghế giáo sư thỉnh giảng và chương trình trao đổi Canada – Úc.',
    governanceNote:
      'Dù định chế gốc đã giải thể hoặc tái cấu trúc theo biến thiên lịch sử, quỹ ủy thác vẫn hoạt động độc lập dưới Hội đồng Quản trị Liên Hiệp.',
  },
  {
    index: '03',
    name: 'Quỹ Ủy thác Ủy ban Khoa học Tây Đức (cũ)',
    originStatus: 'Vốn hạt giống 1970 · Vận hành Độc lập',
    role: 'Tài trợ hạ tầng vật lý năng lượng cao, kỹ thuật chính xác và vật liệu siêu dẫn chịu cực hạn.',
    governanceNote:
      'Duy trì cơ chế bảo toàn vốn và kiểm toán đa phương tách rời biến động ngân sách nhiệm kỳ tại châu Âu.',
  },
  {
    index: '04',
    name: 'Tổ chức Giáo dục, Khoa học và Văn hóa Liên Hợp Quốc (UNESCO)',
    originStatus: 'Cơ quan Bảo trợ Hiến chương 1970 · Đồng tài trợ Thường niên',
    role: 'Bảo chứng tính chính danh pháp lý siêu quốc gia, nguyên tắc phi lợi nhuận và cơ chế mở dữ liệu nhân loại.',
    governanceNote:
      'Giữ ghế giám sát đạo đức khoa học và điều phối sự tham gia của học giả từ hơn 90 quốc gia thành viên.',
  },
];

export const SPACETREK_UNDERCURRENTS: SpacetrekUndercurrent[] = [
  {
    code: 'UC-01',
    title: 'Cuộc Giằng co Ảnh hưởng Siêu quốc gia vs. Nước Chủ nhà',
    severity: 'Căng thẳng Địa chính trị · Mức Cao',
    publicSummary:
      'Dù vận hành theo Hiến chương phi lợi nhuận siêu quốc gia, việc đại bản doanh nằm giữa lục địa Trung Hoa Đế Quốc khiến các cường quốc phương Tây thường xuyên dè chừng rằng những đột phá lõi của Viện Nghiên cứu Thâm Không sẽ sớm được nước chủ nhà ưu tiên khai thác.',
    classifiedSummary:
      'Dù vận hành theo Hiến chương phi lợi nhuận siêu quốc gia, việc đại bản doanh nằm giữa lục địa Trung Hoa Đế Quốc khiến các cường quốc phương Tây thường xuyên dè chừng rằng những đột phá lõi của Viện Nghiên cứu Thâm Không sẽ sớm được nước chủ nhà ưu tiên khai thác.',
    publicSignal:
      'Tranh luận lặp lại tại Hội đồng Quản trị về quyền ưu tiên cấp phép bằng sáng chế và lưu trữ máy chủ dữ liệu gốc tại Tây An.',
    classifiedSignal:
      'Tranh luận lặp lại tại Hội đồng Quản trị về quyền ưu tiên cấp phép bằng sáng chế và lưu trữ máy chủ dữ liệu gốc tại Tây An.',
  },
  {
    code: 'UC-02',
    title: 'Dòng chảy Chất xám Bí mật & Hợp đồng Bảo mật',
    severity: 'Mạch ngầm Nhân sự · Nhạy cảm',
    requiresClearanceForDetail: true,
    publicSummary:
      `Trong giới học thuật Tây An lan truyền tin đồn rằng một số cựu sinh viên xuất sắc nhất của Học viện Tinh Cự và các nhóm nghiên cứu dị thường tại Viện đột ngột rút khỏi đời sống học thuật công khai sau khi ký hợp đồng bảo mật với Hội đồng Khoa học Quốc gia Trung Hoa — đích đến bị che mật hoàn toàn (${REDACTED_BLACKSHORES_TOKEN}).`,
    classifiedSummary:
      'Trong giới học thuật Tây An lan truyền tin đồn rằng một số cựu sinh viên xuất sắc nhất của Học viện Tinh Cự và các nhóm nghiên cứu dị thường tại Viện đột ngột rút khỏi đời sống học thuật công khai sau khi ký hợp đồng bảo mật với Hội đồng Khoa học Quốc gia Trung Hoa — hồ sơ đối chiếu Cấp 3–4 xác nhận mối liên hệ ngầm tới dự án nghiên cứu ngoài khơi Tây Thái Bình Dương tại Đặc khu Tuyệt mật Hắc Hải Ngạn (黑海岸).',
    publicSignal:
      `Hồ sơ công khai ghi nhận hiện tượng "rút lui học thuật đột ngột" hậu tốt nghiệp Tinh Cự; dữ liệu đối chiếu thực địa bị niêm phong: ${REDACTED_BLACKSHORES_TOKEN}.`,
    classifiedSignal:
      'Đối chiếu nhân sự Cấp 3–4 cho thấy tuyến tuyển chọn kín từ nhóm nghiên cứu dị thường Tây An chuyển thẳng tới các phân khu ngầm U-01..U-04 của Hắc Hải Ngạn (Tây Caroline).',
  },
  {
    code: 'UC-03',
    title: 'Ranh giới Đạo đức của "Tiền phương Tri thức"',
    severity: 'Thử thách Hiến chương 1970 · Trực diện',
    publicSummary:
      'Chủ tịch Chase C. Briscoe đang phải giữ thăng bằng trên lưỡi dao khi một số phân ban mũi nhọn tại Viện Nghiên cứu Thâm Không chạm tới những công nghệ đủ sức tái định hình trật tự địa chính trị thế giới, đặt dấu hỏi liệu Liên Hiệp có giữ trọn lời thề phi lợi nhuận năm 1970 hay không.',
    classifiedSummary:
      'Chủ tịch Chase C. Briscoe đang phải giữ thăng bằng trên lưỡi dao khi một số phân ban mũi nhọn tại Viện Nghiên cứu Thâm Không chạm tới những công nghệ đủ sức tái định hình trật tự địa chính trị thế giới, đặt dấu hỏi liệu Liên Hiệp có giữ trọn lời thề phi lợi nhuận năm 1970 hay không.',
    publicSignal:
      'Áp lực gia tăng từ Ủy ban Đạo đức Liên ngành của Học viện Tinh Cự đòi minh bạch hóa tiêu chuẩn công bố nghiên cứu lưỡng dụng.',
    classifiedSignal:
      'Áp lực gia tăng từ Ủy ban Đạo đức Liên ngành của Học viện Tinh Cự đòi minh bạch hóa tiêu chuẩn công bố nghiên cứu lưỡng dụng.',
  },
];

export const SPACETREK_PILLARS: MapActor[] = [
  {
    id: 'charter-1970',
    name: 'Hiến chương 14/10/1970 & Quỹ Ủy thác Đa phương',
    shortName: 'Hiến chương 1970',
    bloc: 'Nền tảng Pháp lý & Tài chính Siêu quốc gia',
    alignment: 'Phi lợi nhuận · Bảo trợ UNESCO · "Con Đường Thứ Ba"',
    threatLevel: 'Trung tâm',
    riskIndex: 18,
    mapCoords: { x: 240, y: 210 },
    summary:
      'Ký ngày 14/10/1970 dưới sự bảo trợ của UNESCO bởi Trung Hoa Đế Quốc, Canada, Úc, Tây Đức và các quốc gia đối tác, Thâm Không Liên Hiệp được thiết kế để tách rời nghiên cứu khoa học tiền phương khỏi vòng xoáy quân sự hóa của hai siêu cường.',
    keySignals: [
      'Cơ chế quỹ ủy thác đa phương gồm 4 trụ vốn hạt giống: Hội đồng Khoa học Quốc gia Trung Hoa, Cộng đồng Đại học British Commonwealth (cũ), Ủy ban Khoa học Tây Đức (cũ) và UNESCO.',
      'Ngay cả khi hai định chế gốc của Khối Thịnh vượng chung và Tây Đức đã giải thể hoặc tái cấu trúc, hai quỹ ủy thác vẫn vận hành độc lập dưới Hội đồng Quản trị Liên Hiệp.',
      'Ngân sách thường niên được neo vững bởi nước chủ nhà Trung Hoa Đế Quốc và UNESCO, giúp Liên Hiệp miễn nhiễm biến động ngân sách từng nhiệm kỳ chính phủ.',
    ],
    imperialLeverage:
      'Mô hình quỹ ủy thác đa phương giúp Trung Hoa Đế Quốc đồng sở hữu uy tín khoa học toàn cầu mà không mang tiếng độc đoán tài chính, tạo lá chắn chính danh vững chắc trong ngoại giao khoa học.',
  },
  {
    id: 'xian-city',
    name: "Thành phố Học thuật Tây An (Xi'an Academic City)",
    shortName: 'TP Học thuật Tây An',
    bloc: 'Đặc khu Tri thức Bán tự trị · Đồng bằng Quan Trung',
    alignment: 'Tây nam cố đô Tây An · Tựa lưng dãy Tần Lĩnh',
    threatLevel: 'Trung tâm',
    riskIndex: 24,
    mapCoords: { x: 420, y: 250 },
    summary:
      'Được xây dựng vào giữa thập niên 1970 theo quy chế đặc biệt của Trung Hoa Đế Quốc nhằm tránh xung đột với quy hoạch bảo tồn cố đô Tây An, đô thị vận hành như một "thành bang học thuật" bán tự trị giữa lòng lục địa.',
    keySignals: [
      'Sở hữu hệ thống luật dân sự riêng về sở hữu trí tuệ, tự do học thuật, lưu thông dữ liệu quốc tế và thị thực nghiên cứu nhanh cho học giả toàn cầu.',
      'Loại bỏ hoàn toàn khu công nghiệp nặng và trung tâm thương mại đại trà; quy hoạch xoay quanh tổ hợp phòng thí nghiệm, thư viện dữ liệu, khu nội trú đa văn hóa và giao thông ngầm xanh sạch.',
      'Quy tụ hàng chục nghìn nhà khoa học, kỹ sư và sinh viên từ hơn 90 quốc gia cùng sinh sống và nghiên cứu quanh năm.',
    ],
    imperialLeverage:
      'Đặt "thành bang tri thức" trong nội địa Quan Trung thay vì duyên hải giúp giảm thiểu nguy cơ gián điệp mặt biển, đồng thời thu hút mạng lưới tinh hoa toàn cầu tới sinh sống hợp pháp ngay trên lãnh thổ Đế quốc.',
  },
  {
    id: 'research-institute',
    name: 'Viện Nghiên cứu Thâm Không (Spacetrek Research Institute)',
    shortName: 'Viện Thâm Không',
    bloc: 'Trụ cột 01 · Hoạch định Siêu dự án 20–50 năm',
    alignment: 'Đầu não Nghiên cứu Nền tảng & Hiệp ước Dữ liệu',
    threatLevel: 'Biến số',
    riskIndex: 42,
    mapCoords: { x: 560, y: 210 },
    summary:
      'Là nơi đặt trụ sở chính của Liên Hiệp, Viện đóng vai trò đầu não hoạch định các siêu dự án khoa học liên ngành có tầm nhìn 20–50 năm, tách biệt khỏi áp lực lợi nhuận thương mại ngắn hạn.',
    keySignals: [
      'Năm hướng nghiên cứu lõi: hệ thống đẩy không gian sâu, vật liệu siêu dẫn chịu cực hạn, khoa học nhận thức, mô phỏng khí hậu quy mô hành tinh và quản trị khủng hoảng toàn cầu.',
      'Đóng vai trò bàn đàm phán kỹ thuật cho các hiệp ước chia sẻ dữ liệu khoa học đa phương giữa các cường quốc.',
      'Một số phân ban dị thường và công nghệ cực hạn đang tiến sát ranh giới đủ khả năng tái định hình cán cân địa chính trị toàn cầu.',
    ],
    imperialLeverage:
      'Là bể ươm tri thức nền tảng dài hạn không thể thay thế; chỉ cần duy trì quyền đồng tham gia minh bạch ở cấp dự án, Trung Hoa Đế Quốc đã nắm lợi thế tiếp thu công nghệ sớm hơn mọi đối thủ.',
  },
  {
    id: 'startorch-academy',
    name: 'Học viện Tinh Cự (Startorch Academy · 1974)',
    shortName: 'Học viện Tinh Cự',
    bloc: 'Trụ cột 02 · Đại học Liên ngành Hàng đầu Thế giới (2023)',
    alignment: 'Kỹ thuật · Khoa học · Xã hội học Bắt buộc Liên ngành',
    threatLevel: 'Trung tâm',
    riskIndex: 28,
    mapCoords: { x: 640, y: 310 },
    summary:
      'Thành lập năm 1974 như cánh tay đào tạo nhân lực kế cận của Liên Hiệp, Học viện Tinh Cự tính tới năm 2023 đã giữ vị thế đại học danh giá hàng đầu thế giới ở cả ba khối kỹ thuật, khoa học và xã hội học.',
    keySignals: [
      'Triết lý liên ngành bắt buộc hai chiều: sinh viên STEM phải hoàn thành tín chỉ sâu về đạo đức công nghệ, lịch sử thể chế và xã hội học hệ thống.',
      'Sinh viên xã hội học bắt buộc thành thạo mô hình hóa toán học, khoa học dữ liệu và nguyên lý vận hành các công nghệ mũi nhọn.',
      'Sinh viên năm cuối tham gia trực tiếp dự án thực chiến tại Viện Nghiên cứu Thâm Không, biến văn bằng Tinh Cự thành "tấm hộ chiếu quyền lực" toàn cầu.',
    ],
    imperialLeverage:
      'Cung cấp nguồn kỹ trị gia và nhà khoa học liên ngành đỉnh cao, đồng thời lan tỏa mạng lưới cựu sinh viên am hiểu văn hóa và thể chế Trung Hoa Đế Quốc ra khắp các chính phủ quốc tế.',
  },
  {
    id: 'briscoe-undercurrents',
    name: 'Kỷ nguyên Chase C. Briscoe & Các Mạch Ngầm Đương đại',
    shortName: 'Chủ tịch & Mạch ngầm',
    bloc: 'Lãnh đạo Đương nhiệm · Học giả & Nhà Ngoại giao Canada',
    alignment: 'Cân bằng Phương Tây ↔ Hội đồng Khoa học Quốc gia Trung Hoa',
    threatLevel: 'Cảnh báo cao',
    riskIndex: 66,
    mapCoords: { x: 480, y: 370 },
    summary:
      'Chủ tịch đương nhiệm Chase C. Briscoe (người Canada) là biểu tượng của sự cân bằng giữa các quỹ ủy thác Commonwealth/châu Âu với Hội đồng Khoa học Quốc gia Trung Hoa, nhưng đang đối diện ba mạch ngầm nhạy cảm về ảnh hưởng, dòng chảy chất xám và đạo đức tiền phương.',
    keySignals: [
      'Nghi kỵ phương Tây xoay quanh việc đặt trụ sở trên lãnh thổ Trung Hoa Đế Quốc có thể dẫn tới khai thác ưu tiên các đột phá của Viện.',
      'Tin đồn tại Tây An về nhóm cựu sinh viên xuất sắc Học viện Tinh Cự và nhóm nghiên cứu dị thường rút khỏi học thuật công khai sau hợp đồng bảo mật — liên hệ ngầm tới cơ sở tuyệt mật Hắc Hải Ngạn ngoài khơi Tây Thái Bình Dương.',
      'Thử thách lời thề phi lợi nhuận 1970 khi một số phân ban Viện chạm tới công nghệ có khả năng tái cấu trúc trật tự địa chính trị.',
    ],
    imperialLeverage:
      'Duy trì sự ủng hộ vững chắc với nhiệm kỳ cân bằng của Chủ tịch Briscoe là điều kiện tiên quyết để ngăn các quỹ ủy thác phương Tây rút vốn hoặc lập liên minh khoa học đối trọng ngoài tầm ảnh hưởng của Tây An.',
  },
];

export const SPACETREK_ASSESSMENTS: AssessmentSection[] = [
  {
    index: '01',
    title: 'Bối cảnh "Con Đường Thứ Ba" (1970) & Kiến trúc Quỹ Ủy thác Đa phương',
    subtitle: 'Hiến chương UNESCO ngày 14/10/1970 và cơ chế tự chủ tài chính xuyên thế kỷ',
    leadParagraph:
      'Cuối thập niên 1960, cuộc chạy đua công nghệ và không gian giữa hai siêu cường đe dọa quân sự hóa toàn bộ các mũi nhọn khoa học nhân loại. Ngày 14/10/1970, dưới sự bảo trợ của UNESCO, Trung Hoa Đế Quốc cùng Canada, Úc, Tây Đức và các nước đối tác ký Hiến chương thành lập Thâm Không Liên Hiệp (Spacetrek Collective) — một định chế học thuật – chính trị phi lợi nhuận mang tầm vóc siêu quốc gia.',
    points: [
      {
        heading: 'Sứ mệnh khai phá "Tiền phương Tri thức" phi ý thức hệ',
        detail:
          'Hiến chương 1970 xác lập không gian hợp tác mở cho vật lý năng lượng cao, kỹ thuật không gian sâu và các mô hình quản trị xã hội nhân loại tương lai, đặt chuẩn mực nghiên cứu tách khỏi xung đột khối quân sự.',
        evidence:
          'Văn kiện Hiến chương Thâm Không Liên Hiệp ký ngày 14/10/1970 dưới bảo trợ chính thức của UNESCO.',
      },
      {
        heading: 'Bốn nguồn vốn hạt giống và tính bất biến của quỹ ủy thác',
        detail:
          'Hội đồng Khoa học Quốc gia Trung Hoa, Cộng đồng Đại học British Commonwealth (cũ), Ủy ban Khoa học Tây Đức (cũ) và UNESCO đã đóng góp nguồn vốn hạt giống khổng lồ. Dù hai định chế gốc của Khối Thịnh vượng chung và Tây Đức đã giải thể hoặc tái cấu trúc theo thời cuộc, các quỹ ủy thác mang tên họ vẫn vận hành độc lập dưới sự giám sát của Hội đồng Quản trị Liên Hiệp.',
        evidence:
          'Cơ cấu ngân sách kép: lợi tức quỹ ủy thác đa phương độc lập + tài trợ thường niên từ Trung Hoa Đế Quốc và UNESCO.',
      },
      {
        heading: 'Miễn nhiễm trước biến động nhiệm kỳ chính trị',
        detail:
          'Nhờ không phụ thuộc hoàn toàn vào biểu quyết ngân sách từng năm của bất kỳ quốc hội đơn lẻ nào, Liên Hiệp duy trì được các siêu dự án khoa học kéo dài 20–50 năm không bị cắt đứt giữa chừng.',
        evidence:
          'Tỷ lệ hoàn thành chu kỳ dự án dài hạn vượt trội so với các chương trình quốc gia chịu áp lực chu kỳ bầu cử 4–5 năm.',
      },
    ],
  },
  {
    index: '02',
    title: "Thành phố Học thuật Tây An (Xi'an Academic City): Thành bang Tri thức Nội địa",
    subtitle: 'Quy chế bán tự trị giữa đồng bằng Quan Trung, tựa lưng dãy Tần Lĩnh (thập niên 1970)',
    leadParagraph:
      'Thay vì đặt đại bản doanh tại các đô thị tài chính ven biển náo nhiệt, Liên Hiệp chọn đồng bằng Quan Trung. Để bảo toàn không gian di sản cố đô Tây An, chính quyền Trung Hoa Đế Quốc ban hành quy chế đặc biệt kiến tạo Thành phố Học thuật Tây An ở phía tây nam thành phố truyền thống, tách biệt hoàn toàn về cả địa lý lẫn hành chính.',
    points: [
      {
        heading: 'Khung pháp lý dân sự đặc thù cho học thuật toàn cầu',
        detail:
          'Thành phố Học thuật Tây An vận hành như một "thành bang học thuật" bán tự trị với bộ quy tắc riêng về quyền sở hữu trí tuệ, tự do học thuật, lưu thông dữ liệu nghiên cứu xuyên biên giới và cơ chế thị thực nhanh dành cho nhà khoa học quốc tế.',
        evidence:
          'Nghị định Quy chế Đặc khu Học thuật Quan Trung giữa thập niên 1970; hơn 90 quốc gia có công dân cư trú nghiên cứu.',
      },
      {
        heading: 'Kiến trúc đô thị tri thức tinh khiết, không công nghiệp nặng',
        detail:
          'Quy hoạch đô thị loại trừ hoàn toàn công nghiệp nặng và trung tâm thương mại đại trà, tập trung toàn bộ không gian quanh các tổ hợp phòng thí nghiệm, thư viện dữ liệu khổng lồ, khu nội trú đa văn hóa và mạng lưới giao thông ngầm xanh sạch.',
        evidence:
          'Ảnh thực địa Quảng trường Trung tâm Tây An ghi nhận hệ thống hạ tầng cầu đi bộ, cây xanh và giao thông tự hành không phát thải.',
      },
    ],
  },
  {
    index: '03',
    title: 'Hệ Sinh thái Cộng sinh Hai Trụ cột: Viện Thâm Không & Học viện Tinh Cự',
    subtitle: 'Đầu não siêu dự án 20–50 năm gắn kết chặt với đại học liên ngành số 1 thế giới (2023)',
    leadParagraph:
      'Mọi năng lực học thuật của Thâm Không Liên Hiệp xoay quanh vòng tuần hoàn cộng sinh giữa hai tổ chức con đặt cùng trong Thành phố Học thuật Tây An: Viện Nghiên cứu Thâm Không giữ vai trò tổng công trình sư của các siêu dự án nhiều thập kỷ, còn Học viện Tinh Cự (thành lập năm 1974) là nguồn cung cấp tinh hoa liên ngành hàng đầu thế giới.',
    points: [
      {
        heading: 'Viện Nghiên cứu Thâm Không — Siêu dự án nền tảng & Ngoại giao dữ liệu',
        detail:
          'Không chạy theo thương mại hóa ngắn hạn, Viện tập trung giải các bài toán nền tảng như động cơ đẩy không gian sâu, vật liệu siêu dẫn chịu cực hạn, khoa học nhận thức, mô phỏng khí hậu quy mô hành tinh và quản trị khủng hoảng toàn cầu, đồng thời là nơi đàm phán hiệp ước chia sẻ dữ liệu khoa học giữa các cường quốc.',
        evidence:
          'Sảnh chính Viện Nghiên cứu Thâm Không vận hành như trung tâm điều phối đa ngành và hội nghị hiệp ước dữ liệu.',
      },
      {
        heading: 'Học viện Tinh Cự (1974) — Triết lý đào tạo liên ngành bắt buộc',
        detail:
          'Tính tới năm 2023, Học viện Tinh Cự dẫn đầu toàn cầu ở cả ba lĩnh vực Kỹ thuật, Khoa học và Xã hội học. Sinh viên STEM buộc phải học sâu về đạo đức công nghệ, lịch sử thể chế và xã hội học hệ thống; ngược lại, sinh viên xã hội học phải thành thạo mô hình hóa toán học, khoa học dữ liệu và cơ chế vận hành công nghệ mũi nhọn.',
        evidence:
          'Chương trình thực chiến năm cuối ngay tại Viện Nghiên cứu Thâm Không biến bằng tốt nghiệp Tinh Cự thành "tấm hộ chiếu quyền lực" được săn đón toàn cầu.',
      },
    ],
  },
  {
    index: '04',
    title: 'Kỷ nguyên Chase C. Briscoe & Ba Mạch Ngầm Đương đại',
    subtitle: 'Nghệ thuật giữ thăng bằng xuyên Thái Bình Dương trước áp lực địa chính trị và đạo đức',
    leadParagraph:
      'Đứng đầu Thâm Không Liên Hiệp hiện nay là Chủ tịch Chase C. Briscoe — học giả và nhà ngoại giao khoa học kỳ cựu người Canada có nhiều năm điều phối hợp tác xuyên Thái Bình Dương. Ông được bầu chọn làm biểu tượng cân bằng giữa các quỹ phương Tây và Hội đồng Khoa học Quốc gia Trung Hoa, song nhiệm kỳ của ông đang đối mặt ba mạch ngầm đầy nhạy cảm.',
    points: [
      {
        heading: 'Mạch ngầm 1 — Cuộc giằng co ảnh hưởng giữa tính siêu quốc gia và nước chủ nhà',
        detail:
          'Các cường quốc phương Tây liên tục duy trì tâm lý dè chừng khi trụ sở Liên Hiệp nằm trong nội địa Trung Hoa Đế Quốc, lo ngại các đột phá chiến lược của Viện Nghiên cứu Thâm Không sớm muộn sẽ được nước chủ nhà ưu tiên khai thác trước khi phổ biến rộng rãi.',
        evidence:
          'Các đề xuất rà soát quy chế chia sẻ bằng sáng chế từ đại diện quỹ ủy thác Commonwealth và châu Âu.',
      },
      {
        heading: 'Mạch ngầm 2 — Dòng chảy chất xám bí mật & Dự án Tây Thái Bình Dương',
        detail:
          'Trong cộng đồng học thuật Tây An râm ran tin đồn nhiều cựu sinh viên kiệt xuất nhất của Học viện Tinh Cự cùng các nhóm nghiên cứu dị thường tại Viện đột ngột rút khỏi đời sống học thuật công khai sau khi ký hợp đồng bảo mật với Hội đồng Khoa học Quốc gia Trung Hoa, được cho là chuyển tới một dự án tuyệt mật ngoài khơi Tây Thái Bình Dương — liên hệ ngầm tới cơ sở tuyệt mật Hắc Hải Ngạn.',
        evidence:
          'Hồ sơ chuyển công tác bảo mật của Hội đồng Khoa học Quốc gia Trung Hoa và liên hệ ngầm tới Đặc khu Hắc Hải Ngạn (Tây Caroline).',
      },
      {
        heading: 'Mạch ngầm 3 — Ranh giới đạo đức của "Tiền phương Tri thức"',
        detail:
          'Khi một số phân ban tại Viện Nghiên cứu Thâm Không chạm tới những công nghệ có khả năng tái định hình trật tự địa chính trị thế giới, Chủ tịch Briscoe buộc phải bước đi trên lưỡi dao để chứng minh Liên Hiệp vẫn trung thành với lời thề phi lợi nhuận năm 1970.',
        evidence:
          'Tranh luận nội bộ tại Hội đồng Quản trị và Ủy ban Đạo đức Công nghệ Học viện Tinh Cự về ngưỡng công bố công khai.',
      },
    ],
  },
];

export const SPACETREK_BALANCE_METRICS: BalanceMetric[] = [
  {
    actor: 'Hiến chương UNESCO (14/10/1970)',
    posture: 'Siêu quốc gia · Phi lợi nhuận',
    militaryIndex: '4 Quốc gia nòng cốt + Đối tác',
    economicLeverage: 'Quỹ ủy thác đa phương 4 trụ cột',
    thawProbability: 'Ổn định cao (53 năm)',
    priority: 'Giữ vững chính danh toàn cầu',
  },
  {
    actor: 'Thành phố Học thuật Tây An',
    posture: 'Đặc khu bán tự trị (Quan Trung)',
    militaryIndex: '>90 Quốc gia cư trú',
    economicLeverage: 'Luật SHTT, dữ liệu & thị thực riêng',
    thawProbability: 'Cần cân bằng an ninh – mở cửa',
    priority: 'Bảo toàn môi trường học thuật',
  },
  {
    actor: 'Viện Nghiên cứu Thâm Không',
    posture: 'Đầu não siêu dự án 20–50 năm',
    militaryIndex: '5 Mũi nhọn liên ngành lõi',
    economicLeverage: 'Hiệp ước chia sẻ dữ liệu đa phương',
    thawProbability: 'Áp lực công nghệ lưỡng dụng tăng',
    priority: 'Cân bằng công bố & bảo mật',
  },
  {
    actor: 'Học viện Tinh Cự (Est. 1974)',
    posture: 'Đại học Top đầu Thế giới (2023)',
    militaryIndex: '3 Khối: Kỹ thuật · Khoa học · Xã hội',
    economicLeverage: '"Hộ chiếu quyền lực" toàn cầu',
    thawProbability: 'Thu hút nhân tài mức tối đa',
    priority: 'Giữ chuẩn liên ngành bắt buộc',
  },
  {
    actor: 'Chủ tịch Chase C. Briscoe',
    posture: 'Ngoại giao khoa học cân bằng (Canada)',
    militaryIndex: 'Cầu nối Phương Tây ↔ Trung Hoa',
    economicLeverage: 'Giữ niềm tin quỹ Commonwealth & Đức',
    thawProbability: 'Áp lực giằng co song phương',
    priority: 'Ủng hộ cơ chế trung lập mềm',
  },
  {
    actor: 'Mạch ngầm Dòng chảy Chất xám',
    posture: 'Hợp đồng bảo mật hậu tốt nghiệp',
    militaryIndex: 'Nhóm dị thường & Tinh hoa Tinh Cự',
    economicLeverage: 'Liên hệ ngầm tới Đặc khu Hắc Hải Ngạn',
    thawProbability: 'Nguy cơ tin đồn gây xói mòn uy tín',
    priority: 'Tách bạch vỏ bọc công khai',
  },
];

export const SPACETREK_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'st-rec-1',
    code: 'ST-01',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn (0–3 tháng)',
    title: 'Tái khẳng định Quy chế Bán tự trị Tây An & Ủng hộ Nhiệm kỳ Briscoe',
    target: 'Hội đồng Khoa học Quốc gia Trung Hoa & Bộ Ngoại giao',
    objective:
      'Củng cố niềm tin của các quỹ ủy thác Commonwealth, châu Âu và UNESCO nhằm chặn đứng nguy cơ phương Tây rút học giả hoặc cắt đồng tài trợ.',
    execution: [
      'Công bố bản cam kết minh bạch chu kỳ 5 năm bảo vệ quy chế thị thực nhanh, tự do lưu thông dữ liệu học thuật và luật SHTT riêng của Thành phố Học thuật Tây An.',
      'Phối hợp với Văn phòng Chủ tịch Chase C. Briscoe đồng tổ chức Diễn đàn Tiền phương Tri thức 2023 có sự góp mặt đầy đủ đại diện Canada, Úc, Đức và UNESCO.',
    ],
    riskTradeoff:
      'Đòi hỏi kiềm chế các biện pháp kiểm soát hành chính lộ liễu từ nội địa; đổi lại bảo vệ trọn vẹn vị thế trung tâm khoa học thế giới tại Quan Trung.',
  },
  {
    id: 'st-rec-2',
    code: 'ST-02',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn (0–3 tháng)',
    title: 'Thiết lập Tường lửa Tuyển dụng Độc lập cho Dòng chảy Chất xám Nhạy cảm',
    target: 'Hội đồng Khoa học Quốc gia Trung Hoa & Cơ quan Nhân sự Liên ngành',
    objective:
      'Ngăn các tin đồn về hợp đồng bảo mật hậu tốt nghiệp Tinh Cự và liên hệ ngầm tới Hắc Hải Ngạn làm tổn hại danh tiếng trung lập của Thâm Không Liên Hiệp.',
    execution: [
      'Tách biệt hoàn toàn quy trình ký kết hợp đồng nghiên cứu quốc gia khỏi khuôn viên học thuật Tây An; chấm dứt mọi hình thức rút nhân sự đột ngột không có giai đoạn chuyển tiếp dân sự.',
      'Xây dựng chương trình học bổng nghiên cứu sau tiến sĩ công khai song song để điều hòa truyền thông trong cộng đồng cựu sinh viên Học viện Tinh Cự.',
    ],
    riskTradeoff:
      'Làm chậm đôi chút tốc độ điều chuyển chuyên gia dị thường, nhưng giảm mạnh rủi ro phản ứng dây chuyền từ Ủy ban Đạo đức Quốc tế.',
  },
  {
    id: 'st-rec-3',
    code: 'ST-03',
    horizon: 'medium',
    horizonLabel: 'Trung hạn (3–12 tháng)',
    title: 'Chuẩn hóa Hiến chương Đạo đức Công nghệ Lưỡng dụng tại Viện Thâm Không',
    target: 'Hội đồng Quản trị Liên Hiệp & Viện Nghiên cứu Thâm Không',
    objective:
      'Giải tỏa áp lực "đi trên lưỡi dao" của Chủ tịch Briscoe trước các phân ban chạm ngưỡng công nghệ tái định hình địa chính trị.',
    execution: [
      'Thiết lập hệ thống phân tầng công bố 3 mức (Mở toàn cầu / Chia sẻ thành viên Hiến chương / Lưu trữ thẩm định đạo đức) có sự đồng giám sát của UNESCO.',
      'Tích hợp chuyên gia Xã hội học hệ thống từ Học viện Tinh Cự vào hội đồng thẩm định ngay từ giai đoạn thiết kế siêu dự án 20–50 năm.',
    ],
    riskTradeoff:
      'Tăng quy trình thẩm định trước khi công bố các đột phá siêu dẫn và đẩy không gian sâu, nhưng bảo vệ vững chắc lời thề phi lợi nhuận 1970.',
  },
  {
    id: 'st-rec-4',
    code: 'ST-04',
    horizon: 'medium',
    horizonLabel: 'Trung hạn (3–12 tháng)',
    title: 'Mở rộng Quỹ Đồng tài trợ Siêu dự án Khí hậu & Không gian Sâu Xuyên Thái Bình Dương',
    target: 'Bộ Tài chính · Quỹ Ủy thác Commonwealth & Quỹ Khoa học Tây Đức (cũ)',
    objective:
      'Biến sự hiện diện của các quỹ phương Tây thành lợi ích ràng buộc sâu sắc, khiến mọi phương án tẩy chay Liên Hiệp đều trở nên quá đắt đỏ.',
    execution: [
      'Triển khai cơ chế đối ứng vốn 1:1 giữa Hội đồng Khoa học Quốc gia Trung Hoa và hai quỹ ủy thác độc lập cho cụm mô phỏng khí hậu hành tinh.',
      'Mở rộng mạng lưới trạm quan trắc vệ tinh hợp tác giữa Tây An, Ottawa, Canberra và Berlin dưới danh nghĩa UNESCO.',
    ],
    riskTradeoff:
      'Gia tăng chi phí đối ứng thường niên nhưng tạo ra độ gắn kết thể chế bền vững trong ít nhất 15–20 năm.',
  },
  {
    id: 'st-rec-5',
    code: 'ST-05',
    horizon: 'long',
    horizonLabel: 'Dài hạn (1–3 năm)',
    title: 'Xây dựng Mạng lưới Viện Phân nhánh Liên kết của Học viện Tinh Cự',
    target: 'Học viện Tinh Cự (Startorch Academy) & Mạng lưới Cựu sinh viên Toàn cầu',
    objective:
      'Củng cố vị thế đại học số 1 thế giới của Tinh Cự đồng thời mở rộng ảnh hưởng mềm học thuật của Thành phố Học thuật Tây An ra toàn cầu.',
    execution: [
      'Thành lập các trung tâm trao đổi học kỳ liên ngành (STEM + Xã hội học hệ thống) liên kết giữa Tây An với các đại học đối tác tại Canada, Úc và châu Âu.',
      'Giữ trọn chuẩn đào tạo liên ngành bắt buộc và quyền thực chiến năm cuối tại Viện Nghiên cứu Thâm Không làm tiêu chuẩn cốt lõi không pha loãng.',
    ],
    riskTradeoff:
      'Cần kiểm soát nghiêm chất lượng tuyển sinh khi mở rộng quy mô quốc tế để bảo toàn giá trị "tấm hộ chiếu quyền lực" của văn bằng Tinh Cự.',
  },
  {
    id: 'st-rec-6',
    code: 'ST-06',
    horizon: 'contingency',
    horizonLabel: 'Dự phòng Khẩn cấp',
    title: 'Kịch bản Ứng phó Nếu Phương Tây Đòi Tách Trụ sở hoặc Rút Quỹ Ủy thác',
    target: 'Văn phòng Hoàng đế · Hội đồng Khoa học Quốc gia Trung Hoa',
    objective:
      'Đảm bảo hoạt động nghiên cứu và đào tạo tại Thành phố Học thuật Tây An không bị gián đoạn nếu căng thẳng địa chính trị bùng phát ngoài dự kiến.',
    execution: [
      'Kích hoạt điều khoản bảo vệ tài sản quỹ ủy thác đa phương theo Hiến chương 1970 dưới trọng tài UNESCO, ngăn chặn việc đơn phương đóng băng dòng tiền học thuật.',
      'Chuẩn bị gói ngân sách dự phòng quốc gia để bảo lãnh 100% lương nghiên cứu sinh và vận hành phòng thí nghiệm cho toàn bộ học giả từ 90+ quốc gia đang cư trú tại Tây An.',
    ],
    riskTradeoff:
      'Chỉ kích hoạt khi có khủng hoảng ngoại giao nghiêm trọng nhằm tránh gây cảm giác Trung Hoa Đế Quốc tìm cách quốc hữu hóa Liên Hiệp.',
  },
];

export const SPACETREK_POSTURES: StrategicPosture[] = [
  {
    id: 'wedge',
    name: 'Phương án A · Trung lập Minh bạch & Đòn bẩy Mềm (Đề xuất)',
    tagline: 'Giữ trọn quy chế bán tự trị Tây An, hậu thuẫn Briscoe và tách bạch ranh giới bảo mật',
    description:
      'Tôn trọng tuyệt đối quyền tự trị học thuật của Thành phố Học thuật Tây An và vai trò cân bằng của Chủ tịch Chase C. Briscoe, đồng thời thiết lập cơ chế chia sẻ công nghệ minh bạch nhiều tầng và tường lửa rõ ràng đối với các chương trình bảo mật quốc gia.',
    projectedOutcome: {
      japanRetention: 'Niềm tin UNESCO & Quỹ Tây phương ở mức 88–94%',
      dprkRetention: 'Duy trì vị thế số 1 của Tinh Cự & Viện Thâm Không',
      encirclementRisk: 'Thấp — Ngăn được xu hướng lập liên minh khoa học tách rời',
      domesticCost: 'Vừa phải — Đòi hỏi kỷ luật cao khi tách tuyển dụng mật khỏi Tây An',
    },
    directiveSummary:
      'Phê duyệt gói bảo đảm quy chế đặc khu Tây An 5 năm, ủng hộ khung đạo đức lưỡng dụng của Chủ tịch Briscoe và chuẩn hóa tường lửa tuyển dụng ngoài khuôn viên học thuật.',
  },
  {
    id: 'deterrence',
    name: 'Phương án B · Ưu tiên Khai thác Nội địa & Siết Kiểm soát Chủ nhà',
    tagline: 'Tăng quyền ưu tiên tiếp cận đột phá Viện Thâm Không cho Hội đồng Khoa học Quốc gia',
    description:
      'Tận dụng vị thế nước chủ nhà và nguồn tài trợ thường niên lớn nhất để thiết lập quyền thẩm định và ưu tiên chuyển giao nội địa đối với mọi kết quả vật lý năng lượng cao, siêu dẫn và kỹ thuật không gian sâu từ Viện Nghiên cứu Thâm Không.',
    projectedOutcome: {
      japanRetention: 'Niềm tin Quỹ Commonwealth & Đức giảm xuống dưới 45%',
      dprkRetention: 'Tăng tốc hấp thụ công nghệ ngắn hạn (+30% trong 18 tháng)',
      encirclementRisk: 'Cao — Nguy cơ các học giả phương Tây rút khỏi Tây An',
      domesticCost: 'Trung bình — Gia tăng ma sát trực diện với UNESCO và Briscoe',
    },
    directiveSummary:
      'Chỉ cân nhắc áp dụng từng phần ở cấp công nghệ cực hạn nếu trật tự hợp tác khoa học quốc tế đổ vỡ hoàn toàn.',
  },
  {
    id: 'bargain',
    name: 'Phương án C · Mở rộng Liên minh Học thuật Xuyên Thái Bình Dương',
    tagline: 'Đồng bảo trợ mở rộng quy mô Tây An, mời thêm đối tác đồng góp quỹ mới',
    description:
      'Chủ động mở cửa đón thêm các quỹ học thuật trung lập mới vào cơ chế đồng tài trợ dưới sự điều phối của UNESCO và Chủ tịch Briscoe, biến Thành phố Học thuật Tây An thành "Thụy Sĩ của Khoa học Nhân loại" không thể bị trừng phạt hay cô lập.',
    projectedOutcome: {
      japanRetention: 'Mở rộng đồng minh học thuật lên >110 quốc gia',
      dprkRetention: 'Nguồn vốn siêu dự án 20–50 năm tăng mạnh (+40%)',
      encirclementRisk: 'Rất thấp — Tính đa phương khóa chặt mọi ý đồ cô lập',
      domesticCost: 'Thấp về tài chính, nhưng giảm tỷ trọng chi phối đơn phương',
    },
    directiveSummary:
      'Phù hợp triển khai song hành cùng Phương án A trong trung và dài hạn nhằm khóa chặt vị thế toàn cầu của Thành phố Học thuật Tây An.',
  },
];

/**
 * Redacts covert references to Hắc Hải Ngạn for Level 1–2 clearances while preserving
 * full cross-reference intelligence for Level 3–4 sessions (both in UI and exports).
 */
export function redactBlackShoresTextForClearance(text: string, accessLevel: number): string {
  if (accessLevel >= 3) return text;

  return text
    .replace(
      /liên hệ ngầm tới cơ sở tuyệt mật Hắc Hải Ngạn ngoài khơi Tây Thái Bình Dương/gi,
      `đích đến bị che mật hoàn toàn (${REDACTED_BLACKSHORES_TOKEN})`
    )
    .replace(
      /liên hệ ngầm tới cơ sở tuyệt mật Hắc Hải Ngạn/gi,
      `liên hệ tới cơ sở ngoài khơi bị che mật (${REDACTED_BLACKSHORES_TOKEN})`
    )
    .replace(
      /liên hệ ngầm tới Đặc khu Hắc Hải Ngạn \(Tây Caroline\)/gi,
      `dữ liệu đối chiếu thực địa bị niêm phong (${REDACTED_BLACKSHORES_TOKEN})`
    )
    .replace(
      /Liên hệ ngầm tới Đặc khu Hắc Hải Ngạn/gi,
      `Cơ sở đối chiếu bị che mật (${REDACTED_BLACKSHORES_TOKEN})`
    )
    .replace(
      /liên hệ ngầm tới Hắc Hải Ngạn/gi,
      `liên hệ tới dự án ngoài khơi bị che mật (${REDACTED_BLACKSHORES_TOKEN})`
    )
    .replace(/Đặc khu Tuyệt mật Hắc Hải Ngạn \(黑海岸\)/gi, REDACTED_BLACKSHORES_TOKEN)
    .replace(/Đặc khu Hắc Hải Ngạn/gi, REDACTED_BLACKSHORES_TOKEN)
    .replace(/Hắc Hải Ngạn/gi, REDACTED_BLACKSHORES_TOKEN);
}

export function applySpacetrekClearanceFilter<T extends DossierBundle>(
  dossier: T,
  accessLevel: number
): T {
  if (accessLevel >= 3) return dossier;
  const clean = (value: string) => redactBlackShoresTextForClearance(value, accessLevel);

  return {
    ...dossier,
    meta: {
      ...dossier.meta,
      title: clean(dossier.meta.title),
      leadDeck: clean(dossier.meta.leadDeck),
    },
    actors: dossier.actors.map((actor) => ({
      ...actor,
      summary: clean(actor.summary),
      keySignals: actor.keySignals.map(clean),
      imperialLeverage: clean(actor.imperialLeverage),
    })),
    assessments: dossier.assessments.map((sec) => ({
      ...sec,
      subtitle: clean(sec.subtitle),
      leadParagraph: clean(sec.leadParagraph),
      points: sec.points.map((pt) => ({
        ...pt,
        heading: clean(pt.heading),
        detail: clean(pt.detail),
        evidence: clean(pt.evidence),
      })),
    })),
    balance: dossier.balance.map((row) => ({
      ...row,
      actor: clean(row.actor),
      posture: clean(row.posture),
      militaryIndex: clean(row.militaryIndex),
      economicLeverage: clean(row.economicLeverage),
      thawProbability: clean(row.thawProbability),
      priority: clean(row.priority),
    })),
    recommendations: dossier.recommendations.map((rec) => ({
      ...rec,
      title: clean(rec.title),
      target: clean(rec.target),
      objective: clean(rec.objective),
      execution: rec.execution.map(clean),
      riskTradeoff: clean(rec.riskTradeoff),
    })),
    postures: dossier.postures.map((posture) => ({
      ...posture,
      description: clean(posture.description),
      directiveSummary: clean(posture.directiveSummary),
    })),
  };
}
