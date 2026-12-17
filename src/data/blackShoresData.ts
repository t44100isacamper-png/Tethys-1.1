import {
  AssessmentSection,
  BalanceMetric,
  RecommendationItem,
  StrategicPosture,
} from './briefingData';
import { MapActor } from '../components/StrategicMap';

export const BLACK_SHORES_META = {
  codename: 'Amethyst Adaptive Intelligence System',
  authority: 'Bộ An ninh Đế Quốc · Hội đồng Tối mật Đặc khu Hắc Hải Ngạn (Minh Đình)',
  documentRef: 'TỐI MẬT-BSH/[REDACTED]',
  periodCovered: 'Ngày lập: [██/██/████ · REDACTED] · Lưu trữ 1698 – Hiện đại',
  classification: 'Tuyệt mật Hắc Hải Ngạn · Giao thức Bóng Tối Cấp 4 · Ngày phát hành [REDACTED]',
  title:
    'Hồ sơ Đặc khu Mật Hắc Hải Ngạn (黑海岸): Dị thường Stormy Seas, Tổ hợp Ngầm Hai Tầng & Hệ thống Giữ Bí Mật 4 Lớp',
  leadDeck:
    'Báo cáo tổng hợp lưu trữ tại [██/██/████ — REDACTED] về Hắc Hải Ngạn (黑海岸) — quần đảo núi lửa bazan đen biệt lập tại rìa lòng chảo Tây Caroline (6°30′B–8°15′B, 142°40′Đ–145°10′Đ), bao bọc bởi dị thường khí tượng bán vĩnh cửu Stormy Seas đường kính gần 180 hải lý. Từ ghi chép thương thuyền Phúc Kiến năm 1698 đến cuộc tái phát hiện bí mật năm 1926 dưới thời Trung Hoa Đế Quốc, vỏ bọc Trạm Khí tượng 1952 và siêu tổ hợp hai tầng (Black Shores Archipelago / Black Shores Underground Region) từ 1966 đến nay, toàn bộ quần đảo được bảo vệ tuyệt đối bởi Giao thức Bóng Tối 4 lớp.',
};

export interface ShadowProtocolLayer {
  code: string;
  name: string;
  range: string;
  mechanism: string;
  countermeasure: string;
  signatureControl: string;
}

export interface UndergroundSubsector {
  id: string;
  code: string;
  name: string;
  depth: string;
  functionSummary: string;
  clearance: string;
  redactedTimestamp: string;
  clearedNote: string;
}

export interface BlackShoresTimelineEntry {
  era: string;
  title: string;
  detail: string;
  status: string;
}

export interface ClassifiedIncident {
  id: string;
  redactedDate: string;
  clearedPeriod: string;
  perimeter: string;
  title: string;
  response: string;
  outcome: string;
}

export const SHADOW_PROTOCOL_LAYERS: ShadowProtocolLayer[] = [
  {
    code: 'LỚP 01',
    name: 'Xóa Dấu vết & Thao túng Hồ sơ',
    range: 'Toàn cầu · Kho ảnh vệ tinh & Hải đồ',
    mechanism:
      'Hải đồ hàng hải quốc tế từ thập niên 1950 chỉ ghi nhận khu vực là bãi đá ngầm không thể neo đậu kèm trạm khí tượng tự động nhỏ. Đế Quốc duy trì thỏa thuận ngầm và cài cắm dữ liệu giả vào kho ảnh vệ tinh thương mại, tự động phủ mây kỹ thuật số hoặc ghép mặt biển trống lên tọa độ thực.',
    countermeasure:
      'Toàn bộ nhân sự ra đảo đều bị xóa hồ sơ nhân thân khỏi hệ thống dân sự đại lục và ký chế độ bảo mật trọn đời.',
    signatureControl: 'Xóa sạch dấu vết hành chính & dữ liệu không ảnh thương mại',
  },
  {
    code: 'LỚP 02',
    name: 'Mạng lưới Gây nhiễu Điện từ (EW)',
    range: 'Bán kính 50 – 15 hải lý quanh vành đai đảo vệ tinh',
    mechanism:
      'Các trạm phát dọc theo vành đai đảo vệ tinh tạo trường nhiễu điện từ có kiểm soát — tuyệt đối không chặn đứt hoàn toàn tín hiệu để tránh tạo "vùng chết" nhân tạo gây nghi ngờ.',
    countermeasure:
      'Giả mạo vệ tinh định vị (GNSS spoofing), làm lệch tinh vi la bàn từ trường và tạo nhiễu nền tự nhiên lên radar của tàu thuyền/máy bay đi lạc để âm thầm nắn quỹ đạo vòng tránh xa quần đảo.',
    signatureControl: 'Nắn quỹ đạo thụ động · Không để lại dấu hiệu tác chiến điện tử thô',
  },
  {
    code: 'LỚP 03',
    name: 'Hệ thống Nhiễu Nhận thức (Cognitive Deterrence Array)',
    range: 'Bán kính 15 – 10 hải lý (Vành đai áp sát)',
    mechanism:
      'Cộng hưởng giữa sóng hạ âm tần số cực thấp (17–19 Hz) phát từ loa mảng ngầm dưới nước và ven bờ, kết hợp xung điện từ tần số cực thấp (ELF) điều biến yếu.',
    countermeasure:
      'Tác động trực tiếp lên hệ tiền đình và hạch hạnh nhân não người: gây bất an vô cớ, buồn nôn nhẹ, mất phương hướng không gian và ảo giác ngoại vi thoáng qua trong sương mù. Kết hợp tiếng gầm sóng bão Stormy Seas khiến thủy thủ/phi công quay đầu lập tức và tự hợp lý hóa là say sóng hoặc thời tiết cực đoan.',
    signatureControl: '17–19 Hz hạ âm + ELF yếu · Không gây tổn thương thực thể lưu dấu',
  },
  {
    code: 'LỚP 04',
    name: 'Thiết bị Kích ứng Thời tiết Cục bộ',
    range: 'Vành đai nội vi Stormy Seas · Đáp ứng 20 – 30 phút',
    mechanism:
      'Khai thác nền khí tượng bất ổn có sẵn của Stormy Seas thông qua mạng lưới phao nhiệt biển và hệ thống gieo mây (phát tán hạt bạc iodide và muối hút ẩm bằng UAV hoặc tên lửa tầm thấp).',
    countermeasure:
      'Kích hoạt ngay khi vệ tinh trinh sát ngoại quốc bay qua hoặc có tàu lạ áp sát vành đai; không tạo bão từ hư không mà khuếch đại tốc độ ngưng tụ hơi nước sẵn có, kéo mây giông tầng thấp và sương mù đặc che kín hoàn toàn quần đảo trong 20–30 phút.',
    signatureControl: 'Hòa lẫn hoàn toàn vào dị thường Stormy Seas tự nhiên',
  },
];

