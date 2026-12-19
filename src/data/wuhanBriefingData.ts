import {
  AssessmentSection,
  BalanceMetric,
  RecommendationItem,
  StrategicPosture,
} from './briefingData';
import { MapActor } from '../components/StrategicMap';
import type { DossierBundle } from '../services/dossierStore';

export const REDACTED_KANSEN_TOKEN = '[████████ · REDACTED · YÊU CẦU QUYỀN CẤP 3+]';
export const REDACTED_KANSEN_BAR = '████████████████████████████████';

export const WUHAN_FACILITY_IMAGE = '/assets/aistudio/IMG_0015_03adeff8.webp';
export const WUHAN_KANSEN_IMAGE = '/assets/aistudio/image_14a9847e.png';

export const WUHAN_BRIEFING_META = {
  codename: 'Amethyst General Intelligence System',
  authority: 'Viện Cơ mật Hoàng gia Nam Kinh · Cục Thanh tra Kỹ thuật Quốc phòng',
  documentRef: 'MẬT-AMETHYST/2023-03A',
  periodCovered: 'Ngày 09 tháng 03 năm 2023',
  classification: 'Tối mật Nội địa · Báo cáo Kiểm định Tổ hợp Vũ Hán – Nam Kinh',
  title:
    'Kiểm định Tiến độ Sản xuất Exoskeleton, Armed Exosuit, Pin Niobium Kế nhiệm LTO và Dự án KAN-SEN tại Viện Nghiên cứu Robot học Quốc gia',
  leadDeck:
    'Báo cáo thanh tra kỹ thuật lập ngày 09/03/2023 tại cơ sở Viện Nghiên cứu Robot học Quốc gia (tọa lạc tại vùng đồi cách Vũ Hán 37 km, kết nối trực tiếp hành lang Trường Giang về Kinh đô Nam Kinh). Trước áp lực răn đe đa hướng hậu Nội chiến Hoa Kỳ 2022, Amethyst General Intelligence System đánh giá mức độ sẵn sàng đưa vào dây chuyền sản xuất của ba mũi nhọn cơ giới hóa bộ binh và nguồn năng lượng thế hệ mới.',
};

