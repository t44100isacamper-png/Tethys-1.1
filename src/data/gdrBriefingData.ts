import {
  AssessmentSection,
  BalanceMetric,
  RecommendationItem,
  StrategicPosture,
  TheaterActor,
} from './briefingData';

export type GdrActorId =
  | 'china-gdr'
  | 'gdr'
  | 'neo-soviet-eurasia'
  | 'indochina-sea'
  | 'atlantic-vacuum';

export interface GdrTheaterActor extends Omit<TheaterActor, 'id'> {
  id: GdrActorId;
}

export const GDR_BRIEFING_META = {
  codename: 'Amethyst Adaptive Intelligence System',
  authority: 'Viện Cơ mật Hoàng gia Nam Kinh · Bộ Tổng tham mưu Đế chế Trung Hoa',
  documentRef: 'MẬT-AMETHYST/2022-12C',
  periodCovered: 'Hậu Nội chiến Hoa Kỳ (T1–T12/2022)',
  classification: 'Tối mật Hoàng gia · Chuyên đề Quan hệ Chiến lược Toàn diện Nam Kinh – Berlin',
  title:
    'Đánh giá Quan hệ Chiến lược Toàn diện Đế chế Trung Hoa – Cộng hòa Dân chủ Đức (Thống nhất) và Hành động Cần thiết Hậu Nội chiến Mỹ',
  leadDeck:
    'Nước Đức thống nhất dưới ngọn cờ Cộng hòa Dân chủ Đức (CHDC Đức) là cường quốc công nghiệp – khoa học hàng đầu châu Âu và là đối tác chiến lược toàn diện then chốt của Triều đình Nam Kinh ở phía Tây lục địa Á – Âu. Sau khi Hoa Kỳ sụp đổ vì nội chiến 2022, Berlin đứng trước ngã ba đường: tiếp tục là trụ cột độc lập phối hợp cùng Nam Kinh kìm giữ sườn Tây của Tân Liên Xô, hay bị hút vào quỹ đạo năng lượng – ý thức hệ của Quốc tế Cộng sản.',
};