export const UNDERGROUND_SUBSECTORS: UndergroundSubsector[] = [
  {
    id: 'u-01',
    code: 'U-01',
    name: 'Trục Điều áp & Hệ thống Tàu Điện từ Liên đảo',
    depth: 'Độ sâu -45 m đến -140 m (Dưới hầm chứa Trạm Khí tượng)',
    functionSummary:
      'Mạng lưới trục thang máy điều áp ngụy trang kín dưới hầm chứa Trạm Khí tượng bề mặt, nối thẳng xuống tuyến đường hầm tàu điện từ (Maglev) khoét xuyên đá bazan liên kết đảo chính với các đảo vệ tinh đặt trạm EW.',
    clearance: 'Cấp B2 · Nhân sự Biệt phái Vĩnh viễn',
    redactedTimestamp: '[██/██/████ · REDACTED]',
    clearedNote: 'Kiểm định niêm phong điều áp chu kỳ gần nhất: Đạt 100% kín khí và cách âm',
  },
  {
    id: 'u-02',
    code: 'U-02',
    name: 'Lò phản ứng Địa nhiệt Thủy nhiệt Đáy biển',
    depth: 'Độ sâu -320 m đến -480 m (Giáp mạch thủy nhiệt Tây Caroline)',
    functionSummary:
      'Tổ hợp lò phản ứng địa nhiệt khai thác trực tiếp nhiệt năng từ mạch thủy nhiệt đáy biển nằm ngay dưới quần đảo — bảo đảm tự chủ hoàn toàn điện năng cho toàn khu ngầm mà không cần tiếp nhiên liệu hóa thạch dễ lộ dấu nhiệt.',
    clearance: 'Cấp B3 · Kỹ sư Năng lượng Hoàng gia',
    redactedTimestamp: '[██/██/████ · REDACTED]',
    clearedNote: 'Công suất ổn định 24/7; xả nhiệt hòa tan trực tiếp vào dòng đối lưu ấm đáy biển',
  },
  {
    id: 'u-03',
    code: 'U-03',
    name: 'Phòng Thí nghiệm Vật lý Năng lượng Cao & Công nghệ Dị thường',
    depth: 'Độ sâu -180 m đến -310 m (Trong khoang ống dung nham cổ)',
    functionSummary:
      'Trái tim của Phòng thí nghiệm Hắc Hải Ngạn: tận dụng lớp vỏ đá bazan dày hàng trăm mét làm lá chắn bức xạ và cách ly chấn động tự nhiên cho các thử nghiệm vật lý năng lượng cao, vũ khí và công nghệ dị thường tối mật.',
    clearance: 'Cấp Tối mật Đặc biệt · Trực thuộc Đỉnh Triều đình',
    redactedTimestamp: '[██/██/████ · REDACTED]',
    clearedNote: 'Vận hành độc lập ngoài quy trình hành chính 15 Bộ; kiểm soát sinh trắc học 3 tầng',
  },
  {
    id: 'u-04',
    code: 'U-04',
    name: 'Cảng Tàu ngầm Chìm & Kho Hậu cần Hang Bazan',
    depth: 'Độ sâu -60 m đến -120 m (Cửa hang ngập nước kín gió)',
    functionSummary:
      'Tận dụng hệ thống vịnh nước sâu kín gió và hang động đá bazan ăn sâu xuống lòng đất đã được ghi nhận từ năm 1702 để xây dựng cảng tàu ngầm chìm, cho phép tàu ngầm tiếp vận và tàu nghiên cứu ra vào hoàn toàn dưới mặt nước mà vệ tinh quang học không thể phát hiện.',
    clearance: 'Cấp B2 · Hải đội Hậu cần Mật Tây Caroline',
    redactedTimestamp: '[██/██/████ · REDACTED]',
    clearedNote: 'Hoàn toàn không có dấu hiệu bốc dỡ hàng nhạy cảm trên cầu cảng bề mặt',
  },
];

export const BLACK_SHORES_TIMELINE: BlackShoresTimelineEntry[] = [
  {
    era: '1698 (Khang Hi thứ 37)',
    title: 'Phát hiện Tình cờ — Hắc Ngạn Đảo',
    detail:
      'Đội thương thuyền Phúc Kiến đi từ Tuyền Châu sang Lữ Tống (Philippines) gặp cuồng phong bất thường dạt hàng trăm dặm về đông nam. Sau hơn 2 tuần trong sương mù đặc quánh, 2 thuyền sống sót va rạn đá ven đảo đá bazan đen.',
    status: 'Sử liệu Tiền triều',
  },
  {
    era: '1702 – 1714',
    title: 'Nhật ký Tuần phủ Phúc Kiến & Lệnh Niêm phong "Tử Hải"',
    detail:
      'Nhật ký năm 1702 ghi nhận đảo hoang vu, vịnh sâu kín gió và hang bazan ăn sâu lòng đất. Năm 1714, đoàn khảo sát thủy sư nhà Thanh mất liên lạc hoàn toàn trong Stormy Seas; Binh bộ xếp vào "tử hải" và niêm phong hồ sơ suốt 2 thế kỷ.',
    status: 'Niêm phong Binh bộ',
  },
  {
    era: '1924 – 1936 (Mốc 1926)',
    title: 'Tái phát hiện & Chiếm hữu Bí mật dưới thời Trung Hoa Đế Quốc',
    detail:
      'Hậu biến cố 1911, Cục Đo đạc Hải quân Đế Quốc rà kho hải đồ cổ thấy bản ghi 1702. Năm 1926, hải đội tuần dương bọc thép xuyên vành đai sương mù tái xác nhận tọa độ; Hoàng gia lập tức biến thành vùng đặc khu mật.',
    status: 'Đặc khu Mật Hoàng gia',
  },
  {
    era: '1938 – 1965 (Mốc 1952)',
    title: 'Biệt phái Vĩnh viễn & Vỏ bọc Trạm Khí tượng Quốc tế',
    detail:
      'Đưa kỹ sư địa chất, công binh hải quân, chuyên gia khí tượng cùng gia đình ra đảo theo diện biệt phái vĩnh viễn. Năm 1952 đăng ký quốc tế "Trạm Khí tượng Thủy văn Viễn dương Nam Thái Bình Dương" kèm vùng cấm 50 hải lý.',
    status: 'Vỏ bọc Dân sự Hợp pháp',
  },
  {
    era: '1966 – Hiện đại',
    title: 'Kiến thiết Hai Tầng & Kích hoạt Giao thức Bóng Tối',
    detail:
      'Tách biệt Black Shores Archipelago (bề mặt ngụy trang) với Black Shores Underground Region (ống dung nham, lò địa nhiệt, cảng tàu ngầm, phòng thí nghiệm năng lượng cao) dưới lưới bảo vệ 4 lớp của Bộ An ninh Đế Quốc.',
    status: 'Vận hành Đầy đủ',
  },
  {
    era: '[██/██/████ · REDACTED]',
    title: 'Rà soát Toàn diện Hệ thống bởi Amethyst Adaptive Intelligence System',
    detail:
      'Đánh giá định kỳ độ kín của Giao thức Bóng Tối, hiệu suất lò địa nhiệt mạch thủy nhiệt và rà soát 2 sự cố áp sát vành đai Tây Caroline (ngày tháng tác chiến bị che mật tuyệt đối).',
    status: 'Đã che mật Ngày tháng',
  },
];