export const WUHAN_PROGRAMS: MapActor[] = [
  {
    id: 'exoskeleton',
    name: 'Khung xương Tăng cường Lính (Combat Exoskeleton)',
    shortName: 'Exoskeleton',
    bloc: 'Phân ban Tăng cường Bộ binh · Đã đạt IOC (2021)',
    alignment: 'TRL 9 · Đạt Năng lực Tác chiến Sơ bộ (IOC) từ 2021 · Đang Sản xuất Tối đa (FRP)',
    threatLevel: 'Trung tâm',
    riskIndex: 14,
    summary:
      'Hệ thống khung xương trợ động trực tiếp tăng cường thể chất và sức chiến đấu cho từng người lính bộ binh (chịu tải giáp nặng, tăng tốc độ cơ động, ổn định tư thế bắn và hành quân cường độ cao). Đã đạt Năng lực Tác chiến Sơ bộ (IOC) từ năm 2021 sử dụng nguồn pin LTO; báo cáo ngày 09/03/2023 tập trung vào mở rộng dây chuyền sản xuất tối đa (FRP) và gói chuyển đổi sang pin Niobium để tăng thời lượng tác chiến liên tục.',
    keySignals: [
      'Đã biên chế thực chiến từ mốc IOC năm 2021 tại các trung đoàn xung kích và bộ binh cơ giới với tỷ lệ sẵn sàng kỹ thuật đạt 96,4%.',
      'Nguồn pin LTO hiện hữu cho phép người lính tăng cường vận hành liên tục 12 giờ với bộ tải chiến đấu tiêu chuẩn (giáp cá nhân + vũ khí + đạn).',
      '96% linh kiện cơ – điện tử của bản tiêu chuẩn đã tự chủ hoàn toàn dọc hành lang công nghiệp Vũ Hán – Nam Kinh.',
    ],
    imperialLeverage:
      'Nền tảng đã chín muồi hoàn toàn. Cần đẩy công suất từ sản xuất duy trì sang Mở rộng Quy mô Toàn quân (FRP) ngay Quý II/2023 và chuẩn bị bộ chuyển đổi tương thích pin Niobium.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'armed-exosuit',
    name: 'Bộ giáp Trợ lực Vũ trang (Armed Exosuit Type-23)',
    shortName: 'Armed Exosuit',
    bloc: 'Phân ban Bộ binh Hạng nặng · Tiến tới IOC',
    alignment: 'TRL 6–7 · Tự chủ Cơ khí Siêu chính xác · Chờ Pin Niobium',
    threatLevel: 'Dao động',
    riskIndex: 48,
    summary:
      'Bước tiến hóa bọc giáp kín và tích hợp hỏa lực nặng trực tiếp từ nền tảng Exoskeleton tăng cường lính (IOC 2021). Nhờ năng lực chế tạo siêu chính xác, tự động hóa và công suất cao trong nước, toàn bộ bộ truyền động harmonic tải nặng và giáp composite cấp IV đã tự chủ 100%. Điểm nghẽn duy nhất cản trở sản xuất đại trà là mật độ năng lượng của pin LTO.',
    keySignals: [
      'Khi dùng pin LTO hiện tại, thời gian tác chiến cường độ cao liên tục chỉ đạt 42 phút trước khi phải thay khối pin.',
      'Hệ thống dẫn bắn tích hợp vi xử lý sản xuất trên dây chuyền EUV nội địa hoạt động ổn định với độ trễ khóa mục tiêu dưới 15 mili-giây.',
      'Dây chuyền lắp ráp tự động công suất cao tại khu vực Vũ Hán – Giang Nam sẵn sàng xuất xưởng hàng loạt ngay khi bài toán nguồn pin được giải.',
    ],
    imperialLeverage:
      'Có thể triển khai lô tiền sản xuất 500 bộ dùng pin LTO thay nóng cho đặc nhiệm cận vệ Nam Kinh ngay trong năm 2023, đồng thời mở công suất đại trà ngay khi pin Niobium đạt ≥ 92%.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'niobium-battery',
    name: 'Pin Niobium Thế hệ Mới (Kế nhiệm Pin LTO)',
    shortName: 'Pin Niobium',
    bloc: 'Phân ban Vật liệu Năng lượng · Nút thắt Cốt lõi',
    alignment: 'TRL 6 · Dây chuyền Thử nghiệm Pilot Tự động hóa (Đạt chuẩn 67%)',
    threatLevel: 'Cảnh báo cao',
    riskIndex: 64,
    summary:
      'Thế hệ pin sử dụng cực dương Oxit Niobium – Wolfram (XNO) kế nhiệm trực tiếp dòng pin LTO (Lithium Titanate Oxide). Trong khi LTO đảm bảo an toàn chống cháy nổ tuyệt đối và sạc siêu nhanh 6 phút nhưng mật độ năng lượng chỉ đạt ~90 Wh/kg, pin Niobium giữ nguyên độ bền nhiệt – an toàn đạn đạo của LTO nhưng nâng mật độ năng lượng lên 168 Wh/kg và dòng xả xung cực đại gấp 2,4 lần.',
    keySignals: [
      'Cell mẫu trong phòng thí nghiệm đã đạt 8.500 chu kỳ sạc – xả và nạp 80% dung lượng trong 8 phút 20 giây.',
      'Dây chuyền phủ chân không siêu chính xác nội địa đạt tốc độ cao, nhưng tỷ lệ đồng đều tinh thể điện cực mới đạt 67% (ngưỡng đại trà yêu cầu ≥ 92%).',
      'Nguồn quặng Niobium tinh khiết và quy trình tinh luyện công suất cao đã được bảo đảm hoàn toàn trong nước.',
    ],
    imperialLeverage:
      'Đây là nút thắt duy nhất còn lại để mở khóa đồng thời Armed Exosuit lẫn dự án KAN-SEN. Mọi ngân sách ưu tiên cần tập trung hiệu chỉnh tham số hóa – nhiệt trên dây chuyền pilot trong 6–9 tháng tới.',
    mapCoords: { x: 0, y: 0 },
  },
  {
    id: 'kan-sen',
    name: 'Dự án KAN-SEN (Khung Cơ khí Hạng nặng Mang Hỏa lực Xe tăng)',
    shortName: 'Dự án KAN-SEN',
    bloc: 'Phân ban Đặc nhiệm Hầm ngầm B2 · Tối mật',
    alignment: 'TRL 4–5 · Tích hợp Chip Thử nghiệm 1.4nm–1nm (Quang khắc Tia X)',
    threatLevel: 'Nghiêm trọng',
    riskIndex: 80,
    summary:
      'Mật danh kỹ thuật là Kinetic Armored Neural-Synchronized Exoskeletal Nexus. Nền tảng cơ giới chiến đấu trên khung cơ khí hạng nặng điều khiển bởi con người, mang hỏa lực xe tăng (pháo chính tăng áp, giáp phản ứng nổ ERA và tổ hợp hỏa lực phụ) trong một khung cơ khí hạng nặng đa chi chịu tải cao, tích hợp bộ xử lý đồng bộ thần kinh – hỏa lực thử nghiệm tiến trình 1.4nm–1nm chế tạo bằng công nghệ quang khắc tia X nội địa.',
    keySignals: [
      'Chip điều phối thần kinh – cơ điện 1.4nm–1nm (tia X) đồng bộ trực tiếp giữa người điều khiển và khung cơ khí hạng nặng, giảm độ trễ phản xạ xuống 6,5 mili-giây và khóa đồng thời 16 mục tiêu.',
      'Nguyên mẫu thực địa gia công bằng máy siêu chính xác nội địa đã mang trọn cụm tháp pháo xe tăng, giáp ERA và hệ thống chân cơ khí hạng nặng vượt dốc 38° cùng địa hình hố bom đổ nát.',
      'Trở ngại thuần túy về vật lý: pin LTO hiện tại chỉ nuôi nổi toàn bộ cơ cấu truyền động hạng nặng và hỏa lực xe tăng trong 24 phút, xung lực giật pháo chính gây ứng suất khớp chịu tải và bức xạ tản nhiệt IR cao.',
    ],
    imperialLeverage:
      'Phần điện toán, vi mạch 1.4nm–1nm và kết cấu cơ khí hạng nặng đã vượt yêu cầu; dự án chỉ chờ pin Niobium và giảm chấn khớp chân tải nặng để biên chế phân đội đột kích 12–24 tổ hợp.',
    mapCoords: { x: 0, y: 0 },
  },
];

