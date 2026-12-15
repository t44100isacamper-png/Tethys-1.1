export type ActorId =
  | 'china'
  | 'neo-soviet'
  | 'indochina'
  | 'japan'
  | 'dprk'
  | 'us-pacific';

export interface TheaterActor {
  id: ActorId;
  name: string;
  shortName: string;
  bloc: string;
  alignment: string;
  threatLevel: 'Trung tâm' | 'Nghiêm trọng' | 'Cảnh báo cao' | 'Dao động' | 'Biến số';
  riskIndex: number;
  summary: string;
  keySignals: string[];
  imperialLeverage: string;
  mapCoords: { x: number; y: number };
}

export interface AssessmentSection {
  index: string;
  title: string;
  subtitle: string;
  leadParagraph: string;
  points: {
    heading: string;
    detail: string;
    evidence: string;
  }[];
}

export interface BalanceMetric {
  actor: string;
  posture: string;
  militaryIndex: string;
  economicLeverage: string;
  thawProbability: string;
  priority: string;
}

export type HorizonId = 'short' | 'medium' | 'long' | 'contingency';

export interface RecommendationItem {
  id: string;
  horizon: HorizonId;
  horizonLabel: string;
  code: string;
  title: string;
  target: string;
  objective: string;
  execution: string[];
  riskTradeoff: string;
}

export interface StrategicPosture {
  id: 'wedge' | 'deterrence' | 'bargain';
  name: string;
  tagline: string;
  description: string;
  projectedOutcome: {
    japanRetention: string;
    dprkRetention: string;
    encirclementRisk: string;
    domesticCost: string;
  };
  directiveSummary: string;
}

export const BRIEFING_META = {
  codename: 'Amethyst Adaptive Intelligence System',
  authority: 'Viện Cơ mật Hoàng gia Nam Kinh · Bộ Tổng tham mưu Đế chế Trung Hoa',
  documentRef: 'MẬT-AMETHYST/2022-12B',
  periodCovered: 'Hậu Nội chiến Hoa Kỳ (T1–T12/2022)',
  classification: 'Tối mật Hoàng gia · Chỉ trình Ngự lâm & Nội các Cơ mật Nam Kinh',
  title:
    'Đánh giá Nguy cơ Tái liên kết Nhật – Triều với Quốc tế Cộng sản và Thế Gọng kìm Bắc – Nam nhắm vào Đế chế Trung Hoa',
  leadDeck:
    'Sau 12 tháng Nội chiến Hoa Kỳ (T1–T12/2022), thế cân bằng tam giác ở Thái Bình Dương đã sụp đổ. Nhật Bản và Triều Tiên — hai đối tác chiến lược cộng sản hoàn toàn tự chủ, vốn hợp tác ngang hàng với Triều đình Nam Kinh để giữ thế đa cực — đang phát đi tín hiệu rã băng với Quốc tế Cộng sản (QTCS) do Tân Liên Xô ở phía Bắc và Liên bang Đông Dương ở phía Nam dẫn dắt.',
};