export const GDR_THEATER_ACTORS: GdrTheaterActor[] = [
  {
    id: 'gdr',
    name: 'Cộng hòa Dân chủ Đức (Đức Thống nhất tại Berlin)',
    shortName: 'CHDC Đức (Berlin)',
    bloc: 'Đối tác Chiến lược Toàn diện',
    alignment: 'Xã hội Chủ nghĩa Công nghiệp Tự chủ · Cường quốc Trung Âu',
    threatLevel: 'Dao động',
    riskIndex: 52,
    summary:
      'Thống nhất toàn bộ lãnh thổ Đức theo mô hình Đông Đức, kết hợp tiềm lực công nghiệp nặng vùng Ruhr – Sachsen với bộ máy quy hoạch khoa học – kỹ thuật của Berlin. CHDC Đức hoàn toàn tự chủ về an ninh và ngoại giao, duy trì quan hệ chiến lược toàn diện với Nam Kinh để tránh phụ thuộc đơn cực vào Tân Liên Xô.',
    keySignals: [
      'Các tổ hợp công nghiệp tại Dresden, Leipzig và vùng Ruhr đẩy mạnh xuất khẩu hóa chất đặc chủng, thiết bị quang học và tuabin hạng nặng sang thị trường Giang Nam – Nam Kinh.',
      'Chính phủ Berlin thận trọng trước đề xuất "Tái hội nhập Khối Vô sản Âu – Á" do Moskva phát động sau Nội chiến Mỹ.',
      'Thiệt hại thanh khoản từ đồng USD thúc đẩy Bộ Tài chính Đức tìm kiếm cơ chế thanh toán trực tiếp với Nam Kinh.',
    ],
    imperialLeverage:
      'Thị trường tiêu thụ khổng lồ của vùng hạ lưu Trường Giang, hệ sinh thái bán dẫn EUV (và chip thử nghiệm 1.4nm–1nm bằng tia X), nguồn đất hiếm tinh chế và vai trò đối trọng chiến lược giúp Berlin giữ thế tự chủ trước Moskva.',
    mapCoords: { x: 175, y: 185 },
  },
  {
    id: 'china-gdr',
    name: 'Đế chế Trung Hoa (Kinh đô Nam Kinh)',
    shortName: 'Trung Hoa (Nam Kinh)',
    bloc: 'Chủ thể Trung tâm',
    alignment: 'Quân chủ Chuyên chế · Siêu cường Tự động hóa & Quang khắc EUV/Tia X',
    threatLevel: 'Trung tâm',
    riskIndex: 74,
    summary:
      'Đế chế đã đạt trình độ kỹ thuật siêu chính xác, tự động hóa công suất cao, làm chủ quang khắc EUV và sản xuất thử nghiệm chip 1.4nm–1nm bằng tia X. Với Nam Kinh, giá trị cốt lõi của CHDC Đức không nằm ở việc "bù đắp thiếu hụt kỹ thuật" mà ở vai trò "mũi neo sườn Tây" vô giá buộc Tân Liên Xô phải chia lực lượng châu Âu, cùng tính bổ trợ về hóa chất đặc chủng và thị trường Trung Âu.',
    keySignals: [
      'Độ trễ vận tải biển qua eo biển Malacca và Biển Đông tăng cao do sức ép của Liên bang Đông Dương.',
      'Duy trì trao đổi ngang hàng giữa hệ sinh thái bán dẫn – tự động hóa Nam Kinh với ngành hóa chất – quang học châu Âu của Đức.',
      'Áp lực phải chứng minh mô hình quân chủ Nam Kinh là đối tác tin cậy đối với một siêu cường cộng sản châu Âu.',
    ],
    imperialLeverage:
      'Năng lực sản xuất siêu chính xác công suất cao, làm chủ công nghệ bán dẫn EUV/tia X vượt trội, nguồn tài chính quy mô lớn và sức hút thị trường thay thế Bắc Mỹ cho Berlin.',
    mapCoords: { x: 645, y: 265 },
  },
  {
    id: 'neo-soviet-eurasia',
    name: 'Tân Liên Xô (Trục Giữa Lục địa Á – Âu)',
    shortName: 'Tân Liên Xô',
    bloc: 'Quốc tế Cộng sản (Trụ cột Bắc)',
    alignment: 'Xã hội Chủ nghĩa Tân-Xô viết · Hạt nhân Lục địa',
    threatLevel: 'Nghiêm trọng',
    riskIndex: 88,
    summary:
      'Án ngữ toàn bộ tuyến đường sắt lục địa giữa Berlin và Nam Kinh. Sau khi Mỹ rút khỏi châu Âu do nội chiến, Tân Liên Xô vừa muốn dùng dầu khí giá rẻ và tình đồng chí ý thức hệ để kéo CHDC Đức vào khối QTCS, vừa lo ngại sâu sắc trước trục hợp tác kỹ nghệ – chiến lược Nam Kinh – Berlin.',
    keySignals: [
      'Mở rộng mạng lưới đường ống dầu khí phía Tây nhắm vào các khu công nghiệp Đức nhằm thay thế nguồn nhập khẩu Đại Tây Dương.',
      'Tăng phí quá cảnh và kiểm tra kỹ thuật đối với các đoàn tàu hàng Á – Âu nối Nam Kinh với Berlin đi qua lãnh thổ Nga.',
      'Điều chuyển từng phần lực lượng cơ giới từ Quân khu Tây sang Viễn Đông nhưng vẫn phải dè chừng thái độ của Berlin.',
    ],
    imperialLeverage:
      'Ký ức lịch sử về sự kiểm soát cứng rắn của Liên Xô cũ khiến giới lãnh đạo CHDC Đức luôn cảnh giác cao độ trước tham vọng bá quyền của Moskva; đây là điểm tựa tâm lý để Nam Kinh khai thác.',
    mapCoords: { x: 420, y: 125 },
  },
  {
    id: 'indochina-sea',
    name: 'Liên bang Đông Dương & Cổ chai Biển Nam',
    shortName: 'Đông Dương (Cổ chai Nam)',
    bloc: 'Quốc tế Cộng sản (Trụ cột Nam)',
    alignment: 'Liên bang Cộng sản Đông Nam Á · Kiểm soát Hàng hải',
    threatLevel: 'Cảnh báo cao',
    riskIndex: 81,
    summary:
      'Nằm trên tuyến đường biển nối các cảng công nghiệp Đức (Hamburg, Rostock qua kênh Suez – Ấn Độ Dương) tới cửa Trường Giang – Nam Kinh. Nếu Liên bang Đông Dương gây khó dễ hoặc liên kết với Hải quân Nhật phong tỏa tuyến biển, giao thương Nam Kinh – Berlin sẽ bị cắt lìa khỏi đại dương.',
    keySignals: [
      'Gia tăng kiểm tra an ninh hàng hải tại Biển Đông đối với tàu chở máy móc hạng nặng hướng về cảng Thượng Hải – Nam Kinh.',
      'Phối hợp với Tân Liên Xô đề xuất hành lang thương mại riêng của khối QTCS đi qua Đông Nam Á.',
    ],
    imperialLeverage:
      'Xây dựng tuyến đường sắt xuyên Á mới né lãnh thổ Tân Liên Xô (qua Trung Á – Biển Caspi) kết hợp bảo vệ tự do hàng hải Nam Hải.',
    mapCoords: { x: 560, y: 405 },
  },
  {
    id: 'atlantic-vacuum',
    name: 'Khoảng trống Đại Tây Dương (Hậu Nội chiến Mỹ)',
    shortName: 'Đại Tây Dương',
    bloc: 'Vùng Biến động Tây Âu',
    alignment: 'Sụp đổ Trật tự NATO / Washington (2022)',
    threatLevel: 'Biến số',
    riskIndex: 63,
    summary:
      'Sự tan rã của Hoa Kỳ trong năm 2022 chấm dứt hoàn toàn ảnh hưởng của Washington ở Tây Âu và Đại Tây Dương. CHDC Đức trở thành cường quốc chi phối toàn bộ Tây – Trung Âu, không còn mối đe dọa quân sự từ phía Tây — đồng nghĩa Berlin cũng giảm bớt nhu cầu dựa vào Nam Kinh như trước nếu không có lợi ích mới.',
    keySignals: [
      'Các tuyến tiếp vận Bắc Đại Tây Dương tê liệt, đẩy nước Đức thống nhất hướng mạnh hơn về lục địa Á – Âu.',
      'Berlin đang tái thiết kế cấu trúc an ninh châu Âu mới không có Mỹ.',
    ],
    imperialLeverage:
      'Biến công xưởng Nam Kinh – Giang Nam và thị trường châu Á của Đế chế thành động cơ tăng trưởng thay thế hoàn toàn thị trường Bắc Mỹ vừa sụp đổ cho công nghiệp Đức.',
    mapCoords: { x: 75, y: 245 },
  },
];