export const WUHAN_ASSESSMENT_SECTIONS: AssessmentSection[] = [
  {
    index: '01',
    title: 'Đánh giá Mở rộng Sản xuất Exoskeleton (IOC 2021) và Lộ trình Armed Exosuit',
    subtitle: 'Chuyển từ Chuẩn Tăng cường Bộ binh Hiện hữu sang Bộ giáp Vũ trang Thế hệ Mới',
    leadParagraph:
      'Thanh tra thực địa ngày 09/03/2023 tại cơ sở cách Vũ Hán 37 km xác nhận nền tảng Exoskeleton tăng cường lính đã chứng minh độ tin cậy vững chắc suốt hơn hai năm kể từ khi đạt Năng lực Tác chiến Sơ bộ (IOC) vào năm 2021. Nhiệm vụ trọng tâm hiện nay là mở rộng quy mô sản xuất Exoskeleton cho toàn lục quân, đồng thời tháo gỡ các điểm nghẽn để đưa Armed Exosuit bước vào giai đoạn sản xuất hàng loạt.',
    points: [
      {
        heading: 'Exoskeleton Tăng cường Lính (IOC 2021): Sẵn sàng Mở rộng Tối đa (FRP)',
        detail:
          'Từ khi đạt IOC năm 2021, khung xương tăng cường đã giúp người lính bộ binh mang vác tải trọng chiến đấu gấp đôi (65–75 kg gồm giáp, đạn và khí tài), tăng tốc độ hành quân và giảm 52% tiêu hao thể lực khi xung phong. Với nguồn pin LTO hiện tại, dây chuyền đã vận hành ổn định ở quy mô công nghiệp.',
        evidence: 'Hồ sơ thực chiến 2021–2023 tại các sư đoàn xung kích ghi nhận tỷ lệ sẵn sàng đạt 96,4% và lỗi cơ khí dưới 0,5%.',
      },
      {
        heading: 'Armed Exosuit Type-23: Hoàn thiện Cơ khí Siêu chính xác & Quang khắc EUV',
        detail:
          'Dù kế thừa toàn bộ giao diện điều khiển từ Exoskeleton IOC 2021, bộ giáp vũ trang tích hợp giáp composite toàn thân và hỏa lực nặng đòi hỏi công suất tiêu thụ lớn gấp 4 lần. Nhờ trình độ chế tạo siêu chính xác và hệ sinh thái chip EUV nội địa, toàn bộ bộ truyền động harmonic tải nặng và module điều khiển hỏa lực đã tự chủ 100%; điểm nghẽn duy nhất là pin LTO chỉ đáp ứng được 42 phút tác chiến cường độ cao liên tục.',
        evidence: 'Khối pin LTO hiện chiếm tới 34% tổng trọng lượng bộ giáp Type-23 nhưng chỉ cung cấp 1,8 kWh khả dụng.',
      },
      {
        heading: 'Sẵn sàng Dây chuyền Tự động hóa Công suất cao tại Hành lang Vũ Hán – Giang Nam',
        detail:
          'Các tổ hợp cơ khí tự động hóa công suất cao dọc hành lang Vũ Hán – Nam Kinh đã hoàn tất kiểm định khuôn đúc và đồ gá cho Type-23, đủ năng lực xuất xưởng hàng nghìn bộ mỗi năm mà không phụ thuộc máy công cụ bên ngoài. Ngay khi pin Niobium vượt ngưỡng tỷ lệ đạt chuẩn, dây chuyền có thể chuyển sang sản xuất đại trà trong vòng 45 ngày.',
        evidence: 'Kiểm định dây chuyền tự động hóa Vũ Hán ngày 07/03/2023 đạt sai số gia công harmonic dưới 1,2 micromet.',
      },
    ],
  },
  {
    index: '02',
    title: 'Bước chuyển Tiếp nối từ Pin LTO sang Pin Niobium',
    subtitle: 'Bài toán Nâng Mật độ Năng lượng mà Không Đánh mất An toàn Đạn đạo',
    leadParagraph:
      'Trong quân sự, pin Lithium-ion thông thường bị loại bỏ vì chỉ cần một mảnh đạn găm vào là bốc cháy dữ dội ngay trên lưng binh sĩ. Chính vì vậy, Viện đã chọn lộ trình đi từ pin LTO (siêu bền, siêu an toàn) tiến thẳng lên pin Niobium (Nb-oxide) thay vì chạy theo pin mật độ cao dễ cháy nổ.',
    points: [
      {
        heading: 'Tại sao phải vượt qua giới hạn của pin LTO',
        detail:
          'Pin LTO hiện tại đã làm tròn vai trò trong giai đoạn 2020–2022 nhờ khả năng sạc đầy 80% trong 6 phút và hoạt động ổn định dưới trời tuyết -30°C ở biên giới Tân Liên Xô. Nhưng ngưỡng trần 90 Wh/kg khiến mọi khí tài mang vác nặng đều bị "béo phì năng lượng".',
        evidence: 'Mật độ năng lượng thực tế đo tại buồng thử nghiệm ngày 05/03/2023 của LTO thế hệ cuối dừng ở mức 92 Wh/kg.',
      },
      {
        heading: 'Hiệu năng thực chứng của Pin Niobium tại Viện',
        detail:
          'Các cell pin cực dương Oxit Niobium – Wolfram mới đạt 168 Wh/kg (+82% so với LTO), sạc nhanh 80% trong 8 phút 20 giây và hoàn toàn không phát hỏa trong bài thử đâm xuyên đạn 7,62mm. Bước tiến này giúp kéo dài thời gian tác chiến của Armed Exosuit từ 42 phút lên gần 95 phút với cùng thể tích.',
        evidence: 'Kết quả kiểm tra phá hủy đạn đạo tại trường bắn ngầm ngày 02/03/2023: 0/24 cell Niobium xảy ra thoát nhiệt cháy nổ.',
      },
      {
        heading: 'Nút thắt Công nghiệp hóa (Từ 67% lên 92%)',
        detail:
          'Thách thức hiện tại không còn nằm ở phòng thí nghiệm hóa học, mà ở khâu cán phủ màng điện cực oxit niobium đồng đều trên quy mô lớn. Tỷ lệ phế phẩm 33% hiện nay làm giá thành mỗi pack pin cao gấp 3,1 lần dự toán.',
        evidence: 'Viện ước tính cần tối thiểu 6–9 tháng tinh chỉnh tham số hóa – nhiệt trên máy phủ chân không tự động công suất cao nội địa để đạt ngưỡng sản xuất hàng loạt vào Quý IV/2023.',
      },
    ],
  },
  {
    index: '03',
    title: 'Đánh giá Thực chất Dự án KAN-SEN (Khung Cơ khí Hạng nặng Mang Hỏa lực Xe tăng)',
    subtitle: 'Đưa Hỏa lực Xe tăng Lên Khung Cơ khí Điều khiển Trực tiếp bởi Con người',
    leadParagraph:
      'Dự án KAN-SEN (Kinetic Armored Neural-Synchronized Exoskeletal Nexus) là đề án tham vọng nhất đang được phát triển bí mật dưới tầng hầm B2 của tổ hợp cách Vũ Hán 37 km. Đây là nền tảng cơ giới chiến đấu trên khung cơ khí hạng nặng điều khiển bởi con người, mang trọn vẹn hỏa lực xe tăng (pháo chính hạng nặng, súng máy phòng không – đồng trục và giáp phản ứng nổ ERA) trên hệ thống chân cơ khí đa chi để xuyên phá qua địa hình đô thị đổ nát, đèo núi và bãi đổ bộ mà xe tăng bánh xích truyền thống bị kẹt.',
    points: [
      {
        heading: 'Kiến trúc Khung Cơ khí Hạng nặng & Hỏa lực Xe tăng',
        detail:
          'Thay vì thu nhỏ vũ khí theo hình thái bộ binh, KAN-SEN đặt trực tiếp tổ hợp hỏa lực xe tăng lên khung cơ khí hạng nặng có khả năng điều chỉnh cao độ thân, bám địa hình nghiêng và giữ thăng bằng chủ động nhờ đồng bộ thần kinh với người điều khiển tại khoang chỉ huy trung tâm.',
        evidence: 'Bài kiểm tra cơ động ngày 28/02/2023: Nguyên mẫu KAN-SEN vượt hào chống tăng rộng 3,2 m và giữ ổn định góc bắn trên sườn đá nghiêng 34 độ.',
      },
      {
        heading: 'Ba điểm nghẽn vật lý chưa thể khắc phục trước cuối 2023',
        detail:
          'Dù bộ xử lý đồng bộ thần kinh – hỏa lực thử nghiệm 1.4nm–1nm (quang khắc tia X) và kết cấu cơ khí siêu chính xác của KAN-SEN đã hoàn toàn đạt chuẩn, dự án vẫn vấp ba giới hạn thuần túy về vật lý: pin LTO chỉ nuôi nổi toàn hệ thống khung hạng nặng trong 24 phút, xung lực phản hồi khi khai hỏa pháo tăng chính gây nứt vi mô ổ bi khớp chịu tải, và hệ thống tản nhiệt phát ra dải hồng ngoại quá lớn.',
        evidence: 'Chip 1.4nm–1nm tia X giữ độ trễ đồng bộ ở mức 6,5 mili-giây, nhưng cụm khớp chân trụ trước Nguyên mẫu 01 ghi nhận độ rơ 0,4 mm sau loạt bắn kiểm tra toàn tải.',
      },
      {
        heading: 'Hiệu quả Chi phí và Học thuyết Sử dụng',
        detail:
          'Với đơn giá nguyên mẫu hiện tại gấp 4,2 lần trang bị cho cả một đại đội bộ binh mặc Armed Exosuit, KAN-SEN không nhằm thay thế đại trà lực lượng tăng – thiết giáp trên đồng bằng phía Bắc trước Tân Liên Xô. Giá trị thực sự của KAN-SEN nằm ở các mũi đột kích hỏa lực xe tăng trên địa hình chia cắt phức tạp (đô thị hóa dày đặc, đánh chiếm cầu cảng và phòng tuyến rừng núi).',
        evidence: 'Amethyst General Intelligence System tính toán tỷ suất chi phí/hiệu quả chỉ dương khi triển khai KAN-SEN ở quy mô phân đội tinh nhuệ 12–24 tổ hợp.',
      },
    ],
  },
];