export const CLASSIFIED_INCIDENTS: ClassifiedIncident[] = [
  {
    id: 'BSH-INC-01',
    redactedDate: '[██/██/████ · ██:██ UTC+8]',
    clearedPeriod: 'Chu kỳ Mùa gió Chướng · Cấp độ Cảnh báo Vàng',
    perimeter: '14,2 hải lý · Góc phần tư Tây Nam (Vành đai áp sát)',
    title: 'Tàu Khảo sát Địa vật lý Ngoại quốc Trôi dạt Vượt Ngưỡng 15 Hải lý',
    response:
      'Trạm EW đảo vệ tinh tiến hành GNSS spoofing lệch 11° kết hợp kích hoạt Cognitive Deterrence Array ở tần số 18,4 Hz và xung ELF yếu; đồng thời phóng UAV gieo mây bạc iodide đóng kín tầm nhìn trong 24 phút.',
    outcome:
      'Thủy thủ đoàn tàu ngoại quốc báo cáo "bão dị thường và rối loạn tiền đình do sóng lừng", tự quay mũi rời khỏi vùng cấm 50 hải lý mà không phát hiện sự hiện diện của quần đảo hay trạm radar.',
  },
  {
    id: 'BSH-INC-02',
    redactedDate: '[██/██/████ · ██:██ UTC+8]',
    clearedPeriod: 'Quỹ đạo Quét Hồng ngoại Đêm · Cấp độ Cảnh báo Cam',
    perimeter: 'Quỹ đạo thấp LEO · Vệt quét 6°30′B–8°15′B',
    title: 'Vệ tinh Trinh sát Quỹ đạo Thấp Bắt gặp Điểm Dị thường Nhiệt Bề mặt',
    response:
      'Kích hoạt đồng bộ Lớp 04 (phao nhiệt biển + tên lửa tầm thấp gieo muối hút ẩm trong 22 phút) kết hợp Lớp 01 (gói dữ liệu chèn mây kỹ thuật số lên kho ảnh thương mại) và điều tiết xả nhiệt lò địa nhiệt U-02 xuống tầng nước sâu.',
    outcome:
      'Dữ liệu vệ tinh ngoại quốc chỉ ghi nhận cột đối lưu hơi nước tự nhiên điển hình của Stormy Seas; toàn bộ dấu nhiệt công nghiệp của Underground Region được trung hòa hoàn toàn.',
  },
];