export const GDR_ASSESSMENT_SECTIONS: AssessmentSection[] = [
  {
    index: '01',
    title: 'Bản chất Quan hệ Chiến lược Toàn diện Nam Kinh – Berlin',
    subtitle: 'Trục Thực dụng Vượt qua Ranh giới Quân chủ – Cộng sản',
    leadParagraph:
      'Việc CHDC Đức (sau khi thống nhất toàn bộ nước Đức theo thể chế Đông Đức) duy trì quan hệ chiến lược toàn diện với Đế chế Trung Hoa (Quân chủ Chuyên chế tại Nam Kinh) là một kiệt tác của chủ nghĩa hiện thực địa chính trị. Hai cường quốc không chia sẻ hệ tư tưởng, nhưng lại bổ sung cho nhau một cách hoàn hảo cả về cấu trúc công nghiệp lẫn thế trận kìm chế Tân Liên Xô từ hai đầu lục địa Á – Âu.',
    points: [
      {
        heading: 'Cộng hưởng Ngang hàng giữa Hai Siêu cường Kỹ thuật',
        detail:
          'Đế chế Trung Hoa tại Nam Kinh đã làm chủ trình độ gia công siêu chính xác, tự động hóa công suất cao, quang khắc EUV và bắt đầu sản xuất thử chip 1.4nm–1nm bằng tia X — đồng thời nắm nguồn đất hiếm và thị trường tiêu thụ khổng lồ. Trong khi đó, nước Đức thống nhất sở hữu thế mạnh hóa chất công nghiệp đặc chủng, tuabin – đường sắt nặng, quang học Jena/Zeiss và ảnh hưởng kinh tế toàn bộ Trung Âu. Sự bắt tay này là hợp tác tối ưu hóa chuỗi giá trị giữa hai cường quốc ngang tầm.',
        evidence: 'Kim ngạch trao đổi công nghệ hai chiều (vi mạch/tự động hóa Nam Kinh ↔ hóa chất/quang học Berlin) tăng 31% trong năm 2022.',
      },
      {
        heading: 'Tương đồng về khát vọng Tự chủ trước Tân Liên Xô',
        detail:
          'Dù mang danh nghĩa nhà nước xã hội chủ nghĩa, giới lãnh đạo CHDC Đức thống nhất chưa bao giờ chấp nhận quay lại làm vệ tinh của Moskva. Để giữ vững vị thế cường quốc dẫn dắt châu Âu, Berlin cần một đối tác đại cường ngoài châu Âu đủ sức cân bằng với Tân Liên Xô — và đó chính là Đế chế Trung Hoa.',
        evidence: 'Tài liệu đối ngoại của Berlin gọi Nam Kinh là "Mỏ neo Cân bằng Á – Âu Không Thể Thay Thế".',
      },
      {
        heading: 'Giá trị biểu tượng sống còn cho Triều đình Nam Kinh',
        detail:
          'Trong bối cảnh Nhật Bản và Triều Tiên đang dao động vì mâu thuẫn ý thức hệ với chế độ quân chủ Nam Kinh, mối quan hệ bền chặt với CHDC Đức — quốc gia cộng sản có trình độ phát triển cao nhất thế giới — là bằng chứng thuyết phục nhất cho thấy Triều đình hoàn toàn có thể hợp tác bình đẳng, tôn trọng lẫn nhau với các nước xã hội chủ nghĩa.',
        evidence: 'Amethyst Adaptive Intelligence System ghi nhận truyền thông Nhật Bản thường xuyên dẫn mô hình hợp tác Berlin – Nam Kinh làm chuẩn mực tham chiếu.',
      },
    ],
  },
  {
    index: '02',
    title: 'Biến động Sau Nội chiến Hoa Kỳ (T1–T12/2022) lên Trục Đức – Trung',
    subtitle: 'Cơ hội Thay thế Thị trường Mỹ và Nguy cơ Sức hút Từ QTCS',
    leadParagraph:
      'Cuộc Nội chiến Hoa Kỳ kéo dài suốt năm 2022 đã làm thay đổi căn bản bài toán chiến lược tại Berlin. Một mặt, sự sụp đổ của thị trường Bắc Mỹ khiến CHDC Đức khát khao thị trường Đế chế Trung Hoa hơn bao giờ hết. Mặt khác, việc biến mất mối đe dọa NATO/Mỹ từ phía Tây làm giảm sức ép an ninh lên Berlin, tạo điều kiện cho Tân Liên Xô tung chiến dịch quyến rũ ý thức hệ và năng lượng nhắm vào CHDC Đức.',
    points: [
      {
        heading: 'Mất thị trường Bắc Mỹ: Cú hích gắn kết với Nam Kinh',
        detail:
          'Trước 2022, các tập đoàn công nghiệp Tây Đức cũ (thuộc CHDC Đức thống nhất) vẫn xuất khẩu khối lượng lớn máy móc và hóa chất sang Bờ Đông Hoa Kỳ. Nay dòng thương mại xuyên Đại Tây Dương đứt gãy hoàn toàn, buộc Berlin phải dựa vào thị trường hạ lưu Trường Giang và mạng lưới thanh toán của Nam Kinh để duy trì sản xuất tại Ruhr và Sachsen.',
        evidence: 'Đơn hàng xuất khẩu từ các bang công nghiệp Đức sang Bắc Mỹ giảm 82% trong nửa cuối năm 2022.',
      },
      {
        heading: 'Cạm bẫy Năng lượng và "Tình đồng chí" của Tân Liên Xô',
        detail:
          'Để kéo CHDC Đức tách khỏi Nam Kinh, Moskva đang chào mời gói cung ứng khí đốt – dầu mỏ Siberia giá cực rẻ kèm đề nghị liên minh thuế quan Âu – Á của QTCS. Nếu Berlin chấp nhận phụ thuộc năng lượng vào Tân Liên Xô, không gian tự chủ của Đức sẽ bị thu hẹp và Moskva có thể ép Berlin hạn chế hợp tác hóa chất – quang học cũng như tham gia phong tỏa kinh tế nhắm vào Nam Kinh.',
        evidence: 'Phái thân-QTCS trong nghị viện Berlin đã trình dự thảo mở rộng gấp đôi công suất đường ống dẫn khí từ Nga vào tháng 11/2022.',
      },
      {
        heading: 'Giá trị quân sự gián tiếp: Giam chân Sườn Tây Tân Liên Xô',
        detail:
          'Chỉ cần CHDC Đức giữ lập trường trung lập vũ trang độc lập và duy trì quan hệ chiến lược toàn diện với Nam Kinh, Bộ Tổng tham mưu Tân Liên Xô bắt buộc phải giữ ít nhất 40% lực lượng tinh nhuệ tại Mặt trận phía Tây, không thể dồn toàn lực uy hiếp vùng Đông Bắc Trung Hoa hay hậu thuẫn quân sự cho Nhật – Triều.',
        evidence: 'Mô phỏng của Hệ thống Amethyst cho thấy nếu Berlin ngả sang đồng minh quân sự với Moskva, áp lực quân sự lên biên giới phía Bắc Trung Hoa sẽ tăng vọt 55% trong vòng 6 tháng.',
      },
    ],
  },
  {
    index: '03',
    title: 'Điểm Nghẽn Chiến lược: Hành lang Vận tải & Rủi ro Chia cắt',
    subtitle: 'Khi Cả Đường Biển lẫn Đường Bộ đều Chịu Sức ép của QTCS',
    leadParagraph:
      'Rủi ro lớn nhất đối với quan hệ Trung Hoa – CHDC Đức không nằm ở ý chí chính trị hai bên, mà ở địa lý vận tải: Tân Liên Xô kiểm soát tuyến đường sắt lục địa phía Bắc, còn Liên bang Đông Dương và Nhật Bản (nếu rã băng) lại kiểm soát các cổ chai hàng hải ở phía Đông và phía Nam. Nếu không sớm mở hành lang thứ ba, trục Nam Kinh – Berlin có thể bị cô lập về mặt vật lý.',
    points: [
      {
        heading: 'Nguy cơ Moskva siết tuyến đường sắt xuyên Siberia',
        detail:
          'Tân Liên Xô đã bắt đầu kéo dài thủ tục hải quan đối với hàng công nghệ cao từ Đức quá cảnh sang Nam Kinh với lý do "kiểm soát an ninh hậu chiến Mỹ".',
        evidence: 'Thời gian vận chuyển container đường sắt Leipzig – Nam Kinh qua Nga tăng từ 16 ngày lên 29 ngày trong Quý IV/2022.',
      },
      {
        heading: 'Rủi ro hàng hải tại Biển Đông và Eo biển Malacca',
        detail:
          'Tàu hàng Đức cập cảng Thượng Hải – Nam Kinh phải đi qua Biển Đông dưới tầm hỏa lực bờ biển của Liên bang Đông Dương. Bất kỳ cuộc khủng hoảng nào ở Đông Á đều khiến phí bảo hiểm tàu Đức tăng vọt.',
        evidence: 'Tỷ trọng hàng Đức chuyển từ đường biển sang đường bộ qua Trung Á tăng 27% trong 3 tháng cuối năm 2022.',
      },
    ],
  },
];