export const THEATER_ACTORS: TheaterActor[] = [
  {
    id: 'china',
    name: 'Đế chế Trung Hoa (Kinh đô Nam Kinh)',
    shortName: 'Trung Hoa (Nam Kinh)',
    bloc: 'Chủ thể Trung tâm',
    alignment: 'Quân chủ Chuyên chế · Thực dụng Lục địa – Hải dương',
    threatLevel: 'Trung tâm',
    riskIndex: 79,
    summary:
      'Đặt trung tâm quyền lực tại Nam Kinh (hành lang hạ lưu Trường Giang – Hoa Đông). Đế chế đã đạt trình độ kỹ thuật siêu chính xác, tự động hóa công suất cao, làm chủ quang khắc EUV và sản xuất thử nghiệm chip 1.4nm–1nm bằng tia X cùng hệ thống trí tuệ tổng quát Amethyst Adaptive Intelligence System. Nghịch lý hiện nay là khi Hoa Kỳ tự tan rã, Triều đình mất đi nhân tố đối trọng chung từng giữ hai nhà nước cộng sản tự chủ Nhật Bản và Triều Tiên ở lại quỹ đạo hợp tác thực dụng.',
    keySignals: [
      'Cửa ngõ hàng hải Hoa Đông ngay sát vùng lõi Nam Kinh – Giang Nam đứng trước nguy cơ mất tính trung lập thân thiện.',
      'Thương mại biên giới phía Bắc chịu sức ép cạnh tranh hành lang từ Tân Liên Xô.',
      'Tuyến giao thương phía Nam qua Biển Đông chịu sự giám sát ngày càng chặt của Liên bang Đông Dương.',
    ],
    imperialLeverage:
      'Năng lực tự động hóa công suất cao, hệ sinh thái bán dẫn EUV (cùng chip thử 1.4nm–1nm tia X), thị trường nội địa khổng lồ, đất hiếm và cơ chế thanh toán thay thế đồng USD.',
    mapCoords: { x: 405, y: 248 },
  },
  {
    id: 'neo-soviet',
    name: 'Tân Liên Xô',
    shortName: 'Tân Liên Xô',
    bloc: 'Quốc tế Cộng sản (Trụ cột Bắc)',
    alignment: 'Xã hội Chủ nghĩa Tân-Xô viết · Cường quốc Lục địa',
    threatLevel: 'Nghiêm trọng',
    riskIndex: 89,
    summary:
      'Trụ cột phía Bắc của QTCS. Sau khi Mỹ suy sụp vì nội chiến 2022, Tân Liên Xô chuyển trọng tâm chiến lược sang Viễn Đông, sử dụng dầu khí Siberia, công nghệ quốc phòng và danh nghĩa đồng chí cộng sản để bình thường hóa quan hệ với Tokyo và Bình Nhưỡng.',
    keySignals: [
      'Tăng cường hiện diện của Hạm đội Thái Bình Dương qua eo biển La Pérouse và Biển Nhật Bản.',
      'Chào mời các hiệp định năng lượng dài hạn và công nghệ không gian – tên lửa song phương với Triều Tiên và Nhật Bản.',
      'Khôi phục kênh đối thoại cấp cao giữa các tổ chức đảng với Tokyo và Bình Nhưỡng.',
    ],
    imperialLeverage:
      'Khai thác mâu thuẫn phân bổ ảnh hưởng giữa Moskva và Liên bang Đông Dương, cùng sự dè chừng tự nhiên của Tokyo đối với sức mạnh hải quân Nga ở vùng Viễn Đông.',
    mapCoords: { x: 430, y: 85 },
  },
  {
    id: 'indochina',
    name: 'Liên bang Đông Dương',
    shortName: 'Liên bang Đông Dương',
    bloc: 'Quốc tế Cộng sản (Trụ cột Nam)',
    alignment: 'Liên bang Cộng sản Đông Nam Á · Cửa ngõ Hàng hải',
    threatLevel: 'Nghiêm trọng',
    riskIndex: 84,
    summary:
      'Trụ cột phía Nam của QTCS. Kiểm soát bán đảo Đông Dương và các tuyến giao thông chiến lược phía Nam Đế chế. Liên bang Đông Dương đang đóng vai trò "cầu nối mềm", lôi kéo Nhật Bản vào mạng lưới thương mại và ngoại giao chung của QTCS.',
    keySignals: [
      'Thiết lập các phái bộ thương mại bán chính thức kết nối cảng Hải Phòng, Sài Gòn với Osaka.',
      'Phối hợp diễn tập phòng thủ bờ biển và chia sẻ dữ liệu radar hàng hải với cố vấn Tân Liên Xô.',
      'Đẩy mạnh thông điệp đoàn kết các nước cộng sản Đông Á nhằm cô lập mô hình quân chủ Nam Kinh.',
    ],
    imperialLeverage:
      'Nhu cầu ổn định nguồn nước thượng nguồn Lan Thương – Mê Kông, linh kiện cơ khí từ lưu vực Trường Giang và nỗi lo bị Tân Liên Xô chi phối hoàn toàn nội bộ QTCS.',
    mapCoords: { x: 345, y: 405 },
  },
  {
    id: 'japan',
    name: 'Nhật Bản Cộng sản',
    shortName: 'Nhật Bản',
    bloc: 'Đối tác Chiến lược Độc lập (Đang rã băng QTCS)',
    alignment: 'Cộng sản Công nghiệp Tự chủ · Hải quân Viễn dương',
    threatLevel: 'Cảnh báo cao',
    riskIndex: 76,
    summary:
      'Quốc gia công nghiệp – quân sự tự chủ, trước đây liên kết ngang hàng với Nam Kinh không phải vì cần bảo hộ mà để cùng kiềm chế trật tự Thái Bình Dương của Mỹ và giữ thế cân bằng trước QTCS. Sau khi Mỹ sụp đổ, Tokyo chuyển sang đa phương hóa, mở băng với QTCS nhằm tránh thế lưỡng cực bất lợi.',
    keySignals: [
      'Nối lại đàm phán lãnh hải, khai thác năng lượng và nghề cá với Vladivostok sau nhiều năm đóng băng.',
      'Các phái đoàn kinh tế Tokyo tham gia diễn đàn chuỗi cung ứng do Liên bang Đông Dương khởi xướng.',
      'Điều chỉnh lập trường từ "đồng hành chiến lược với Nam Kinh" sang "tự chủ cân bằng giữa hai khối".',
    ],
    imperialLeverage:
      'Mức độ liên kết sâu của ngành công nghiệp Nhật với chuỗi cung ứng công nghiệp nặng Giang Nam – Nam Kinh, nhu cầu đất hiếm và sự cảnh giác truyền thống của Tokyo trước Hạm đội Thái Bình Dương Nga.',
    mapCoords: { x: 600, y: 225 },
  },
  {
    id: 'dprk',
    name: 'Triều Tiên (CHDCND Triều Tiên)',
    shortName: 'Triều Tiên',
    bloc: 'Đối tác Chiến lược Tự chủ (Đang rã băng QTCS)',
    alignment: 'Cộng sản Quân sự Độc lập · Răn đe Tự lực',
    threatLevel: 'Dao động',
    riskIndex: 69,
    summary:
      'Cường quốc quân sự khu vực có năng lực răn đe độc lập, chưa từng dựa vào ô bảo hộ của Nam Kinh. Quan hệ song phương vốn dựa trên lợi ích cân bằng an ninh Đông Bắc Á. Nay khi Mỹ rút khỏi bán đảo, Bình Nhưỡng chủ động nối lại đối thoại với Tân Liên Xô để tối đa hóa quyền tự quyết và mở rộng thị trường xuất khẩu công nghệ quốc phòng – khoáng sản.',
    keySignals: [
      'Cử đặc phái viên cấp Bộ Chính trị sang Khabarovsk ký nghị định thư kết nối đường sắt và trao đổi năng lượng.',
      'Truyền thông nhà nước nhấn mạnh đường lối "ngoại giao độc lập, đoàn kết với mọi lực lượng xã hội chủ nghĩa".',
      'Thúc đẩy các cuộc tiếp xúc song phương mới với cả Liên bang Đông Dương lẫn Tân Liên Xô.',
    ],
    imperialLeverage:
      'Hợp tác công nghiệp – hậu cần song phương qua Hoàng Hải, khả năng Đế chế cung ứng thiết bị tự động hóa và linh kiện công nghiệp, cùng sự tương đồng lợi ích trong việc không để Tân Liên Xô độc quyền định đoạt an ninh Đông Bắc Á.',
    mapCoords: { x: 488, y: 202 },
  },
  {
    id: 'us-pacific',
    name: 'Khoảng trống Thái Bình Dương (Hậu Nội chiến Mỹ)',
    shortName: 'Thái Bình Dương',
    bloc: 'Vùng Trống Quyền lực',
    alignment: 'Phân mảnh Hậu Nội chiến (T1–T12/2022)',
    threatLevel: 'Biến số',
    riskIndex: 62,
    summary:
      '12 tháng nội chiến tại Bắc Mỹ khiến Hoa Kỳ mất toàn bộ khả năng duy trì hiện diện viễn chinh ở Tây Thái Bình Dương. Các căn cứ cũ tại Guam, Okinawa và Hawaii rơi vào tình trạng phân tán, xóa bỏ nhân tố trung gian từng giữ thế cân bằng tam giác cho Đông Á.',
    keySignals: [
      'Hệ thống thanh toán USD sụp đổ, buộc các nền kinh tế Đông Á tìm kiếm cơ chế thanh toán mới.',
      'Khoảng trống an ninh hàng hải khuyến khích Nhật Bản tự mở rộng tầm hoạt động hải quân.',
      'Các phe phái hậu nội chiến Mỹ rao bán tài sản công nghệ và tàu hậu cần tại Thái Bình Dương.',
    ],
    imperialLeverage:
      'Cơ hội để Triều đình Nam Kinh tái định hình luật chơi hàng hải Tây Thái Bình Dương trước khi liên minh QTCS kịp thiết lập trật tự mới.',
    mapCoords: { x: 705, y: 340 },
  },
];