export const BLACK_SHORES_PILLARS: MapActor[] = [
  {
    id: 'stormy-seas',
    name: 'Vị trí Địa lý Tây Caroline & Dị thường Khí tượng Stormy Seas (180 Hải lý)',
    shortName: 'Stormy Seas',
    bloc: '6°30′B–8°15′B · 142°40′Đ–145°10′Đ',
    alignment: 'Quần đảo núi lửa bazan cổ · Vành đai bão bán vĩnh cửu ~180 hải lý',
    threatLevel: 'Trung tâm',
    riskIndex: 18,
    summary:
      'Nằm biệt lập tại Tây Thái Bình Dương, phía bắc Papua New Guinea và phía đông Philippines thuộc rìa lòng chảo Tây Caroline, Hắc Hải Ngạn nổi bật với vách đá bazan đen tuyền và cát núi lửa sẫm màu. Giao điểm giữa mạch thủy nhiệt đáy biển bất thường và dòng đối lưu xích đạo lệch pha tạo ra Stormy Seas — vùng áp thấp cục bộ bán vĩnh cửu đường kính gần 180 hải lý với sương mù mặn đặc, mây giông tầng thấp và bão cục bộ phi mùa vụ.',
    keySignals: [
      'Chênh lệch nhiệt độ liên tục giữa lớp nước mặt ấm lên bất thường và khối khí lạnh trên cao duy trì tường sương mù mặn gần như quanh năm.',
      'Lớp áo choàng khí tượng tự nhiên tách biệt quần đảo khỏi mọi tuyến hàng hải thương mại quốc tế suốt hàng trăm năm.',
      'Chính mạch thủy nhiệt gây ra Stormy Seas cũng là nguồn năng lượng địa nhiệt vô tận nuôi sống siêu tổ hợp ngầm bên dưới.',
    ],
    imperialLeverage:
      'Lợi thế địa vật lý độc nhất vô nhị: vừa cung cấp màn che tự nhiên đường kính 180 hải lý, vừa cấp điện địa nhiệt khép kín không phát thải dấu nhiệt lộ thiên.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'history-qing',
    name: 'Lịch sử Phát hiện (1698 – 1714) & Lệnh Niêm phong "Tử Hải" Nhà Thanh',
    shortName: 'Sử liệu 1698–1714',
    bloc: 'Khang Hi thứ 37 (1698) → Niêm phong Binh bộ (1714)',
    alignment: 'Thương thuyền Phúc Kiến (Hắc Ngạn Đảo) · Mất tích Thủy sư 1714',
    threatLevel: 'Dao động',
    riskIndex: 12,
    summary:
      'Xuất hiện lần đầu trong sử liệu năm 1698 khi đội thương thuyền Phúc Kiến đi từ Tuyền Châu tới Lữ Tống bị cuồng phong đẩy dạt hàng trăm dặm về đông nam, trôi dạt hơn 2 tuần trong sương mù trước khi 2 thuyền sống sót va rạn đá đen. Nhật ký trình Tuần phủ Phúc Kiến năm 1702 mô tả đảo hoang không dân bản địa, vịnh sâu kín gió và hang đá bazan khổng lồ ăn sâu lòng đất. Năm 1714, đoàn khảo sát thủy sư nhà Thanh mất liên lạc hoàn toàn, khiến Binh bộ xếp vào danh sách "tử hải" và niêm phong bản vẽ suốt 2 thế kỷ.',
    keySignals: [
      'Không tồn tại cộng đồng dân cư bản địa giúp quá trình chiếm hữu bí mật thế kỷ XX không để lại xung đột lịch sử hay nhân chứng địa phương.',
      'Các vịnh nước sâu kín gió và hang động bazan mô tả từ năm 1702 chính là tiền đề tự nhiên để kiến thiết cảng tàu ngầm chìm hiện đại.',
      'Hai thế kỷ bị niêm phong trong kho lưu trữ Binh bộ giúp tọa độ quần đảo hoàn toàn vắng bóng trên hải đồ thuộc địa phương Tây.',
    ],
    imperialLeverage:
      'Chính danh lịch sử sớm từ năm 1698 được lưu giữ độc quyền trong văn khố tiền triều, mở đường cho Trung Hoa Đế Quốc tái chiếm hữu kín đáo năm 1926.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'imperial-settlement',
    name: 'Định cư hóa dưới thời Trung Hoa Đế Quốc (1924 – 1965) & Vỏ bọc 1952',
    shortName: 'Định cư 1924–1965',
    bloc: 'Hậu 1911 · Đặc khu Mật Tây Caroline',
    alignment: 'Hải đội Tuần dương 1926 · Biệt phái Vĩnh viễn 1938 · Trạm Khí tượng 1952',
    threatLevel: 'Trung tâm',
    riskIndex: 22,
    summary:
      'Sau năm 1911 khi Trung Hoa Đế Quốc thay thế nhà Thanh và đẩy mạnh hiện đại hóa hải quân, Cục Đo đạc Hải quân phát hiện ghi chép 1702 và phái hải đội tàu tuần dương bọc thép tái xác nhận vị trí quần đảo năm 1926. Từ 1938–1965, kỹ sư địa chất, công binh hải quân, chuyên gia khí tượng cùng gia đình được đưa ra đảo theo diện "điều động biệt phái vĩnh viễn". Năm 1952, Đế Quốc đăng ký quốc tế vỏ bọc Trạm Khí tượng Thủy văn Viễn dương Nam Thái Bình Dương kèm vùng cấm dân sự bán kính 50 hải lý.',
    keySignals: [
      'Lớp vỏ bọc Trạm Khí tượng 1952 hợp thức hóa hoàn toàn các cột ăng-ten khổng lồ, tàu tiếp vận định kỳ và lệnh cấm tiếp cận 50 hải lý.',
      'Chính sách đưa cả gia đình nhân sự ra đảo theo diện biệt phái vĩnh viễn giúp giảm tối đa nhu cầu luân chuyển người về đại lục — cắt nguồn rò rỉ thông tin.',
      'Hơn 4 thập kỷ chuẩn bị (1924–1965) tạo nền tảng địa chất và pháp lý hàng hải hoàn hảo trước khi bước vào giai đoạn kiến thiết hai tầng.',
    ],
    imperialLeverage:
      'Kết hợp nhuần nhuyễn pháp lý hàng hải công khai (vùng cấm an toàn khí tượng 50 hải lý) với cơ chế biệt phái trọn đời khép kín.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'two-tier-complex',
    name: 'Kiến thiết Hai Tầng Không gian (1966 – Hiện đại): Bề mặt & Khu vực Ngầm',
    shortName: 'Tổ hợp Hai Tầng',
    bloc: 'Black Shores Archipelago ↔ Black Shores Underground Region',
    alignment: 'Trạm Khí tượng Bề mặt · Siêu Tổ hợp Ngầm trong Ống Dung nham Bazan',
    threatLevel: 'Cảnh báo cao',
    riskIndex: 31,
    summary:
      'Từ năm 1966 đến hiện đại, Hắc Hải Ngạn được chia làm hai không gian tách biệt nhưng liên thông chặt chẽ. Black Shores Archipelago (bề mặt) đặt trạm đo khí tượng, đài radar thời tiết, cảng tiếp vận ngụy trang, sân bay dã chiến ngắn và khu dân cư hậu cần theo đúng kịch bản hải dương học. Black Shores Underground Region (ngầm) khoét sâu vào ống dung nham cổ dưới lớp đá bazan dày hàng trăm mét, chứa phòng thí nghiệm vật lý năng lượng cao, cơ sở thử nghiệm vũ khí/công nghệ dị thường, lò phản ứng địa nhiệt và cảng tàu ngầm chìm, kết nối bằng thang máy điều áp và tàu điện từ liên đảo.',
    keySignals: [
      'Mọi hoạt động trên mặt đất của Black Shores Archipelago tuân thủ tuyệt đối kịch bản trạm nghiên cứu hải dương học bình thường khi bị quan sát từ xa.',
      'Lớp vỏ đá bazan dày hàng trăm mét che chắn bức xạ, rung chấn thử nghiệm và dấu hiệu quang – nhiệt của các phân khu U-01 đến U-04.',
      'Tàu điện từ ngầm liên đảo cùng cảng tàu ngầm chìm loại bỏ hoàn toàn các chuyến vận chuyển hàng nhạy cảm trên mặt biển lộ thiên.',
    ],
    imperialLeverage:
      'Cung cấp cho Phòng thí nghiệm Hắc Hải Ngạn (Hồ sơ 04) không gian thử nghiệm năng lượng cao bất khả xâm phạm giữa Tây Thái Bình Dương.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'shadow-protocol',
    name: 'Hệ thống Giữ Bí Mật 4 Lớp (Giao thức Bóng Tối · Bộ An ninh Đế Quốc)',
    shortName: 'Giao thức Bóng Tối',
    bloc: 'Bộ An ninh Đế Quốc · Phòng vệ Đa tầng Phi Sát thương',
    alignment: 'Hồ sơ Giả · EW GNSS Spoofing · Hạ âm 17–19 Hz/ELF · Gieo mây 20–30 phút',
    threatLevel: 'Nghiêm trọng',
    riskIndex: 36,
    summary:
      'Bộ An ninh Đế Quốc vận hành mạng lưới phòng vệ 4 lớp kết hợp tình báo truyền thống và công nghệ tác chiến tinh vi: (1) Xóa nhân thân & thao túng hải đồ/ảnh vệ tinh thương mại; (2) Gây nhiễu điện từ EW kiểm soát (GNSS spoofing, lệch la bàn, nhiễu nền tự nhiên mà không tạo "vùng chết"); (3) Hệ thống Nhiễu Nhận thức dùng hạ âm 17–19 Hz kết hợp xung ELF yếu ở tầm 10–15 hải lý tác động hệ tiền đình – hạch hạnh nhân; (4) Phao nhiệt biển và gieo mây bạc iodide/muối hút ẩm che phủ toàn quần đảo trong 20–30 phút.',
    keySignals: [
      'Nguyên lý cốt lõi là "tự hợp lý hóa": mọi tác động điện từ, tâm sinh lý hay khí tượng đều hòa vào dị thường tự nhiên của Stormy Seas để không gây nghi ngờ.',
      'Sự cộng hưởng hạ âm 17–19 Hz + ELF ở 10–15 hải lý tạo phản xạ tâm lý muốn quay đầu ngay lập tức mà không cần nổ súng hay bắt giữ gây sự cố ngoại giao.',
      'Thời gian phản ứng 20–30 phút của Lớp 04 đủ đón đầu hầu hết quỹ đạo vệ tinh trinh sát quang học ngoại quốc khi vừa vào góc quét Tây Caroline.',
    ],
    imperialLeverage:
      'Biến Hắc Hải Ngạn thành "điểm mù tự nhiên" trên bản đồ toàn cầu mà không cần triển khai hạm đội mặt nước rầm rộ dễ gây chú ý.',
    mapCoords: { x: 0, y: 0 },
  },
];