export const GDR_BALANCE_METRICS: BalanceMetric[] = [
  {
    actor: 'CHDC Đức (Berlin)',
    posture: 'Cường quốc Công nghiệp Tự chủ · Giữ Trục Nam Kinh – Berlin',
    militaryIndex: '74 (Lục quân Hiện đại & Công nghiệp Quốc phòng)',
    economicLeverage: 'Rất cao (Máy công cụ, Quang học, Hóa chất)',
    thawProbability: '38% (Nghiêng về hợp tác kinh tế với QTCS nếu mất hành lang)',
    priority: 'Giữ vững vị thế Đối tác Chiến lược Toàn diện số 1 tại Âu châu',
  },
  {
    actor: 'Đế chế Trung Hoa (Nam Kinh)',
    posture: 'Mỏ neo Hậu cần & Thị trường Thay thế Bắc Mỹ cho Đức',
    militaryIndex: '100 (Chuẩn đối chiếu)',
    economicLeverage: 'Rất cao (Đất hiếm, Vốn, Công xưởng Giang Nam)',
    thawProbability: '—',
    priority: 'Phối hợp chuỗi giá trị EUV ↔ Hóa chất Đức & giữ chân sườn Tây của Moskva',
  },
  {
    actor: 'Tân Liên Xô (Moskva)',
    posture: 'Kìm giữ Hành lang Bắc · Dụ dỗ Năng lượng vào Berlin',
    militaryIndex: '84 (Hạt nhân & Lục quân Á – Âu)',
    economicLeverage: 'Cao về Năng lượng (Dầu khí, Khoáng sản)',
    thawProbability: 'Tích cực lôi kéo CHDC Đức vào QTCS',
    priority: 'Ngăn Moskva lôi kéo Berlin tham gia phong tỏa kinh tế nhắm vào Nam Kinh',
  },
  {
    actor: 'Liên bang Đông Dương',
    posture: 'Giám sát Cửa ngõ Hàng hải Biển Đông hướng về Nam Kinh',
    militaryIndex: '46 (Phòng thủ Bờ biển & Tên lửa Diệt hạm)',
    economicLeverage: 'Trung bình (Nút cổ chai vận tải biển)',
    thawProbability: 'Phối hợp QTCS tạo sức ép logistics',
    priority: 'Xây tuyến vận tải thay thế không phụ thuộc Biển Đông',
  },
];