export const WUHAN_BALANCE_METRICS: BalanceMetric[] = [
  {
    actor: 'Combat Exoskeleton (Tăng cường lính)',
    posture: 'TRL 9 · Đạt IOC từ năm 2021',
    militaryIndex: '96,4% sẵn sàng thực chiến',
    economicLeverage: 'Tự chủ 100% tự động hóa công suất cao',
    thawProbability: 'Rất thấp (Đã kiểm chứng biên chế)',
    priority: 'Mở rộng Sản xuất Tối đa (FRP) lên 25.000 bộ trong 2023',
  },
  {
    actor: 'Armed Exosuit Type-23',
    posture: 'TRL 6–7 · Tự chủ Cơ khí & Chip EUV',
    militaryIndex: '76% sẵn sàng tác chiến',
    economicLeverage: 'Tự chủ 100% harmonic · Chỉ chờ pin mới',
    thawProbability: 'Trung bình (Nghẽn pin LTO 42 phút)',
    priority: 'Triển khai thử 500 bộ trước; đại trà ngay khi có pin Niobium',
  },
  {
    actor: 'Pin Niobium (Hậu LTO)',
    posture: 'TRL 6 · Dây chuyền Pilot Vũ Hán',
    militaryIndex: '168 Wh/kg (+82% so với LTO)',
    economicLeverage: 'Tỷ lệ đạt chuẩn hiện tại: 67%',
    thawProbability: 'Cao (Cần ổn định hóa – nhiệt lên ≥ 92%)',
    priority: 'Mũi nhọn đầu tư số 1 trong 6–9 tháng tới',
  },
  {
    actor: 'Dự án KAN-SEN (Khung Cơ khí Xe tăng)',
    posture: 'TRL 4–5 · Chip Tia X 1.4nm–1nm',
    militaryIndex: '50% sẵn sàng thực chiến',
    economicLeverage: 'Điện toán & khung hạng nặng đạt chuẩn; nghẽn vật lý',
    thawProbability: 'Cao (Nghẽn pin, giật pháo tăng & tản nhiệt IR)',
    priority: 'Giữ tuyệt mật R&D · Định hướng lực lượng đột kích hạng nặng',
  },
];