export const BLACK_SHORES_ASSESSMENTS: AssessmentSection[] = [
  {
    index: '01',
    title: 'Địa lý Biệt lập Tây Caroline & Cơ chế Tự nhiên của "Stormy Seas"',
    subtitle: 'Tọa độ 6°30′B–8°15′B, 142°40′Đ–145°10′Đ · Vành đai Dị thường Đường kính 180 Hải lý',
    leadParagraph:
      'Nằm biệt lập tại vùng Tây Thái Bình Dương, phía bắc Papua New Guinea và phía đông quần đảo Philippines thuộc rìa lòng chảo Tây Caroline, Hắc Hải Ngạn (黑海岸) là một quần đảo núi lửa cổ đã tắt với đặc trưng nhận diện là các vách đá bazan đen tuyền và bãi cát núi lửa sẫm màu.',
    points: [
      {
        heading: 'Cơ chế Vật lý Hình thành Hải Vực Bão Tố (Stormy Seas)',
        detail:
          'Quần đảo tọa lạc ngay trên giao điểm của một mạch thủy nhiệt đáy biển bất thường và các dòng đối lưu xích đạo lệch pha. Sự chênh lệch nhiệt độ liên tục giữa lớp nước mặt ấm lên bất thường và khối khí lạnh tầng cao duy trì một vùng áp thấp cục bộ gần như quanh năm với đường kính gần 180 hải lý.',
        evidence: 'Vùng dị thường 180 hải lý · Tường sương mù mặn dày đặc · Bão cục bộ hình thành phi mùa vụ.',
      },
      {
        heading: 'Tác dụng Cách ly Hàng hải Tự nhiên suốt Nhiều Thế kỷ',
        detail:
          'Mây giông tầng thấp, gió giật khó lường và tầm nhìn gần như bằng không trong màn sương mù mặn khiến các tuyến hàng hải thương mại quốc tế chủ động né tránh hoàn toàn vùng rìa Tây Caroline suốt hàng trăm năm, tạo ra lớp áo choàng che giấu tự nhiên hiếm có trên địa cầu.',
        evidence: 'Tọa độ lõi: 6°30′B–8°15′B, 142°40′Đ–145°10′Đ · Thời điểm kiểm định gần nhất: [██/██/████ · REDACTED].',
      },
    ],
  },
  {
    index: '02',
    title: 'Sử liệu Phát hiện (1698 – 1714) & Hai Thế kỷ Niêm phong "Tử Hải"',
    subtitle: 'Từ Đội Thương thuyền Phúc Kiến Khang Hi thứ 37 đến Văn khố Binh bộ',
    leadParagraph:
      'Dấu tích sớm nhất về Hắc Hải Ngạn xuất hiện vào cuối thế kỷ XVII và đầu thế kỷ XVIII, khi những biến cố hàng hải tự nhiên vô tình mở hé cánh cửa vào quần đảo đá đen trước khi bị triều đình nhà Thanh đóng kín suốt hai trăm năm.',
    points: [
      {
        heading: 'Biến cố Thương thuyền Phúc Kiến (1698) & Nhật ký 1702',
        detail:
          'Năm 1698 (Khang Hi thứ 37), một đội thương thuyền Phúc Kiến trên tuyến Tuyền Châu – Lữ Tống (Philippines) bị cuồng phong bất thường cuốn dạt hàng trăm dặm về phía đông nam. Sau hơn hai tuần trôi dạt trong màn sương mù đặc quánh, hai thuyền sống sót va rạn đá ngầm ven đảo đá đen và đặt tên là Hắc Ngạn Đảo. Nhật ký trình Tuần phủ Phúc Kiến năm 1702 ghi rõ đảo hoang vu, không có dân bản địa, đất cằn cỗi nhưng có vịnh nước sâu kín gió và hệ thống hang đá bazan khổng lồ ăn sâu xuống lòng đất.',
        evidence: 'Hồ sơ gốc: Nhật ký Phúc Kiến 1702 · Ghi nhận đặc điểm địa hình vịnh kín gió & hang bazan sâu.',
      },
      {
        heading: 'Chuyến Khảo sát Mất tích Năm 1714 & Danh sách "Tử Hải"',
        detail:
          'Năm 1714, một đoàn khảo sát nhỏ của thủy sư nhà Thanh được cử đi tìm lại Hắc Ngạn Đảo nhưng mất liên lạc hoàn toàn trong vùng Stormy Seas. Triều đình nhà Thanh lập tức xếp vùng biển này vào danh sách "tử hải", niêm phong các bản vẽ sơ phác trong kho lưu trữ Binh bộ và lãng quên suốt hai thế kỷ.',
        evidence: 'Trạng thái 1714–1924: Niêm phong tuyệt đối tại kho Binh bộ, không xuất hiện trên hải đồ công khai.',
      },
    ],
  },
  {
    index: '03',
    title: 'Quá trình Định cư hóa Hậu 1911 & Kiến thiết Hai Tầng Không gian',
    subtitle: 'Từ Hải đội Tuần dương 1926, Vỏ bọc 1952 đến Siêu Tổ hợp Ngầm từ 1966',
    leadParagraph:
      'Sau biến cố năm 1911 khi Trung Hoa Đế Quốc thay thế nhà Thanh và đẩy mạnh hiện đại hóa hải quân vươn ra Thái Bình Dương, hồ sơ bị quên lãng năm 1702 đã được Cục Đo đạc Hải quân khai quật và chuyển hóa thành căn cứ nghiên cứu tối mật bậc nhất của Đế Quốc.',
    points: [
      {
        heading: 'Tái phát hiện Bí mật (1924–1936) & Vỏ bọc Dân sự (1938–1965)',
        detail:
          'Năm 1926, hải đội tàu tuần dương bọc thép vượt qua vành đai sương mù tái xác nhận vị trí quần đảo; Hoàng gia và Bộ Tổng tham mưu lập tức quy hoạch thành đặc khu mật thay vì công bố chủ quyền. Từ 1938–1965, kỹ sư địa chất, công binh hải quân, chuyên gia khí tượng cùng gia đình được đưa ra đảo theo diện "điều động biệt phái vĩnh viễn". Năm 1952, Đế Quốc chính thức đăng ký quốc tế vỏ bọc Trạm Khí tượng Thủy văn Viễn dương Nam Thái Bình Dương kèm vùng cấm tàu dân sự bán kính 50 hải lý vì "an toàn khí tượng và rạn san hô ngầm".',
        evidence: 'Mốc 1926 (Tái xác nhận) · Mốc 1938 (Biệt phái vĩnh viễn) · Mốc 1952 (Đăng ký quốc tế & vùng cấm 50 nm).',
      },
      {
        heading: 'Black Shores Archipelago (Bề mặt) ↔ Black Shores Underground Region (Ngầm)',
        detail:
          'Từ 1966 đến hiện đại, bề mặt quần đảo duy trì nghiêm ngặt vỏ bọc trạm hải dương học (trạm đo khí tượng, đài radar thời tiết, cảng tiếp vận ngụy trang, sân bay dã chiến ngắn, khu dân cư hậu cần). Bên dưới lớp vỏ đá bazan dày hàng trăm mét, hệ thống ống dung nham cổ và hang kiến tạo được khoét sâu thành siêu tổ hợp ngầm nhiều tầng gồm các phân khu U-01 đến U-04 (thang máy điều áp giấu dưới hầm chứa trạm khí tượng, tàu điện từ liên đảo, lò phản ứng địa nhiệt khai thác trực tiếp mạch thủy nhiệt, phòng thí nghiệm vật lý năng lượng cao / công nghệ dị thường và cảng tàu ngầm chìm).',
        evidence: 'Liên thông khép kín 2 tầng · Tự chủ điện địa nhiệt U-02 · Ra vào bí mật qua cảng tàu ngầm U-04.',
      },
    ],
  },
  {
    index: '04',
    title: 'Hệ thống Giữ Bí Mật 4 Lớp (Giao thức Bóng Tối) & Kiểm toán Sự cố',
    subtitle: 'Mạng lưới Phòng vệ Kết hợp Tình báo, Tác chiến Điện tử, Hạ âm Nhận thức & Gieo mây',
    leadParagraph:
      'Để Hắc Hải Ngạn mãi là một chấm mờ vô hại trên bản đồ thế giới, Bộ An ninh Đế Quốc vận hành đồng bộ 4 lớp phòng vệ trong Giao thức Bóng Tối — đặt trọng tâm vào ngụy trang tự nhiên và ngăn chặn thụ động thay vì đối đầu vũ trang công khai.',
    points: [
      {
        heading: 'Lớp 01 (Thao túng Hồ sơ) & Lớp 02 (Gây nhiễu Điện từ Kiểm soát)',
        detail:
          'Lớp 01 khóa chặt nhận thức toàn cầu qua hải đồ từ thập niên 1950 (chỉ ghi bãi đá ngầm và trạm tự động nhỏ), chèn mây kỹ thuật số/mặt biển trống vào kho ảnh vệ tinh thương mại, và xóa hồ sơ dân sự đại lục của nhân sự trọn đời. Lớp 02 đặt các trạm EW dọc đảo vệ tinh để thực hiện GNSS spoofing, làm lệch từ trường la bàn và tạo nhiễu nền tự nhiên lên radar — âm thầm nắn quỹ đạo tàu/máy bay đi lạc tránh xa mà không tạo "vùng chết" tín hiệu gây nghi ngờ.',
        evidence: 'Ghi nhận hiệu quả trong sự cố BSH-INC-01 & BSH-INC-02 [██/██/████ · REDACTED].',
      },
      {
        heading: 'Lớp 03 (Cognitive Deterrence 17–19 Hz/ELF) & Lớp 04 (Kích ứng Thời tiết 20–30 phút)',
        detail:
          'Ở cự ly 10–15 hải lý, loa mảng ngầm dưới nước và ven bờ phát sóng hạ âm cực thấp 17–19 Hz kết hợp xung ELF yếu tác động lên hệ tiền đình và hạch hạnh nhân, tạo cảm giác bất an, buồn nôn nhẹ, mất phương hướng và ảo giác ngoại vi thoáng qua trong màn sương bão khiến đối tượng tự quay đầu và hợp lý hóa thành say sóng. Khi có vệ tinh trinh sát hoặc tàu lạ áp sát, phao nhiệt biển cùng UAV/tên lửa gieo bạc iodide và muối hút ẩm khuếch đại hơi nước sẵn có, phủ kín mây giông tầng thấp và sương mù đặc chỉ trong 20–30 phút.',
        evidence: 'Hạ âm 17–19 Hz + ELF (10–15 nm) · Thời gian che phủ mây bạc iodide: 20–30 phút.',
      },
    ],
  },
];