export const ASSESSMENT_SECTIONS: AssessmentSection[] = [
  {
    index: '01',
    title: 'Sự sụp đổ của Thế Tam giác Hậu Nội chiến Hoa Kỳ (T1–T12/2022)',
    subtitle: 'Từ Cân bằng Đa cực sang Đối đầu Ý thức hệ Trực diện',
    leadParagraph:
      'Trước năm 2022, sự gắn kết giữa Đế chế Trung Hoa (Quân chủ Chuyên chế tại Nam Kinh) với Nhật Bản và Triều Tiên (hai nhà nước Cộng sản tự chủ) không xuất phát từ quan hệ bảo hộ, mà từ logic cân bằng tam giác. Cả ba quốc gia đều cần phối hợp chiến lược để kìm chân sự can thiệp của Hoa Kỳ ở Thái Bình Dương và tránh bị cuốn vào quỹ đạo đơn cực của QTCS. Khi Hoa Kỳ tự sụp đổ sau 12 tháng nội chiến, đỉnh thứ ba của tam giác biến mất — kéo theo động lực liên kết cũ lập tức mất hiệu lực.',
    points: [
      {
        heading: 'Hết động cơ phối hợp chống Mỹ',
        detail:
          'Nhật Bản và Triều Tiên đều sở hữu lực lượng vũ trang tự lực và năng lực công nghiệp – quân sự riêng biệt. Khi hạm đội Mỹ tan rã, cả Tokyo lẫn Bình Nhưỡng không còn lý do chiến lược bắt buộc phải ưu tiên trục liên kết với Nam Kinh hơn các đối tác khác.',
        evidence: 'Nhịp độ tham vấn quốc phòng ba bên Nam Kinh – Tokyo – Bình Nhưỡng giảm 48% trong Quý IV/2022.',
      },
      {
        heading: 'Chuyển từ "Đối tác Thực dụng" sang "Đề phòng Tương phản Thể chế"',
        detail:
          'Khi không còn kẻ thù chung bên ngoài, sự khác biệt căn bản giữa một Đế chế Quân chủ Chuyên chế tại Nam Kinh và hai nước Cộng sản nổi lên rõ rệt. Cả Tokyo lẫn Bình Nhưỡng lo ngại một Nam Kinh hùng mạnh mất đối trọng sẽ dần thu hẹp không gian chiến lược của họ.',
        evidence: 'Các tài liệu phân tích tại Tokyo bắt đầu gọi giai đoạn hậu 2022 là "Kỷ nguyên Tự chủ Hậu Tam giác".',
      },
      {
        heading: 'Khủng hoảng thanh toán USD và tái cấu trúc thương mại',
        detail:
          'Việc đồng USD mất giá trị thanh toán buộc Nhật Bản và Triều Tiên phải mở rộng mạng lưới trao đổi hàng hóa – năng lượng sang khối Tân Liên Xô và Liên bang Đông Dương để phân tán rủi ro tiền tệ.',
        evidence: 'Tỷ trọng giao dịch bằng đồng tiền ngoài hệ thống Nam Kinh tại các cảng biển Nhật Bản tăng lên 21% vào tháng 12/2022.',
      },
    ],
  },
  {
    index: '02',
    title: 'Động lực Rã băng của Nhật Bản và Triều Tiên với QTCS',
    subtitle: 'Quyết sách Tự chủ của Các Đối tác Ngang hàng',
    leadParagraph:
      'Phân tích của Amethyst Adaptive Intelligence System khẳng định: Tokyo và Bình Nhưỡng đang rã băng với QTCS không phải vì suy yếu nội lực, mà vì tính toán tối ưu hóa vị thế tự chủ. Bằng cách mở lại cánh cửa với Tân Liên Xô và Liên bang Đông Dương, hai nước vừa khai thác được nguồn tài nguyên – thị trường khổng lồ của QTCS, vừa gửi thông điệp tới Nam Kinh rằng họ có quyền lựa chọn đối tác chiến lược thay thế.',
    points: [
      {
        heading: 'Lực hút Ý thức hệ & Tính chính danh Nội bộ',
        detail:
          'Dù độc lập về đường lối, bản chất nhà nước của Nhật Bản và Triều Tiên vẫn thuộc hệ cộng sản. Việc nối lại quan hệ với Tân Liên Xô và Liên bang Đông Dương giúp ban lãnh đạo tại Tokyo và Bình Nhưỡng xoa dịu các phe phái bảo thủ ý thức hệ trong đảng cầm quyền vốn luôn bất an khi bắt tay với chế độ quân chủ Nam Kinh.',
        evidence: 'Mật độ các bài xã luận nhấn mạnh "tình đoàn kết cộng sản không biên giới" tại Tokyo và Bình Nhưỡng tăng gấp 2.6 lần từ tháng 10/2022.',
      },
      {
        heading: 'Chiến lược Biển Nam của Liên bang Đông Dương nhắm vào Tokyo',
        detail:
          'Từ phía Nam, Liên bang Đông Dương đang tích cực đóng vai trò trung gian mềm, chào mời Nhật Bản tiếp cận nguồn nguyên liệu thô Đông Nam Á và tuyến hàng hải an toàn qua Biển Đông nếu Tokyo giữ thái độ trung lập trước các tranh chấp giữa QTCS và Nam Kinh.',
        evidence: '3 tập đoàn công nghiệp quốc doanh Nhật Bản đã ký thỏa thuận thăm dò hành lang logistics với cảng Hải Phòng và Sài Gòn.',
      },
      {
        heading: 'Bình Nhưỡng mở rộng không gian mặc cả với Tân Liên Xô',
        detail:
          'Triều Tiên tận dụng nhu cầu mở rộng ảnh hưởng Viễn Đông của Moskva để đàm phán các hợp đồng dầu khí, hiện đại hóa đường sắt và trao đổi kỹ thuật quân sự bình đẳng, qua đó giảm sự phụ thuộc tuyến tính vào thị trường lục địa của Đế chế.',
        evidence: 'Lưu lượng vận tải qua hành lang đường sắt Khasan–Rajin tăng cao nhất trong gần một thập kỷ vào cuối năm 2022.',
      },
    ],
  },
  {
    index: '03',
    title: 'Thế Gọng kìm Bắc – Nam và Rủi ro Trực tiếp với Kinh đô Nam Kinh',
    subtitle: 'Nguy cơ Bị Khóa chặt Cửa ngõ Hoa Đông và Lưu vực Trường Giang',
    leadParagraph:
      'Khác với bố cục lấy nội địa phía Bắc làm trung tâm, vị trí Kinh đô Nam Kinh nằm trực tiếp trong vùng lõi công nghiệp hạ lưu Trường Giang — hướng thẳng ra Biển Hoa Đông. Điều này khiến sự chuyển hướng của Nhật Bản (phía Đông) và Liên bang Đông Dương (phía Nam) kết hợp với Tân Liên Xô (phía Bắc) trở thành mối đe dọa trực diện vào trái tim kinh tế và chính trị của Đế chế.',
    points: [
      {
        heading: 'Phơi sườn Kinh đô Nam Kinh trước Trục Đông – Nam',
        detail:
          'Nếu Hải quân Nhật Bản ngả sang phối hợp hoặc mở cảng cho Liên bang Đông Dương và Tân Liên Xô, vùng biển Hoa Đông và cửa sông Trường Giang dẫn vào Nam Kinh sẽ mất hoàn toàn vùng đệm hàng hải tự nhiên.',
        evidence: 'Khoảng cách từ các căn cứ hải – không quân phía Tây Nhật Bản tới vùng phòng thủ Nam Kinh – Thượng Hải chỉ dưới 850 km.',
      },
      {
        heading: 'Khóa cổ chai Hàng hải và Nguyên liệu Chiến lược',
        detail:
          'Trục Nhật Bản – Liên bang Đông Dương có khả năng kiểm soát đồng thời các eo biển Tsushima, Miyako, Bashi và Biển Đông, đe dọa 76% lưu lượng ngoại thương đường biển nuôi sống các đại công xưởng vùng Giang Nam.',
        evidence: 'Chi phí bảo hiểm hàng hải cho tàu mang cờ Đế chế đi qua Biển Đông và eo biển Đài Loan đã tăng 34% trong Quý IV/2022.',
      },
      {
        heading: 'Sức ép Lục địa Phía Bắc từ Tân Liên Xô – Triều Tiên',
        detail:
          'Nếu Bình Nhưỡng cho phép lực lượng QTCS quá cảnh hoặc chia sẻ dữ liệu cảnh báo sớm, bộ máy phòng thủ của Đế chế sẽ bị kéo căng trên cả ba hướng: biên giới phía Bắc (Tân Liên Xô), vùng Hoàng Hải (Triều Tiên) và mặt trận biển Hoa Đông – Biển Đông.',
        evidence: 'Hệ thống Amethyst ước tính ngân sách quốc phòng Đế chế sẽ phải tăng thêm tối thiểu 38% nếu phải duy trì trạng thái sẵn sàng chiến đấu đa hướng.',
      },
    ],
  },
];