export const GDR_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'gdr-rec-1',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn · 0–3 Tháng',
    code: 'ĐỨC-01',
    title: 'Ký Hiệp định "Thay thế Thị trường Đại Tây Dương & Thanh toán Song phương Nam Kinh – Berlin"',
    target: 'Chính phủ & Tổ hợp Công nghiệp CHDC Đức',
    objective:
      'Lấp ngay khoảng trống xuất khẩu khổng lồ do sự sụp đổ của Hoa Kỳ để lại cho nền công nghiệp Đức, khiến thị trường Đế chế trở thành huyết mạch không thể thay thế đối với Berlin.',
    execution: [
      'Nam Kinh cam kết gói thu mua dài hạn 5 năm đối với hóa chất công nghiệp đặc chủng, tuabin năng lượng và thiết bị quang học của CHDC Đức, đồng thời cung ứng chip tiên tiến tiến trình EUV và hợp đồng tự động hóa nhà máy cho công nghiệp Đức.',
      'Thiết lập hệ thống thanh toán bù trừ trực tiếp giữa Ngân hàng Hoàng gia Nam Kinh và Ngân hàng Nhà nước CHDC Đức (loại bỏ hoàn toàn đồng USD và không đi qua hệ thống thanh toán của QTCS).',
      'Cung cấp hạn ngạch đất hiếm tinh chế ưu tiên tuyệt đối cho các tổ hợp sản xuất tại Dresden và vùng Ruhr.',
    ],
    riskTradeoff:
      'Thâm hụt thương mại ngắn hạn ở một số nhóm hàng châu Âu nghiêng về phía Đức; nhưng đổi lại Đế chế giữ chặt lợi ích kinh tế của Berlin và bảo toàn mặt trận kìm giữ sườn Tây Moskva.',
  },
  {
    id: 'gdr-rec-2',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn · 0–3 Tháng',
    code: 'ĐỨC-02',
    title: 'Thiết lập Kênh Tham vấn Tình báo Chiến lược Hai Sườn (Amethyst – Berlin)',
    target: 'Bộ Quốc phòng & Tình báo Đối ngoại CHDC Đức',
    objective:
      'Phối hợp ngầm giữa Nam Kinh và Berlin nhằm theo dõi và kiềm chế khả năng Tân Liên Xô chuyển quân từ châu Âu sang Viễn Đông.',
    execution: [
      'Chia sẻ định kỳ dữ liệu trinh sát vệ tinh của Amethyst Adaptive Intelligence System về các sư đoàn cơ giới và kho tên lửa Tân Liên Xô dọc dãy Ural và vùng Viễn Đông để chứng minh sự minh bạch chiến lược.',
      'Ký biên bản ghi nhớ tôn trọng tuyệt đối chủ quyền và thể chế xã hội chủ nghĩa của CHDC Đức, bác bỏ mọi tin đồn từ QTCS rằng Nam Kinh có ý đồ can thiệp chính trị tại châu Âu.',
      'Thống nhất cơ chế cảnh báo sớm nếu Tân Liên Xô gia tăng áp lực quân sự hoặc đóng băng đường ống năng lượng với Berlin.',
    ],
    riskTradeoff:
      'Nếu bị rò rỉ, Moskva sẽ coi đây là liên minh bao vây chiến lược; phải vận hành hoàn toàn dưới vỏ bọc các ủy ban hợp tác khoa học – kỹ thuật.',
  },
  {
    id: 'gdr-rec-3',
    horizon: 'medium',
    horizonLabel: 'Trung hạn · 3–12 Tháng',
    code: 'ĐỨC-03',
    title: 'Mở Hành lang Vận tải Âu – Á Thứ ba (Tránh Quá cảnh Nga & Cổ chai Biển Đông)',
    target: 'Hạ tầng Xuyên lục địa & Trung Á',
    objective:
      'Phá thế độc quyền vận tải của Tân Liên Xô trên bộ và giảm phụ thuộc vào eo biển do Liên bang Đông Dương giám sát, bảo đảm dòng giao thương công nghiệp hai chiều (chip EUV/đất hiếm ↔ hóa chất/quang học) giữa Nam Kinh và Berlin không bị đứt gãy.',
    execution: [
      'Đầu tư khẩn cấp tuyến đường sắt khổ tiêu chuẩn xuyên Trung Á – Biển Caspi – Nam Kavkaz nối thẳng tới mạng lưới đường sắt Trung Âu của CHDC Đức, bỏ qua hoàn toàn lãnh thổ Tân Liên Xô.',
      'Phối hợp với các nhà nước trung lập dọc tuyến bằng cách cấp tín dụng hạ tầng từ Nam Kinh và công nghệ đầu máy – tín hiệu đường sắt từ CHDC Đức.',
      'Thiết lập đội tàu hàng hộ tống liên hợp (hoặc tàu mang cờ trung lập được bảo hiểm bởi quỹ dự phòng Hoàng gia) cho tuyến biển nối cảng Hamburg/Rostock với cảng Thượng Hải – Nam Kinh.',
    ],
    riskTradeoff:
      'Chi phí đầu tư hạ tầng xuyên Caspi rất lớn và mất 9–12 tháng mới đạt công suất tối đa; cần dùng song song biện pháp ngoại giao hạ nhiệt với Moskva trong giai đoạn chuyển tiếp.',
  },
  {
    id: 'gdr-rec-4',
    horizon: 'medium',
    horizonLabel: 'Trung hạn · 3–12 Tháng',
    code: 'ĐỨC-04',
    title: 'Thành lập Liên doanh Nghiên cứu Chuẩn Kỹ thuật Chung Giang Nam – Sachsen',
    target: 'Ngành Công nghiệp Cao cấp & Năng lượng Sạch Đức',
    objective:
      'Giúp CHDC Đức tự chủ năng lượng hạt nhân/tổng hợp và công nghệ cao để Berlin không phải quỳ gối trước gói dầu khí giá rẻ của Tân Liên Xô.',
    execution: [
      'Thành lập các viện nghiên cứu chung tại Nam Kinh và Dresden về lò phản ứng hạt nhân thế hệ mới, pin lưu trữ công nghiệp và hợp kim siêu bền.',
      'Mở rộng nguồn cung uranium và nguyên liệu năng lượng từ các đối tác ngoài QTCS cho Đức thông qua mạng lưới thương mại của Đế chế.',
    ],
    riskTradeoff:
      'Cần bảo vệ nghiêm ngặt sở hữu trí tuệ song phương để tránh rò rỉ công nghệ nhạy cảm sang các phe phái đối địch.',
  },
  {
    id: 'gdr-rec-5',
    horizon: 'long',
    horizonLabel: 'Dài hạn · 1–3 Năm',
    code: 'ĐỨC-05',
    title: 'Dùng Mô hình Nam Kinh – Berlin Làm Đòn bẩy Ngoại giao tại Đông Á',
    target: 'Nhật Bản, Triều Tiên & Trật tự Hậu 2022',
    objective:
      'Chuyển hóa thành công của Quan hệ Chiến lược Toàn diện Trung Hoa – CHDC Đức thành bằng chứng sống động nhằm giữ chân Tokyo và Bình Nhưỡng khỏi quỹ đạo QTCS.',
    execution: [
      'Tổ chức Diễn đàn Công nghiệp Ba bên (Nam Kinh – Berlin – Tokyo) về tiêu chuẩn kỹ thuật, hàng hải và chuỗi cung ứng phi-QTCS, đưa Nhật Bản vào cùng hệ sinh thái công nghiệp với CHDC Đức.',
      'Khẳng định học thuyết "Thế giới Đa cực Thực dụng": thể chế quân chủ tại Nam Kinh và thể chế cộng sản tại Berlin/Tokyo/Bình Nhưỡng có thể đồng tồn tại và thịnh vượng ngang hàng.',
    ],
    riskTradeoff:
      'CHDC Đức có thể đòi hỏi vai trò trung gian bình đẳng tại châu Á; Nam Kinh cần khéo léo giữ cân bằng để không làm phức tạp thêm đàm phán song phương với Tokyo.',
  },
  {
    id: 'gdr-rec-6',
    horizon: 'contingency',
    horizonLabel: 'Dự phòng Khẩn cấp · Tình huống Đỏ',
    code: 'ĐỨC-99',
    title: 'Giao thức Dự phòng nếu CHDC Đức Ký Hiệp ước Liên kết Năng lượng – An ninh với QTCS',
    target: 'Mặt trận Phía Bắc & Chuỗi cung ứng Hóa chất Nam Kinh',
    objective:
      'Bảo đảm thế trận phòng thủ biên giới phía Bắc khi mất áp lực sườn Tây tại châu Âu, đồng thời thay thế nhanh các dòng hóa chất đặc chủng nhập từ Đức.',
    execution: [
      'Chuyển trọng tâm phòng thủ biên giới phía Bắc sang trạng thái tự lực hoàn toàn, tăng cường các sư đoàn cơ giới hóa trang bị Exoskeleton và hệ thống tự động hóa công suất cao để bù đắp việc Moskva có thể điều thêm quân từ châu Âu sang Viễn Đông.',
      'Kích hoạt dây chuyền tổng hợp hóa chất đặc chủng và quang học nội địa tại Giang Nam (vốn đã tự chủ năng lực chế tạo siêu chính xác) để thay thế 100% nguồn cung từ Ruhr – Jena.',
      'Tạm ngừng cấp phép vi mạch EUV tiên tiến và hạn ngạch đất hiếm cho các tổ hợp của Berlin nếu CHDC Đức tham gia khối cấm vận của QTCS.',
    ],
    riskTradeoff:
      'Đế chế không gặp bất kỳ nút thắt công nghệ lõi nào nhờ tự chủ EUV/siêu chính xác, nhưng mất đi đòn bẩy địa chính trị kìm giữ sườn Tây Tân Liên Xô sẽ làm tăng áp lực quân sự lên biên giới phía Bắc.',
  },
];