export const BLACK_SHORES_BALANCE_METRICS: BalanceMetric[] = [
  {
    actor: 'Địa lý & Stormy Seas',
    posture: '6°30′B–8°15′B · 142°40′Đ–145°10′Đ',
    militaryIndex: 'Đường kính ~180 hải lý',
    economicLeverage: 'Quần đảo bazan đen · Mạch thủy nhiệt + Đối lưu lệch pha',
    thawProbability: 'Áp thấp bán vĩnh cửu',
    priority: 'Duy trì lá chắn khí tượng & nguồn điện địa nhiệt tự nhiên',
  },
  {
    actor: 'Sử liệu & Định cư hóa',
    posture: '1698 (Phát hiện) → 1926 (Tái chiếm)',
    militaryIndex: 'Vùng cấm 50 hải lý (1952)',
    economicLeverage: 'Biệt phái vĩnh viễn · Vỏ bọc Trạm Khí tượng Quốc tế',
    thawProbability: '0 dấu vết dân bản địa',
    priority: 'Giữ kín hồ sơ nhân thân dân sự đại lục trọn đời',
  },
  {
    actor: 'Tầng 1 · Archipelago (Bề mặt)',
    posture: 'Vỏ bọc Trạm Hải dương học',
    militaryIndex: 'Đảo chính + Đảo vệ tinh',
    economicLeverage: 'Radar thời tiết, cảng ngụy trang, sân bay ngắn, khu hậu cần',
    thawProbability: 'Rủi ro soi chiếu vệ tinh',
    priority: 'Tuân thủ 100% kịch bản trạm khí tượng khi bị quan sát xa',
  },
  {
    actor: 'Tầng 2 · Underground Region',
    posture: 'Ống dung nham dưới bazan >300m',
    militaryIndex: '4 Phân khu (U-01 → U-04)',
    economicLeverage: 'Vật lý năng lượng cao, lò địa nhiệt, Maglev, cảng tàu ngầm',
    thawProbability: 'Nhạy cảm dấu nhiệt đáy biển',
    priority: 'Điều tiết xả nhiệt U-02 hòa lẫn vào mạch thủy nhiệt tự nhiên',
  },
  {
    actor: 'Giao thức Bóng Tối · Lớp 01–02',
    posture: 'Thao túng Hồ sơ & Gây nhiễu EW',
    militaryIndex: 'Phạm vi 50 – 15 hải lý',
    economicLeverage: 'Phủ mây ảnh vệ tinh · GNSS spoofing · Lệch la bàn tinh vi',
    thawProbability: 'Vệ tinh thương mại dày đặc',
    priority: 'Cập nhật liên tục thuật toán ghép mặt biển trống không tì vết',
  },
  {
    actor: 'Giao thức Bóng Tối · Lớp 03–04',
    posture: 'Cognitive 17–19 Hz & Gieo mây',
    militaryIndex: '10–15 nm · Che phủ 20–30 phút',
    economicLeverage: 'Loa mảng ngầm + ELF yếu · Phao nhiệt + Bạc iodide/Muối',
    thawProbability: 'Trôi dạt tàu khảo sát lạ',
    priority: 'Giữ phản ứng hoàn toàn tự nhiên, không tạo vùng chết EW',
  },
];