export const WUHAN_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'wh-rec-1',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn · 0–3 Tháng (T3–T6/2023)',
    code: 'CN-01',
    title: 'Nâng cấp Quy mô Sản xuất Tối đa (FRP) Exoskeleton & Lô Tiền Sản xuất Armed Exosuit',
    target: 'Bộ Tổng tham mưu Nam Kinh & Các Sư đoàn Bộ binh',
    objective:
      'Nhân rộng nền tảng Exoskeleton tăng cường lính (đã đạt IOC từ 2021) ra toàn bộ các sư đoàn chủ lực, đồng thời đưa lô đầu Armed Exosuit vào kiểm chứng chiến thuật.',
    execution: [
      'Nâng sản lượng Exoskeleton tăng cường lính dùng pin LTO lên 25.000 bộ/năm tại các nhà máy vệ tinh dọc Trường Giang, giải phóng mặt bằng phân khu lõi của Viện Vũ Hán.',
      'Sản xuất lô giới hạn 500 bộ Armed Exosuit Type-23 kèm bộ pin LTO thay nóng (hot-swap) trang bị cho Lữ đoàn Cận vệ Nam Kinh và các đơn vị xung kích đô thị.',
      'Thiết kế ngàm pin chuẩn hóa trên khung Exoskeleton 2021 để sẵn sàng thay thế sang pin Niobium (nâng thời gian tác chiến liên tục lên 22 giờ) mà không phải bỏ khung cũ.',
    ],
    riskTradeoff:
      'Sử dụng pin LTO tạm thời cho 500 bộ Armed Exosuit đòi hỏi mang theo pack pin dự phòng trong đội hình, nhưng tận dụng được ngay kinh nghiệm huấn luyện từ lực lượng Exoskeleton IOC 2021.',
  },
  {
    id: 'wh-rec-2',
    horizon: 'short',
    horizonLabel: 'Ngắn hạn · 0–3 Tháng (T3–T6/2023)',
    code: 'CN-02',
    title: 'Dồn Toàn lực Mở khóa Tỷ lệ Đạt chuẩn Pin Niobium trên Dây chuyền Tự động hóa Nội địa',
    target: 'Phân ban Vật liệu Năng lượng Vũ Hán & Viện Vật liệu Nam Kinh',
    objective:
      'Nâng tỷ lệ sản phẩm đạt chuẩn của dây chuyền pilot pin Niobium từ 67% lên tối thiểu 92% trong năm 2023 để mở khóa đồng thời Armed Exosuit và KAN-SEN.',
    execution: [
      'Tích hợp cảm biến kiểm lỗi quang học siêu chính xác nội địa và thuật toán hiệu chỉnh tham số của Hệ thống Amethyst (chạy trên cụm chip EUV) trực tiếp vào dây chuyền phủ điện cực chân không tại Vũ Hán.',
      'Tái phân bổ 45% ngân sách R&D bổ sung của Viện về tổ hợp tinh luyện Oxit Niobium – Wolfram công suất cao.',
      'Thiết lập chu trình kiểm thử an toàn đạn đạo tự động hóa 24/7 để bảo đảm mọi lô pin Niobium công nghiệp giữ độ an toàn ngang bằng LTO.',
    ],
    riskTradeoff:
      'Đòi hỏi tiêu tốn nguồn Niobium tinh khiết dự trữ chiến lược trong giai đoạn hiệu chỉnh dây chuyền, nhưng hoàn toàn tự chủ về thiết bị và không bị tắc nghẽn bởi vận tải quốc tế.',
  },
  {
    id: 'wh-rec-3',
    horizon: 'medium',
    horizonLabel: 'Trung hạn · 3–12 Tháng (T6/2023–T3/2024)',
    code: 'CN-03',
    title: 'Tái định vị Dự án KAN-SEN Thành Lực lượng Đột kích Tinh nhuệ & Xử lý 3 Điểm nghẽn',
    target: 'Phân ban Đặc nhiệm Hầm ngầm B2 (KAN-SEN)',
    objective:
      'Phát huy ưu thế vi mạch 1.4nm–1nm (tia X) và cơ khí siêu chính xác có sẵn, tập trung giải quyết ba lỗi vật lý cốt lõi để hoàn thiện phân đội 12–24 tổ hợp tinh nhuệ.',
    execution: [
      'Gia cố cụm khớp chịu tải bằng hợp kim titan-vanadium gia công siêu chính xác kết hợp cơ cấu giảm giật thủy – khí kép để triệt tiêu nứt vi mô khi khai hỏa pháo xe tăng chính.',
      'Tích hợp mô-đun tản nhiệt chuyển pha ẩn (giảm 60% dấu vết hồng ngoại) và tận dụng chip điều phối 1.4nm–1nm để chuyển giao diện thần kinh sang chế độ hỗ trợ AI bán tự chủ, giảm quá tải sinh lý cho vận hành viên.',
      'Chỉ tích hợp hoàn chỉnh Nguyên mẫu 03 sau khi pack pin Niobium đạt mật độ ≥ 165 Wh/kg thực tế.',
    ],
    riskTradeoff:
      'Tốc độ ra mắt KAN-SEN sẽ chậm lại khoảng 9 tháng so với kỳ vọng của phe chủ trương phô trương thanh thế, nhưng tỷ lệ sống sót và khả năng thực chiến sẽ tăng gấp 3 lần.',
  },
  {
    id: 'wh-rec-4',
    horizon: 'medium',
    horizonLabel: 'Trung hạn · 3–12 Tháng',
    code: 'CN-04',
    title: 'Cách ly An ninh Hai Tầng tại Tổ hợp Cách Vũ Hán 37 km',
    target: 'Cục An ninh Nội bộ & Ban Quản lý Cơ sở Vũ Hán',
    objective:
      'Ngăn chặn tình báo Tân Liên Xô và Liên bang Đông Dương tiếp cận công nghệ pin Niobium, vi mạch 1.4nm–1nm tích hợp cũng như bí mật cấu trúc KAN-SEN khi Viện mở rộng sản xuất.',
    execution: [
      'Tách biệt vật lý tuyệt đối: Khu vực sản xuất Exoskeleton tự động hóa công suất cao đặt ở vành đai ngoài; khu dây chuyền pin Niobium và hầm thử nghiệm KAN-SEN chuyển sang chế độ kiểm soát sinh trắc học độc lập.',
      'Ngụy trang luồng vận tải ngầm (cổng hầm chính của Viện) thành các đoàn xe thử nghiệm xe điện dân dụng và máy nông nghiệp vùng Hồ Bắc.',
    ],
    riskTradeoff:
      'Tăng chi phí vận hành bảo mật khoảng 8%, nhưng bảo vệ trọn vẹn lợi thế bất đối xứng của Đế chế.',
  },
  {
    id: 'wh-rec-5',
    horizon: 'long',
    horizonLabel: 'Dài hạn · 1–3 Năm (2024–2026)',
    code: 'CN-05',
    title: 'Chuẩn hóa Hệ sinh thái Pin Niobium & Chip Tia X 1nm cho Lục quân Cơ giới hóa',
    target: 'Ngành Công nghiệp Quốc phòng Đế chế (Vũ Hán – Nam Kinh)',
    objective:
      'Chuyển hóa ưu thế tuyệt đối về EUV / chip thử nghiệm 1.4nm–1nm và tự động hóa công suất cao thành sức mạnh áp đảo trên mọi chiến trường.',
    execution: [
      'Chuẩn hóa một cỡ pack pin Niobium mô-đun dùng chung cho Armed Exosuit, xe trinh sát không người lái, tổ hợp KAN-SEN và trạm sạc dã chiến.',
      'Đưa dòng vi mạch 1.4nm–1nm bằng quang khắc tia X từ giai đoạn sản xuất thử nghiệm sang sản xuất ổn định cho các tổ hợp AI tác chiến cấp tiểu đoàn và KAN-SEN.',
    ],
    riskTradeoff:
      'Đòi hỏi đầu tư lớn cho nguồn cung ứng năng lượng sạch công suất cao phục vụ các tổ hợp quang khắc tia X tại vùng lõi Giang Nam.',
  },
  {
    id: 'wh-rec-6',
    horizon: 'contingency',
    horizonLabel: 'Dự phòng Khẩn cấp · Tình huống Đỏ',
    code: 'CN-99',
    title: 'Giao thức "Sản xuất Thời chiến LTO+" nếu Xung đột Bùng phát Sớm trong Năm 2023',
    target: 'Toàn hệ thống Sản xuất Vũ Hán – Giang Nam',
    objective:
      'Bảo đảm quân đội vẫn có bộ giáp trợ lực để chiến đấu ở quy mô lớn nếu chiến tranh với QTCS nổ ra trước khi pin Niobium đạt chuẩn công nghiệp.',
    execution: [
      'Đóng băng vô thời hạn dự án KAN-SEN, chuyển toàn bộ nhân lực kỹ thuật từ hầm B2 sang đẩy công suất tối đa dây chuyền Armed Exosuit.',
      'Triển khai biến thể "LTO+ nén áp suất" (tăng nhẹ dung lượng lên 105 Wh/kg) kết hợp xe tiếp tế sạc nhanh 6 phút đi sát đội hình bộ binh.',
      'Di tán phần lõi dữ liệu thiết kế Amethyst General Intelligence System và các khuôn mẫu pin Niobium từ Vũ Hán về các hầm trú ẩn công nghiệp gần Kinh đô Nam Kinh.',
    ],
    riskTradeoff:
      'Chấp nhận hiệu năng bộ giáp ở mức trung bình để đổi lấy số lượng áp đảo tức thời ngoài chiến trường.',
  },
];