export const GDR_STRATEGIC_POSTURES: StrategicPosture[] = [
  {
    id: 'wedge',
    name: 'Phương án A · Trục Công nghiệp – Kiềm chế Hai Sườn (Khuyến nghị của Hệ thống Amethyst)',
    tagline: 'Thay thế thị trường Mỹ cho Berlin · Mở hành lang Trung Á · Giữ Đức làm đối trọng sườn Tây Moskva',
    description:
      'Dùng toàn lực thị trường hạ lưu Trường Giang (Nam Kinh), hệ sinh thái chip EUV, nguồn đất hiếm và cơ chế thanh toán song phương để lấp đầy khoảng trống xuất khẩu Bắc Mỹ của CHDC Đức, đồng thời xây dựng hành lang vận tải xuyên Caspi né Tân Liên Xô và phối hợp tình báo hai sườn.',
    projectedOutcome: {
      japanRetention: '84% duy trì quan hệ chiến lược toàn diện với Berlin',
      dprkRetention: 'Buộc Moskva giữ tối thiểu 40% quân lực tại châu Âu',
      encirclementRisk: 'Thấp (Phá vỡ thế độc quyền Á – Âu của QTCS)',
      domesticCost: 'Trung bình (Vốn mở hành lang Trung Á & Ưu đãi thương mại)',
    },
    directiveSummary:
      'Triều đình Nam Kinh phê chuẩn Gói Hợp tác Công nghiệp 5 năm (EUV & Đất hiếm ↔ Hóa chất & Quang học) cho Berlin, thiết lập thanh toán song phương hậu USD và khởi công tuyến đường sắt xuyên Caspi tránh quá cảnh Nga.',
  },
  {
    id: 'deterrence',
    name: 'Phương án B · Hợp tác Kinh tế Thuần túy (Phi An ninh hóa)',
    tagline: 'Chỉ giữ quan hệ thương mại với CHDC Đức · Không tham vấn an ninh sườn Tây',
    description:
      'Tập trung mua bán hàng hóa thông thường với Berlin nhưng tránh mọi trao đổi tình báo hoặc bàn thảo về Tân Liên Xô để không chọc giận Moskva.',
    projectedOutcome: {
      japanRetention: '58% (Berlin dễ nhượng bộ Moskva về chính sách an ninh châu Âu)',
      dprkRetention: 'Moskva tự tin rút thêm quân từ châu Âu sang Viễn Đông',
      encirclementRisk: 'Trung bình – Cao (Mất đòn bẩy chiến lược ở phía Tây)',
      domesticCost: 'Thấp ngắn hạn, Rủi ro gia tăng áp lực quân sự ở phía Bắc',
    },
    directiveSummary:
      'Duy trì các hợp đồng thương mại dân sự giữa Giang Nam và Berlin nhưng đình chỉ các kênh tham vấn chiến lược cấp cao.',
  },
  {
    id: 'bargain',
    name: 'Phương án C · Sức ép Độc quyền Đất hiếm & Chip EUV để Ép Cam kết Chính trị',
    tagline: 'Dùng hạn ngạch nguyên liệu và vi mạch buộc CHDC Đức đứng hẳn về phía Nam Kinh',
    description:
      'Cảnh báo cắt nguồn cung đất hiếm tinh chế và vi mạch tiên tiến nếu Berlin đàm phán năng lượng hoặc thương mại sâu hơn với Tân Liên Xô.',
    projectedOutcome: {
      japanRetention: '29% (Đẩy Berlin vào vòng tay năng lượng – khoáng sản của Moskva)',
      dprkRetention: 'Phá vỡ lòng tin chiến lược toàn diện Nam Kinh – Berlin',
      encirclementRisk: 'Rất cao (Hình thành trục liền mạch Berlin – Moskva – Đông Dương)',
      domesticCost: 'Cao (Mất đối tác kìm chân sườn Tây của Tân Liên Xô)',
    },
    directiveSummary:
      'Áp đặt cơ chế cấp phép đất hiếm và chip EUV có điều kiện chính trị đối với các tập đoàn công nghiệp CHDC Đức.',
  },
];