export const BLACK_SHORES_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'bsh-rec-1',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn · Chu kỳ [REDACTED]',
    code: 'BSH-01',
    title: 'Nâng cấp Thuật toán Chèn Ảnh Vệ tinh Đa phổ (Lớp 01) & Đồng bộ Xả nhiệt U-02',
    target: 'Bộ An ninh Đế Quốc & Phân khu Địa nhiệt U-02',
    objective:
      'Khóa chặt lỗ hổng quét ảnh hồng ngoại quỹ đạo thấp tương tự sự cố BSH-INC-02 bằng cách đồng bộ thời gian thực giữa xả nhiệt địa nhiệt và mô hình đối lưu Stormy Seas.',
    execution: [
      'Cập nhật gói dữ liệu giả lập mây tầng thấp vào các kho ảnh vệ tinh thương mại theo biến thiên áp suất thực tế tại Tây Caroline để tránh lỗi lặp mẫu ảnh.',
      'Điều chỉnh cửa xả nước làm mát của lò phản ứng địa nhiệt U-02 xuống sâu dưới tầng nhiệt tuyến, xóa hoàn toàn điểm dị thường nhiệt trên mặt biển.',
      'Giữ nguyên quy trình che mật toàn bộ dấu thời gian bảo trì và lịch tàu ngầm tiếp vận U-04 trong hồ sơ lưu trữ Minh Đình.',
    ],
    riskTradeoff:
      'Tăng tải tính toán cho hệ thống Amethyst trong mô phỏng thời tiết thực, nhưng triệt tiêu khả năng bị lộ bởi cảm biến hồng ngoại thế hệ mới.',
  },
  {
    id: 'bsh-rec-2',
    horizon: 'medium',
    horizonLabel: 'Trung hạn · Chu kỳ [REDACTED]',
    code: 'BSH-02',
    title: 'Hiệu chỉnh Dải Sóng Hạ âm 17–19 Hz & Mở rộng Vành đai Phao Nhiệt Gieo mây',
    target: 'Đảo vệ tinh EW & Đơn vị Tác chiến Khí tượng',
    objective:
      'Rút ngắn thời gian che phủ mây tầng thấp từ 20–30 phút xuống dưới 15 phút và tối ưu hóa độ êm của trường gây nhiễu EW để không tạo ra bất kỳ ranh giới tín hiệu nhân tạo nào.',
    execution: [
      'Bảo dưỡng định kỳ các loa mảng hạ âm ngầm dưới nước (17–19 Hz) chống ăn mòn nước mặn ấm quanh mạch thủy nhiệt.',
      'Bổ sung phao nhiệt biển tự hành và kho đạn gieo bạc iodide/muối hút ẩm trên các đảo vệ tinh rìa Đông – Nam đón hướng vệ tinh trinh sát.',
      'Diễn tập định kỳ kịch bản phối hợp GNSS spoofing (Lớp 02) + Cognitive Deterrence (Lớp 03) cho tình huống tàu khảo sát áp sát dưới 15 hải lý.',
    ],
    riskTradeoff:
      'Chi phí bảo trì thiết bị ngầm trong môi trường nước mặn nhiệt độ cao tương đối lớn, đòi hỏi tiếp vận hoàn toàn bằng tàu ngầm qua cảng U-04.',
  },
  {
    id: 'bsh-rec-3',
    horizon: 'long',
    horizonLabel: 'Dài hạn · Kiến thiết Hạ tầng Ngầm',
    code: 'BSH-03',
    title: 'Mở rộng Mạng lưới Đường hầm Maglev U-01 & Nâng cấp Cách ly Khoang Bazan U-03',
    target: 'Phòng thí nghiệm Hắc Hải Ngạn (U-03) & Công binh Hoàng gia',
    objective:
      'Tăng khả năng tiếp nhận các đề án vật lý năng lượng cao và công nghệ dị thường quy mô lớn bên trong ống dung nham cổ mà không làm thay đổi diện mạo tĩnh lặng của Black Shores Archipelago bề mặt.',
    execution: [
      'Khoan mở rộng nhánh phụ trong tầng bazan sâu (-260 m đến -310 m), xử lý toàn bộ đất đá thải bằng phương pháp đổ chìm có kiểm soát dọc rãnh sâu Tây Caroline.',
      'Tăng cường lớp giảm chấn cơ học cho khoang U-03 để các thử nghiệm năng lượng cao không tạo vi địa chấn bị trạm địa chấn ngoại quốc tại Philippines hay Papua New Guinea ghi nhận.',
      'Duy trì chặt chẽ chế độ "điều động biệt phái vĩnh viễn" kết hợp cải thiện phúc lợi dân sinh tại khu dân cư hậu cần bề mặt nhằm bảo đảm ổn định tâm lý dài hạn.',
    ],
    riskTradeoff:
      'Tiến độ thi công ngầm chậm do yêu cầu tuyệt đối không phát sinh rung chấn bất thường ra ngoài vành đai 180 hải lý.',
  },
  {
    id: 'bsh-rec-4',
    horizon: 'contingency',
    horizonLabel: 'Dự phòng Khẩn cấp · Giao thức Bóng Tối Đỏ',
    code: 'BSH-99',
    title: 'Giao thức Đóng băng Bề mặt & Niêm phong Tuyệt đối Trục Điều áp U-01',
    target: 'Toàn Đặc khu Hắc Hải Ngạn · Hạm đội Mật Tây Caroline',
    objective:
      'Đảm bảo nếu một phái đoàn hoặc tàu chiến ngoại quốc cố tình xuyên thủng vùng cấm 50 hải lý và tiếp cận đảo chính, họ chỉ quan sát thấy duy nhất một Trạm Khí tượng Thủy văn dân sự bình thường.',
    execution: [
      'Niêm phong kín tuyệt đối toàn bộ trục thang máy điều áp U-01 dưới hầm chứa trạm khí tượng và đưa Underground Region sang chế độ vận hành tự cấp khép kín bằng lò địa nhiệt U-02.',
      'Kích hoạt tối đa Lớp 04 (gieo mây bão cấp cao) kết hợp phát tín hiệu cảnh báo an toàn hàng hải chuẩn quốc tế từ Trạm Khí tượng 1952 nhằm hợp thức hóa yêu cầu rời vùng nguy hiểm.',
      'Tạm dừng mọi thí nghiệm tại U-03 và giữ im lặng vô tuyến tuyệt đối dưới cảng tàu ngầm chìm U-04 cho tới khi vành đai 50 hải lý sạch bóng mục tiêu lạ.',
    ],
    riskTradeoff:
      'Tạm gián đoạn toàn bộ chương trình R&D tại U-03 trong thời gian phong tỏa, nhưng bảo vệ tuyệt đối bí mật tồn tại của tầng ngầm.',
  },
];