export const WUHAN_STRATEGIC_POSTURES: StrategicPosture[] = [
  {
    id: 'wedge',
    name: 'Phương án A · Mở rộng Exoskeleton (IOC 2021) – Dồn lực Niobium – Tinh nhuệ hóa KAN-SEN (Khuyến nghị)',
    tagline: 'Phổ cập khung xương tăng cường lính toàn quân · Giải quyết nút thắt pin cho Armed Exosuit & KAN-SEN',
    description:
      'Mở rộng tối đa dây chuyền Exoskeleton tăng cường lính (đã đạt IOC 2021) lên 25.000 bộ/năm với pin LTO, đưa 500 bộ Armed Exosuit tiền sản xuất vào biên chế, dồn 45% nguồn lực R&D hoàn thiện pin Niobium 92% trên dây chuyền tự động hóa nội địa trong năm 2023, và giữ KAN-SEN ở quy mô tổ hợp đặc nhiệm hầm B2.',
    projectedOutcome: {
      japanRetention: '25.000 bộ Exoskeleton tăng cường lính phủ kín các sư đoàn chủ lực',
      dprkRetention: 'Pin Niobium đạt chuẩn công nghiệp & Armed Exosuit đạt IOC cuối 2023',
      encirclementRisk: 'Thấp · Tối ưu hóa tỷ suất hiệu quả ngân sách quốc phòng',
      domesticCost: 'Cân bằng · Tận dụng dây chuyền tự động hóa công suất cao sẵn có',
    },
    directiveSummary:
      'Triều đình Nam Kinh phê chuẩn nâng công suất FRP Exoskeleton tăng cường lính (IOC 2021), dồn lực hiệu chỉnh dây chuyền pilot Niobium nội địa và giới hạn KAN-SEN ở quy mô 12–24 tổ hợp tinh nhuệ.',
  },
  {
    id: 'deterrence',
    name: 'Phương án B · Tổng lực Vũ trang Hóa & Thúc ép Ra mắt KAN-SEN Sớm',
    tagline: 'Ưu tiên biểu tượng răn đe · Ép đưa Armed Exosuit & KAN-SEN vào sản xuất ngay trong 2023',
    description:
      'Bỏ qua ngưỡng lỗi 33% của dây chuyền Niobium và cho sản xuất cưỡng bức cả Armed Exosuit lẫn lô 100 tổ hợp KAN-SEN ngay trong năm 2023 để phô diễn sức mạnh răn đe với Nhật Bản và QTCS.',
    projectedOutcome: {
      japanRetention: 'Tạo hiệu ứng tâm lý mạnh nhưng tỷ lệ hỏng hóc thực địa rất cao',
      dprkRetention: 'Áp lực hậu cần pin LTO/Niobium lỗi làm chậm cả dây chuyền',
      encirclementRisk: 'Cao (Lãng phí ngân sách lớn vào khí tài chưa chín)',
      domesticCost: 'Rất cao (Đội chi phí gấp 3,4 lần dự toán)',
    },
    directiveSummary:
      'Lệnh cho Viện Vũ Hán ưu tiên tối đa sản lượng lô đầu Armed Exosuit và KAN-SEN bất chấp tỷ lệ phế phẩm cell pin cao.',
  },
  {
    id: 'bargain',
    name: 'Phương án C · Đóng băng KAN-SEN · Dồn 100% Cho Pin Niobium & Exosuit',
    tagline: 'Cắt bỏ dự án hình thái người tốn kém · Tập trung tuyệt đối vào năng lượng & bộ binh tăng cường',
    description:
      'Tạm đình chỉ hoàn toàn dự án KAN-SEN để chuyển toàn bộ ngân sách, kỹ sư và vật liệu về dây chuyền pin Niobium và nâng cấp toàn bộ lực lượng Exoskeleton IOC 2021 lên Armed Exosuit.',
    projectedOutcome: {
      japanRetention: 'Rút ngắn thời gian hoàn thiện pin Niobium xuống còn 5 tháng',
      dprkRetention: 'Phổ cập nhanh bộ giáp trợ lực vũ trang cho toàn quân vào đầu 2024',
      encirclementRisk: 'Mất lợi thế công nghệ đột phá đặc biệt cho tác chiến đô thị',
      domesticCost: 'Tiết kiệm nhất ngắn hạn nhưng mất năng lực răn đe bất đối xứng',
    },
    directiveSummary:
      'Niêm phong nguyên mẫu KAN-SEN tại hầm B2, chuyển toàn bộ nhân lực về Phân ban Vật liệu Năng lượng và Giáp Tăng cường Bộ binh.',
  },
];