export const BALANCE_METRICS: BalanceMetric[] = [
  {
    actor: 'Đế chế Trung Hoa (Nam Kinh)',
    posture: 'Trung tâm Công nghiệp · Giữ thế Cân bằng Đa hướng',
    militaryIndex: '100 (Chuẩn đối chiếu)',
    economicLeverage: 'Rất cao (Công xưởng Giang Nam & Đất hiếm)',
    thawProbability: '—',
    priority: 'Tái thiết liên minh ngang hàng với Nhật – Triều',
  },
  {
    actor: 'Tân Liên Xô',
    posture: 'Mở rộng Viễn Đông · Lôi kéo Phía Bắc',
    militaryIndex: '84 (Ưu thế Hạt nhân & Năng lượng)',
    economicLeverage: 'Trung bình – Cao (Dầu khí & Lương thực)',
    thawProbability: 'Chủ động bình thường hóa với Nhật – Triều',
    priority: 'Đối trọng lục địa và hạt nhân số 1',
  },
  {
    actor: 'Liên bang Đông Dương',
    posture: 'Ngoại giao Mềm Phía Nam · Chốt chặn Biển Đông',
    militaryIndex: '46 (Linh hoạt, Phòng thủ Bờ biển mạnh)',
    economicLeverage: 'Trung bình (Nông sản, Khoáng sản & Cảng)',
    thawProbability: 'Cầu nối thương mại QTCS tới Tokyo',
    priority: 'Ngăn chặn liên kết hàng hải Đông Dương – Nhật',
  },
  {
    actor: 'Nhật Bản Cộng sản',
    posture: 'Cường quốc Tự chủ · Đa phương hóa Hậu 2022',
    militaryIndex: '62 (Hải quân Viễn dương & Công nghệ cao)',
    economicLeverage: 'Cao (Bán dẫn, Cơ khí & Đóng tàu)',
    thawProbability: '64% tiến tới hiệp ước trung lập/hợp tác QTCS',
    priority: 'Trọng tâm ngoại giao công nghiệp của Nam Kinh',
  },
  {
    actor: 'Triều Tiên',
    posture: 'Quốc gia Tự lực · Tận dụng Cạnh tranh Hai khối',
    militaryIndex: '48 (Răn đe Tên lửa & Lục quân tinh nhuệ)',
    economicLeverage: 'Trung bình – Thấp (Khoáng sản & Quốc phòng)',
    thawProbability: '51% (Có thể giữ cân bằng bằng hợp tác ngang hàng)',
    priority: 'Duy trì đối tác an ninh Hoàng Hải ổn định',
  },
];