export const BLACK_SHORES_POSTURES: StrategicPosture[] = [
  {
    id: 'wedge',
    name: 'Phương án A · Duy trì Vỏ bọc Khí tượng 1952 & Tối ưu Giao thức Bóng Tối 4 Lớp (Khuyến nghị)',
    tagline: 'Ẩn mình hoàn toàn trong dị thường 180 hải lý · Phòng vệ thụ động phi sát thương',
    description:
      'Giữ nguyên hiện trạng "chấm mờ vô hại" của Hắc Hải Ngạn trên mọi hải đồ công khai. Tiếp tục vận hành đồng bộ 4 lớp Giao thức Bóng Tối (Hồ sơ giả, EW kiểm soát, Hạ âm 17–19 Hz/ELF, Gieo mây 20–30 phút) để bảo vệ Underground Region (U-01 → U-04) mà không tạo xung đột quân sự hay nghi vấn địa chính trị tại Tây Thái Bình Dương.',
    projectedOutcome: {
      japanRetention: 'Độ kín bí mật duy trì ≥ 98% trước vệ tinh & tàu khảo sát',
      dprkRetention: 'Tự chủ 100% năng lượng địa nhiệt U-02 & hậu cần ngầm U-04',
      encirclementRisk: 'Rất thấp — ngoại giới tin rằng chỉ có Trạm Khí tượng 1952',
      domesticCost: 'Ổn định — duy trì cơ chế biệt phái vĩnh viễn & bảo mật trọn đời',
    },
    directiveSummary:
      'Phê chuẩn gói nâng cấp đồng bộ Lớp 01 + Lớp 04 (rút ngắn thời gian che phủ mây xuống <15 phút) và giữ tuyệt đối trạng thái [REDACTED] đối với mọi dấu thời gian vận hành Hắc Hải Ngạn.',
  },
  {
    id: 'deterrence',
    name: 'Phương án B · Quân sự hóa Công khai Vành đai 50 Hải lý Tây Caroline',
    tagline: 'Chuyển từ đặc khu ẩn mình sang căn cứ tiền tiêu hải – không quân lộ diện',
    description:
      'Công bố chủ quyền quân sự chính thức đối với Hắc Hải Ngạn, mở rộng sân bay dã chiến bề mặt và triển khai hạm đội mặt nước tuần tra thường trực quanh vành đai Stormy Seas.',
    projectedOutcome: {
      japanRetention: 'Độ bí mật sụp đổ hoàn toàn — thu hút trinh sát toàn cầu',
      dprkRetention: 'Dễ dàng tiếp vận bề mặt nhưng lộ vị trí tổ hợp ngầm U-03',
      encirclementRisk: 'Rất cao — kích hoạt phản ứng dây chuyền từ các cường quốc Thái Bình Dương',
      domesticCost: 'Rất cao — phá vỡ công trình ngụy trang xây dựng từ năm 1926',
    },
    directiveSummary:
      'Không khuyến nghị: Chỉ cân nhắc nếu bí mật của Underground Region đã bị phơi bày không thể cứu vãn.',
  },
  {
    id: 'bargain',
    name: 'Phương án C · Chế độ Ngủ đông Bán phần & Thu hẹp Hoạt động Bề mặt',
    tagline: 'Cắt tối đa tàu tiếp vận bề mặt · Chuyển 100% luồng hậu cần sang tàu ngầm U-04',
    description:
      'Thu gọn quy mô Trạm Khí tượng bề mặt xuống mức tối thiểu tự động hóa để giảm xác suất tương tác với tàu lạ, đồng thời chuyển toàn bộ việc luân chuyển vật tư và dữ liệu của Phòng thí nghiệm U-03 xuống cảng tàu ngầm chìm U-04.',
    projectedOutcome: {
      japanRetention: 'Giảm mạnh dấu vết bề mặt nhưng dễ lộ bất thường nếu trạm 1952 ngừng phát báo',
      dprkRetention: 'Tăng tải mạnh lên đội tàu ngầm tiếp vận đường dài Tây Caroline',
      encirclementRisk: 'Thấp — nhưng làm chậm tiến độ thử nghiệm tại U-03',
      domesticCost: 'Trung bình — cần tăng biên chế hải đội tàu ngầm hậu cần',
    },
    directiveSummary:
      'Chỉ áp dụng tạm thời trong giai đoạn cao điểm trinh sát ngoại quốc, vẫn phải duy trì phát bản tin khí tượng định kỳ để bảo toàn vỏ bọc năm 1952.',
  },
];