export function redactKansenDetailText(text: string, accessLevel: number): string {
  if (accessLevel >= 3) return text;
  return text
    .replace(/\s*\(Khung Cơ khí Hạng nặng Mang Hỏa lực Xe tăng\)/gi, '')
    .replace(/\s*\(Khung Cơ khí Xe tăng\)/gi, '')
    .replace(/\s*\(Khung Xe tăng\)/gi, '')
    .replace(/Kinetic Armored Neural-Synchronized Exoskeletal Nexus/gi, REDACTED_KANSEN_TOKEN)
    .replace(/vi mạch 1\.4nm–1nm(?: tích hợp)?/gi, REDACTED_KANSEN_TOKEN)
    .replace(/dòng vi mạch 1\.4nm–1nm bằng quang khắc tia X/gi, REDACTED_KANSEN_TOKEN)
    .replace(/chip thử nghiệm 1\.4nm–1nm(?:\s*\(quang khắc tia X[^)]*\))?/gi, REDACTED_KANSEN_TOKEN)
    .replace(/Chip Tia X 1\.4?(?:–|-)?1nm/gi, REDACTED_KANSEN_TOKEN)
    .replace(/các tổ hợp quang khắc tia X/gi, `các tổ hợp ${REDACTED_KANSEN_TOKEN}`)
    .replace(/hầm (?:ngầm |thử nghiệm )?B2/gi, REDACTED_KANSEN_TOKEN)
    .replace(/tổ hợp đặc nhiệm hầm B2/gi, REDACTED_KANSEN_TOKEN)
    .replace(/phân đội (?:đột kích |tinh nhuệ )?12–24 tổ hợp(?: tinh nhuệ)?/gi, REDACTED_KANSEN_TOKEN)
    .replace(/quy mô 12–24 tổ hợp tinh nhuệ/gi, `quy mô ${REDACTED_KANSEN_TOKEN}`)
    .replace(/lô 100 tổ hợp KAN-SEN/gi, `Dự án KAN-SEN (${REDACTED_KANSEN_TOKEN})`)
    .replace(/tổ hợp KAN-SEN/gi, `Dự án KAN-SEN (${REDACTED_KANSEN_TOKEN})`)
    .replace(/nguyên mẫu KAN-SEN/gi, `Dự án KAN-SEN (${REDACTED_KANSEN_TOKEN})`)
    .replace(/bí mật cấu trúc KAN-SEN/gi, `thông tin Dự án KAN-SEN (${REDACTED_KANSEN_TOKEN})`)
    .replace(/dự án hình thái người tốn kém/gi, REDACTED_KANSEN_TOKEN)
    .replace(/Tinh nhuệ hóa KAN-SEN/gi, `Dự án KAN-SEN (${REDACTED_KANSEN_TOKEN})`)
    .replace(/Thúc ép Ra mắt KAN-SEN Sớm/gi, `Dự án KAN-SEN (${REDACTED_KANSEN_TOKEN})`)
    .replace(/Đóng băng KAN-SEN/gi, `Dự án KAN-SEN (${REDACTED_KANSEN_TOKEN})`)
    .replace(/Đóng băng vô thời hạn dự án KAN-SEN/gi, `Dự án KAN-SEN: ${REDACTED_KANSEN_TOKEN}`)
    .replace(/Tạm đình chỉ hoàn toàn dự án KAN-SEN/gi, `Dự án KAN-SEN: ${REDACTED_KANSEN_TOKEN}`);
}