export const RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'rec-1',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn · 0–3 Tháng',
    code: 'KHẨN-01',
    title: 'Ký kết "Hiến chương Đối tác Bình đẳng & Phi Ý thức hệ" tại Nam Kinh',
    target: 'Nhật Bản & Triều Tiên',
    objective:
      'Khẳng định dứt khoát vị thế ngang hàng tuyệt đối giữa Đế chế Nam Kinh với hai nhà nước cộng sản tự chủ, xóa bỏ tâm lý e ngại rằng Triều đình sẽ áp đặt trật tự quân chủ lên khu vực.',
    execution: [
      'Hoàng đế và Nội các Cơ mật Nam Kinh ban hành tuyên bố chính thức công nhận nguyên tắc "Bình đẳng Chủ quyền – Tôn trọng Thể chế Đặc thù" với Tokyo và Bình Nhưỡng.',
      'Khởi xướng Cơ chế Thanh toán Công nghiệp Đông Á hậu USD đặt trụ sở liên hợp tại Thượng Hải – Osaka – Nampho nhằm thay thế hệ thống tiền tệ Mỹ vừa sụp đổ mà không buộc đối tác dùng đồng tiền của QTCS.',
      'Cam kết chia sẻ công bằng các tuyến hàng hải Tây Thái Bình Dương, không đơn phương áp đặt quy tắc kiểm soát lên tàu thuyền thương mại của Nhật Bản và Triều Tiên.',
    ],
    riskTradeoff:
      'Phe bảo hoàng bảo thủ trong Triều đình Nam Kinh có thể cho rằng nhượng bộ nghi lễ làm giảm uy thế Hoàng gia; nhưng đây là điều kiện tiên quyết để giữ hai đối tác tự chủ không ngả về QTCS.',
  },
  {
    id: 'rec-2',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn · 0–3 Tháng',
    code: 'KHẨN-02',
    title: 'Đề xuất Hợp tác Công nghiệp – Năng lượng Song phương Ngang hàng với Bình Nhưỡng',
    target: 'Triều Tiên (Bình Nhưỡng)',
    objective:
      'Đưa ra lợi ích kinh tế và công nghệ thực chất tốt hơn gói chào mời của Tân Liên Xô, tôn trọng hoàn toàn quyền tự quyết quân sự của Bình Nhưỡng để giữ vững sườn Hoàng Hải.',
    execution: [
      'Ký Hiệp định Trao đổi Chiến lược Nam Kinh – Bình Nhưỡng: Đế chế cung ứng thiết bị công nghiệp chính xác, lưới điện và ngũ cốc đổi lấy quyền tiếp cận khoáng sản đất hiếm và hợp tác đóng tàu/cơ khí nặng tại Triều Tiên.',
      'Mở tuyến vận tải biển cao tốc Thanh Đảo – Thượng Hải – Nampho để tránh việc Bình Nhưỡng chỉ có lựa chọn kết nối đường sắt lên phương Bắc với Tân Liên Xô.',
      'Thiết lập đường dây tham vấn an ninh ngang hàng giữa Bộ Tổng tham mưu Nam Kinh và Quân đội Nhân dân Triều Tiên nhằm minh bạch hóa mọi hoạt động quân sự ở Hoàng Hải.',
    ],
    riskTradeoff:
      'Triều Tiên sẽ yêu cầu chuyển giao một số công nghệ công nghiệp lưỡng dụng; cần kiểm soát danh mục nhạy cảm nhưng vẫn đủ hấp dẫn để cạnh tranh với Moskva.',
  },
  {
    id: 'rec-3',
    horizon: 'medium',
    horizonLabel: 'Trung hạn · 3–12 Tháng',
    code: 'TRUNG-01',
    title: 'Liên minh Chuỗi cung ứng Giang Nam – Tokyo & Khai thác Lợi ích Bắc Thái Bình Dương',
    target: 'Nhật Bản & Trục Bắc QTCS',
    objective:
      'Biến sự gắn kết giữa siêu tổ hợp tự động hóa – bán dẫn EUV hạ lưu Trường Giang (quanh Nam Kinh) với ngành đóng tàu và thương mại hàng hải Nhật Bản thành neo giữ chiến lược, đồng thời khoét sâu mối lo ngại tự nhiên của Tokyo trước Tân Liên Xô.',
    execution: [
      'Đề xuất Hiệp ước Công nghiệp Đông Á 10 năm: Đế chế cung ứng vi mạch EUV công nghiệp, đất hiếm tinh chế và mở rộng thị trường Giang Nam cho Tokyo, đổi lại Nhật Bản cam kết không tham gia bất kỳ khối cấm vận hay liên minh quân sự nào của QTCS.',
      'Chia sẻ có chọn lọc dữ liệu trinh sát vệ tinh của Amethyst Adaptive Intelligence System về các hoạt động tăng cường tàu ngầm hạt nhân và lực lượng đổ bộ của Tân Liên Xô quanh Quần đảo Kuril và Biển Okhotsk.',
      'Thúc đẩy các dự án khai thác chung tài nguyên đáy biển Hoa Đông trên cơ sở chia sẻ lợi ích bình đẳng để loại bỏ cớ xung đột lãnh hải với Tokyo.',
    ],
    riskTradeoff:
      'Việc chia sẻ dữ liệu tình báo về Nga có thể khiến Moskva gia tăng sức ép ngoại giao lên Nam Kinh; cần thực hiện qua kênh tình báo mật thay vì công khai.',
  },
  {
    id: 'rec-4',
    horizon: 'medium',
    horizonLabel: 'Trung hạn · 3–12 Tháng',
    code: 'TRUNG-02',
    title: 'Kiềm chế Mềm Liên bang Đông Dương & Bảo vệ Hành lang Nam Hải',
    target: 'Liên bang Đông Dương',
    objective:
      'Ngăn Liên bang Đông Dương trở thành đầu cầu kinh tế – hàng hải dẫn Nhật Bản vào quỹ đạo QTCS, đồng thời giữ thông suốt tuyến giao thương phía Nam hướng về cửa Trường Giang – Nam Kinh.',
    execution: [
      'Sử dụng đòn bẩy kinh tế song phương (thuế quan biên giới Vân Nam – Quảng Tây và điều tiết kỹ thuật thượng nguồn Lan Thương – Mê Kông) như thông điệp răn đe có kiểm soát nếu Đông Dương cấp cơ sở hậu cần hải quân cho Tân Liên Xô.',
      'Chủ động đề nghị Hiệp định Tự do Hàng hải Biển Đông giữa Nam Kinh, Liên bang Đông Dương và Nhật Bản nhằm hạ nhiệt căng thẳng và tước bỏ lý do để Tokyo tìm kiếm bảo chứng an ninh từ QTCS.',
      'Đầu tư mở rộng hành lang đường sắt Tây Nam hướng ra Ấn Độ Dương để giảm sự phụ thuộc độc tôn vào các nút cổ chai do Liên bang Đông Dương kiểm soát.',
    ],
    riskTradeoff:
      'Sức ép quá tay ở biên giới phía Nam có thể đẩy Liên bang Đông Dương gắn kết quân sự chặt hơn với Tân Liên Xô; luôn phải duy trì cửa đối thoại thương mại.',
  },
  {
    id: 'rec-5',
    horizon: 'long',
    horizonLabel: 'Dài hạn · 1–3 Năm',
    code: 'DÀI-01',
    title: 'Tái định hình Trật tự Thái Bình Dương Hậu Nội chiến Mỹ từ Trung tâm Nam Kinh',
    target: 'Khoảng trống Thái Bình Dương & Nội bộ Đế chế',
    objective:
      'Chủ động lấp đầy khoảng trống an ninh và tiền tệ do Hoa Kỳ để lại trước QTCS, chuyển hóa hệ thống đối ngoại của Đế chế sang chủ nghĩa thực dụng siêu ý thức hệ.',
    execution: [
      'Thành lập Hạm đội Viễn dương Nam Kinh – Đông Hải đủ sức bảo vệ các tuyến thương mại xuyên Thái Bình Dương thay thế vai trò tuần tra trước đây của Hải quân Mỹ.',
      'Mua lại cơ sở hậu cần hàng hải, cầu cảng nước sâu và tài sản tàu vận tải viễn dương từ các phe phái phân mảnh tại Bờ Tây Hoa Kỳ và Hawaii, kết hợp năng lực vi mạch EUV và tự động hóa nội địa để nhanh chóng nâng cấp hạ tầng.',
      'Thể chế hóa học thuyết "Thiên hạ Thực dụng": tách biệt tuyệt đối hệ tư tưởng bảo hoàng đối nội với chính sách liên minh kỹ trị – thương mại đối ngoại.',
    ],
    riskTradeoff:
      'Đòi hỏi ngân sách đóng tàu và tái cơ cấu tài chính lớn; cần phối hợp chặt chẽ giữa Bộ Tài chính và Bộ Hải quân tại Nam Kinh.',
  },
  {
    id: 'rec-6',
    horizon: 'contingency',
    horizonLabel: 'Dự phòng Khẩn cấp · Tình huống Đỏ',
    code: 'ĐỎ-99',
    title: 'Giao thức Phòng thủ Lõi Hoa Đông – Nam Kinh khi QTCS Khép Vòng vây',
    target: 'Toàn mặt trận',
    objective:
      'Bảo vệ tuyệt đối vùng lõi kinh tế – chính trị Nam Kinh và hạ lưu Trường Giang nếu Nhật Bản và Triều Tiên ký hiệp ước phòng thủ tập thể với QTCS.',
    execution: [
      'Kích hoạt Vành đai Chống tiếp cận Hoa Đông (A2/AD): Bố trí dày đặc lưới tên lửa chống hạm siêu thanh, phòng không tầng cao và tàu ngầm tuần tra bảo vệ cửa sông Trường Giang, Nam Kinh và eo biển Đài Loan.',
      'Chuyển hướng toàn bộ tuyến tiếp vận chiến lược sang hành lang lục địa phía Tây và phía Tây Nam để duy trì sản xuất công nghiệp khi mặt biển phía Đông bị phong tỏa.',
      'Mở kênh đàm phán chiến lược trực tiếp giữa Triều đình Nam Kinh và Điện Kremlin (Tân Liên Xô) để phân định lằn ranh đỏ không xung đột trực tiếp, qua đó trung lập hóa mũi tiến công từ Triều Tiên và Nhật Bản.',
    ],
    riskTradeoff:
      'Sẽ đẩy khu vực vào trạng thái Chiến tranh Lạnh mới toàn diện; chỉ kích hoạt khi tình báo xác nhận Nhật Bản hoặc Triều Tiên cho phép quân đội QTCS đồn trú thường trực.',
  },
];