export function applyWuhanClearanceFilter<T extends DossierBundle>(
  dossier: T,
  accessLevel: number
): T {
  if (accessLevel >= 3) return dossier;
  const clean = (value: string) => redactKansenDetailText(value, accessLevel);

  return {
    ...dossier,
    meta: {
      ...dossier.meta,
      title: clean(dossier.meta.title),
      leadDeck: clean(dossier.meta.leadDeck),
    },
    actors: dossier.actors.map((actor) => {
      if (actor.id === 'kan-sen' || /KAN-SEN/i.test(actor.name)) {
        return {
          ...actor,
          name: 'Dự án KAN-SEN',
          shortName: 'Dự án KAN-SEN',
          bloc: REDACTED_KANSEN_TOKEN,
          alignment: REDACTED_KANSEN_BAR,
          riskIndex: 0,
          summary: `${REDACTED_KANSEN_BAR} ${REDACTED_KANSEN_BAR}`,
          keySignals: [
            REDACTED_KANSEN_TOKEN,
            REDACTED_KANSEN_BAR,
            REDACTED_KANSEN_BAR,
          ],
          imperialLeverage: `${REDACTED_KANSEN_BAR} · ${REDACTED_KANSEN_TOKEN}`,
        };
      }
      return {
        ...actor,
        summary: clean(actor.summary),
        keySignals: actor.keySignals.map(clean),
        imperialLeverage: clean(actor.imperialLeverage),
      };
    }),
    assessments: dossier.assessments.map((sec) => {
      if (sec.index === '03' || /KAN-SEN/i.test(sec.title)) {
        return {
          ...sec,
          title: 'Dự án KAN-SEN',
          subtitle: REDACTED_KANSEN_TOKEN,
          leadParagraph: `${REDACTED_KANSEN_BAR} ${REDACTED_KANSEN_BAR}`,
          points: sec.points.map(() => ({
            heading: '████████████████████████',
            detail: `${REDACTED_KANSEN_BAR} ${REDACTED_KANSEN_BAR}`,
            evidence: REDACTED_KANSEN_TOKEN,
          })),
        };
      }
      return {
        ...sec,
        title: clean(sec.title),
        subtitle: clean(sec.subtitle),
        leadParagraph: clean(sec.leadParagraph),
        points: sec.points.map((pt) => ({
          ...pt,
          heading: clean(pt.heading),
          detail: clean(pt.detail),
          evidence: clean(pt.evidence),
        })),
      };
    }),
    balance: dossier.balance.map((row) => {
      if (/KAN-SEN/i.test(row.actor)) {
        return {
          actor: 'Dự án KAN-SEN',
          posture: '████████████████',
          militaryIndex: '██████',
          economicLeverage: '████████████████',
          thawProbability: '████████████',
          priority: REDACTED_KANSEN_TOKEN,
        };
      }
      return {
        ...row,
        actor: clean(row.actor),
        posture: clean(row.posture),
        militaryIndex: clean(row.militaryIndex),
        economicLeverage: clean(row.economicLeverage),
        thawProbability: clean(row.thawProbability),
        priority: clean(row.priority),
      };
    }),
    recommendations: dossier.recommendations.map((rec) => {
      if (rec.id === 'wh-rec-3' || rec.code === 'CN-03') {
        return {
          ...rec,
          title: 'Dự án KAN-SEN',
          target: REDACTED_KANSEN_TOKEN,
          objective: `${REDACTED_KANSEN_BAR} ${REDACTED_KANSEN_BAR}`,
          execution: rec.execution.map(() => REDACTED_KANSEN_BAR),
          riskTradeoff: REDACTED_KANSEN_TOKEN,
        };
      }
      return {
        ...rec,
        title: clean(rec.title),
        target: clean(rec.target),
        objective: clean(rec.objective),
        execution: rec.execution.map(clean),
        riskTradeoff: clean(rec.riskTradeoff),
      };
    }),
    postures: dossier.postures.map((posture) => ({
      ...posture,
      name: clean(posture.name),
      tagline: clean(posture.tagline),
      description: clean(posture.description),
      projectedOutcome: {
        japanRetention: clean(posture.projectedOutcome.japanRetention),
        dprkRetention: clean(posture.projectedOutcome.dprkRetention),
        encirclementRisk: clean(posture.projectedOutcome.encirclementRisk),
        domesticCost: clean(posture.projectedOutcome.domesticCost),
      },
      directiveSummary: clean(posture.directiveSummary),
    })),
  };
}