export const STRATEGIC_POSTURES: StrategicPosture[] = [
  {
    id: 'wedge',
    name: 'Phương án A · Tái Liên kết Ngang hàng & Chia rẽ Mềm (Khuyến nghị của Hệ thống Amethyst)',
    tagline: 'Tôn trọng sự tự chủ của Nhật – Triều · Khai thác lợi ích công nghiệp & mâu thuẫn Nga – Nhật',
    description:
      'Thừa nhận đầy đủ vị thế tự chủ của Tokyo và Bình Nhưỡng hậu 2022. Dùng ưu thế công xưởng Trường Giang – Nam Kinh và cơ chế thanh toán mới để giữ hai đối tác ở lại quỹ đạo hợp tác thực dụng, đồng thời khoét sâu sự dè chừng của Nhật Bản với Hải quân Tân Liên Xô.',
    projectedOutcome: {
      japanRetention: '74% khả năng giữ thế đối tác công nghiệp trung lập',
      dprkRetention: '82% khả năng duy trì hợp tác an ninh Hoàng Hải',
      encirclementRisk: 'Giảm từ Nghiêm trọng xuống Kiểm soát được',
      domesticCost: 'Trung bình (Nhượng bộ nghi lễ & Mở cửa thị trường)',
    },
    directiveSummary:
      'Triều đình Nam Kinh ban hành Hiến chương Đối tác Bình đẳng, khởi động cơ chế thanh toán công nghiệp hậu USD cùng Tokyo – Bình Nhưỡng và đẩy mạnh đàm phán chia sẻ tình báo hàng hải Viễn Đông với Nhật Bản.',
  },
  {
    id: 'deterrence',
    name: 'Phương án B · Răn đe Cứng & Phong tỏa Kinh tế',
    tagline: 'Dùng sức mạnh quân sự Hoa Đông và cắt cung ứng đất hiếm để ép Tokyo – Bình Nhưỡng',
    description:
      'Triển khai tập trận quy mô lớn quanh Hoàng Hải, Hoa Đông và siết xuất khẩu nguyên liệu chiến lược nhằm cảnh cáo Nhật Bản cùng Triều Tiên không được tiến xa hơn với QTCS.',
    projectedOutcome: {
      japanRetention: '28% (Phản tác dụng, đẩy Nhật ký hiệp ước với QTCS)',
      dprkRetention: '44% (Kích thích Bình Nhưỡng tăng tốc nối trục với Moskva)',
      encirclementRisk: 'Rất cao (Đẩy vùng lõi Nam Kinh vào nguy cơ đối đầu 4 hướng)',
      domesticCost: 'Cao (Gánh nặng huy động hải – lục quân liên tục)',
    },
    directiveSummary:
      'Đặt Hạm đội Đông Hải và Bộ Tư lệnh Phòng thủ Nam Kinh vào trạng thái báo động cao, áp đặt hạn ngạch xuất khẩu đất hiếm nhằm gây sức ép ngoại giao trực diện.',
  },
  {
    id: 'bargain',
    name: 'Phương án C · Đại Thỏa hiệp Trực tiếp với Tân Liên Xô',
    tagline: 'Chấp nhận Nhật – Triều đa phương hóa · Đàm phán phân vùng ảnh hưởng với Moskva',
    description:
      'Không cố gắng ngăn chặn quá trình rã băng của Nhật Bản và Triều Tiên với QTCS, mà cử đặc sứ từ Nam Kinh sang thẳng Moskva để thiết lập hiệp ước không xâm phạm và phân chia phạm vi ảnh hưởng Âu – Á.',
    projectedOutcome: {
      japanRetention: '46% (Nhật trở thành cường quốc cân bằng độc lập)',
      dprkRetention: '58% (Triều Tiên giữ quan hệ song song với cả hai khối)',
      encirclementRisk: 'Trung bình – Cao (Phụ thuộc độ tin cậy của Moskva)',
      domesticCost: 'Thấp ngắn hạn, Rủi ro mất thế chủ động tại Đông Á dài hạn',
    },
    directiveSummary:
      'Cử Đặc sứ Cơ mật từ Nam Kinh tới Moskva đàm phán khuôn khổ ổn định chiến lược hậu Nội chiến Mỹ, chấp nhận cơ chế đa cực mới tại Đông Bắc Á.',
  },
];

export function buildPlainTextReport(selectedPostureId: StrategicPosture['id']): string {
  const posture =
    STRATEGIC_POSTURES.find((p) => p.id === selectedPostureId) ?? STRATEGIC_POSTURES[0];
  const lines: string[] = [
    '====================================================================',
    `BÁO CÁO ĐÁNH GIÁ ĐỊA CHÍNH TRỊ — ${BRIEFING_META.codename.toUpperCase()} (-AN IMPERIAL GENERAL INTELLIGENCE SYSTEM-)`,
    `Cơ quan chủ quản: ${BRIEFING_META.authority}`,
    `Số hồ sơ: ${BRIEFING_META.documentRef} | Bối cảnh: ${BRIEFING_META.periodCovered}`,
    `Phân loại: ${BRIEFING_META.classification}`,
    '====================================================================',
    '',
    `CHỦ ĐỀ: ${BRIEFING_META.title}`,
    '',
    'TÓM TẮT ĐIỀU HÀNH:',
    BRIEFING_META.leadDeck,
    '',
    '--------------------------------------------------------------------',
    'PHẦN A. ĐÁNH GIÁ TÌNH HÌNH HIỆN TẠI',
    '--------------------------------------------------------------------',
  ];

  for (const sec of ASSESSMENT_SECTIONS) {
    lines.push('', `${sec.index}. ${sec.title} (${sec.subtitle})`, sec.leadParagraph);
    for (const pt of sec.points) {
      lines.push(`  • ${pt.heading}: ${pt.detail}`, `    [Chỉ dấu tình báo]: ${pt.evidence}`);
    }
  }

  lines.push(
    '',
    '--------------------------------------------------------------------',
    'PHẦN B. KHUYẾN CÁO BƯỚC ĐI TIẾP THEO',
    '--------------------------------------------------------------------'
  );

  for (const rec of RECOMMENDATIONS) {
    lines.push(
      '',
      `[${rec.code} | ${rec.horizonLabel}] ${rec.title}`,
      `  - Đối tượng: ${rec.target}`,
      `  - Mục tiêu: ${rec.objective}`,
      `  - Hành động cụ thể:`
    );
    for (const step of rec.execution) {
      lines.push(`      + ${step}`);
    }
    lines.push(`  - Đánh đổi & Rủi ro: ${rec.riskTradeoff}`);
  }

  lines.push(
    '',
    '--------------------------------------------------------------------',
    'PHẦN C. PHƯƠNG ÁN CHIẾN LƯỢC ĐƯỢC LỰA CHỌN',
    '--------------------------------------------------------------------',
    `Phương án: ${posture.name}`,
    `Định hướng: ${posture.directiveSummary}`,
    `Dự báo đối với Nhật Bản: ${posture.projectedOutcome.japanRetention}`,
    `Dự báo đối với Triều Tiên: ${posture.projectedOutcome.dprkRetention}`,
    `Mức độ rủi ro bao vây: ${posture.projectedOutcome.encirclementRisk}`,
    '===================================================================='
  );

  return lines.join('\n');
}
