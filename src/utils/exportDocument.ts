import {
  AlignmentType,
  BorderStyle,
  Document,
  Footer,
  Header,
  HeadingLevel,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import {
  ASSESSMENT_SECTIONS,
  AssessmentSection,
  BALANCE_METRICS,
  BalanceMetric,
  BRIEFING_META,
  RECOMMENDATIONS,
  RecommendationItem,
  STRATEGIC_POSTURES,
  StrategicPosture,
  THEATER_ACTORS,
} from '../data/briefingData';
import {
  GDR_ASSESSMENT_SECTIONS,
  GDR_BALANCE_METRICS,
  GDR_BRIEFING_META,
  GDR_RECOMMENDATIONS,
  GDR_STRATEGIC_POSTURES,
  GDR_THEATER_ACTORS,
} from '../data/gdrBriefingData';
import {
  WUHAN_ASSESSMENT_SECTIONS,
  WUHAN_BALANCE_METRICS,
  WUHAN_BRIEFING_META,
  WUHAN_PROGRAMS,
  WUHAN_RECOMMENDATIONS,
  WUHAN_STRATEGIC_POSTURES,
} from '../data/wuhanBriefingData';
import { MapActor } from '../components/StrategicMap';

export type DossierId = 'asia' | 'gdr' | 'wuhan';

interface DossierBundle {
  meta: typeof BRIEFING_META;
  actors: MapActor[];
  assessments: AssessmentSection[];
  balance: BalanceMetric[];
  recommendations: RecommendationItem[];
  postures: StrategicPosture[];
  fileBase: string;
}

export function getDossierBundle(dossierId: DossierId): DossierBundle {
  if (dossierId === 'wuhan') {
    return {
      meta: WUHAN_BRIEFING_META,
      actors: WUHAN_PROGRAMS,
      assessments: WUHAN_ASSESSMENT_SECTIONS,
      balance: WUHAN_BALANCE_METRICS,
      recommendations: WUHAN_RECOMMENDATIONS,
      postures: WUHAN_STRATEGIC_POSTURES,
      fileBase: 'Instance_Two_Bao_Cao_Vien_Robot_Vu_Han_09_03_2023',
    };
  }
  if (dossierId === 'gdr') {
    return {
      meta: GDR_BRIEFING_META,
      actors: GDR_THEATER_ACTORS,
      assessments: GDR_ASSESSMENT_SECTIONS,
      balance: GDR_BALANCE_METRICS,
      recommendations: GDR_RECOMMENDATIONS,
      postures: GDR_STRATEGIC_POSTURES,
      fileBase: 'Instance_Two_Bao_Cao_Trung_Hoa_CHDC_Duc',
    };
  }
  return {
    meta: BRIEFING_META,
    actors: THEATER_ACTORS,
    assessments: ASSESSMENT_SECTIONS,
    balance: BALANCE_METRICS,
    recommendations: RECOMMENDATIONS,
    postures: STRATEGIC_POSTURES,
    fileBase: 'Instance_Two_Bao_Cao_Dia_Chinh_Tri_Nam_Kinh',
  };
}

const COLORS = {
  crimson: '991B1B',
  ink: '1C1917',
  muted: '57534E',
  border: 'D6CEBE',
  warmBg: 'F2EDE4',
};

const FONT_SERIF = 'Georgia';
const FONT_SANS = 'Calibri';

function triggerDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function makeHairlineDivider(): Paragraph {
  return new Paragraph({
    spacing: { before: 120, after: 180 },
    border: {
      bottom: {
        color: COLORS.border,
        space: 4,
        style: BorderStyle.SINGLE,
        size: 6,
      },
    },
  });
}

function makeSectionKicker(text: string): Paragraph {
  return new Paragraph({
    spacing: { before: 280, after: 60 },
    children: [
      new TextRun({
        text: text.toUpperCase(),
        font: FONT_SANS,
        size: 18,
        bold: true,
        color: COLORS.crimson,
      }),
    ],
  });
}

function makeHeading1(text: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 40, after: 160 },
    children: [
      new TextRun({
        text,
        font: FONT_SERIF,
        size: 32,
        bold: true,
        color: COLORS.ink,
      }),
    ],
  });
}

function makeHeading2(text: string): Paragraph {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 220, after: 100 },
    children: [
      new TextRun({
        text,
        font: FONT_SERIF,
        size: 24,
        bold: true,
        color: COLORS.ink,
      }),
    ],
  });
}

function makeBody(
  text: string,
  opts?: { italic?: boolean; after?: number; boldPrefix?: string }
): Paragraph {
  const children: TextRun[] = [];
  if (opts?.boldPrefix) {
    children.push(
      new TextRun({
        text: opts.boldPrefix,
        font: FONT_SERIF,
        size: 22,
        bold: true,
        color: COLORS.ink,
      })
    );
  }
  children.push(
    new TextRun({
      text,
      font: FONT_SERIF,
      size: 22,
      italics: opts?.italic ?? false,
      color: COLORS.ink,
    })
  );

  return new Paragraph({
    spacing: { before: 40, after: opts?.after ?? 120, line: 320 },
    children,
  });
}

function makeBullet(text: string): Paragraph {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { before: 30, after: 70, line: 300 },
    children: [
      new TextRun({
        text,
        font: FONT_SERIF,
        size: 21,
        color: COLORS.ink,
      }),
    ],
  });
}

function makeCalloutBox(label: string, body: string): Table {
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          new TableCell({
            shading: { type: ShadingType.CLEAR, fill: COLORS.warmBg },
            margins: { top: 120, bottom: 120, left: 160, right: 160 },
            borders: {
              top: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
              bottom: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
              left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
              right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
            },
            children: [
              new Paragraph({
                spacing: { after: 50 },
                children: [
                  new TextRun({
                    text: label.toUpperCase(),
                    font: FONT_SANS,
                    size: 18,
                    bold: true,
                    color: COLORS.crimson,
                  }),
                ],
              }),
              new Paragraph({
                spacing: { line: 300 },
                children: [
                  new TextRun({
                    text: body,
                    font: FONT_SERIF,
                    size: 20,
                    color: COLORS.ink,
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}

export async function exportToDocx(
  dossierId: DossierId,
  selectedPostureId: StrategicPosture['id']
): Promise<void> {
  const bundle = getDossierBundle(dossierId);
  const activePosture =
    bundle.postures.find((p) => p.id === selectedPostureId) ?? bundle.postures[0];

  const children: (Paragraph | Table)[] = [];

  children.push(
    new Paragraph({
      spacing: { after: 80 },
      children: [
        new TextRun({
          text: `${bundle.meta.documentRef}  ·  ${bundle.meta.authority}  ·  ${bundle.meta.periodCovered}`,
          font: FONT_SANS,
          size: 18,
          bold: true,
          color: COLORS.crimson,
        }),
      ],
    }),
    new Paragraph({
      spacing: { after: 160 },
      children: [
        new TextRun({
          text: bundle.meta.title,
          font: FONT_SERIF,
          size: 38,
          bold: true,
          color: COLORS.ink,
        }),
      ],
    }),
    makeBody(bundle.meta.leadDeck, { after: 180 }),
    makeHairlineDivider()
  );

  // Metadata Table
  const metaRows =
    dossierId === 'wuhan'
      ? [
          ['Hệ thống lập báo cáo', `${bundle.meta.codename} (Hệ thống AI Quốc gia)`],
          ['Ngày lập hồ sơ', '09/03/2023 (Kiểm định Nội địa)'],
          ['Cơ sở được thanh tra', 'Viện Nghiên cứu Robot học Quốc gia (Cách Vũ Hán 37 km)'],
          ['Phân loại bảo mật', bundle.meta.classification],
          ['Hạng mục trọng tâm', 'Exoskeleton, Armed Exosuit, Pin Niobium (hậu LTO), Dự án KAN-SEN'],
        ]
      : dossierId === 'gdr'
      ? [
          ['Hệ thống lập báo cáo', `${bundle.meta.codename} (Hệ thống AI Quốc gia)`],
          ['Trung tâm quyền lực', 'Triều đình Quân chủ Chuyên chế · Kinh đô Nam Kinh'],
          ['Đối tác trọng tâm', 'Cộng hòa Dân chủ Đức (Đức Thống nhất tại Berlin)'],
          ['Phân loại bảo mật', bundle.meta.classification],
          ['Trục thách thức', 'Quá cảnh Tân Liên Xô & Cổ chai Hàng hải Biển Nam'],
        ]
      : [
          ['Hệ thống lập báo cáo', `${bundle.meta.codename} (Hệ thống AI Quốc gia)`],
          ['Trung tâm quyền lực', 'Triều đình Quân chủ Chuyên chế · Kinh đô Nam Kinh'],
          ['Phân loại bảo mật', bundle.meta.classification],
          ['Trọng tâm khủng hoảng', 'Nhật Bản & Triều Tiên (tự chủ) rã băng quan hệ với QTCS'],
          ['Trục áp lực QTCS', 'Tân Liên Xô (phía Bắc) · Liên bang Đông Dương (phía Nam)'],
        ];

  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: metaRows.map(
        ([k, v]) =>
          new TableRow({
            children: [
              new TableCell({
                width: { size: 34, type: WidthType.PERCENTAGE },
                shading: { type: ShadingType.CLEAR, fill: COLORS.warmBg },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                borders: {
                  top: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  bottom: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                },
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: k,
                        font: FONT_SANS,
                        size: 20,
                        bold: true,
                        color: COLORS.muted,
                      }),
                    ],
                  }),
                ],
              }),
              new TableCell({
                width: { size: 66, type: WidthType.PERCENTAGE },
                margins: { top: 80, bottom: 80, left: 120, right: 120 },
                borders: {
                  top: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  bottom: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                },
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: v,
                        font: FONT_SANS,
                        size: 20,
                        bold: true,
                        color: COLORS.ink,
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
      ),
    })
  );

  // Phần I: Đánh giá
  children.push(
    makeSectionKicker('Phần I · Đánh giá Tình hình Hiện tại'),
    makeHeading1(
      dossierId === 'wuhan'
        ? 'Kiểm định Kỹ thuật tại Viện Nghiên cứu Robot học Quốc gia (Cách Vũ Hán 37 km)'
        : dossierId === 'gdr'
        ? 'Đánh giá Quan hệ Chiến lược Toàn diện Nam Kinh – Berlin'
        : 'Giải phẫu Khủng hoảng Đồng minh và Thế Gọng kìm QTCS'
    )
  );

  for (const sec of bundle.assessments) {
    children.push(
      makeHeading2(`Mục ${sec.index}. ${sec.title}`),
      makeBody(sec.subtitle, { italic: true, after: 100 }),
      makeBody(sec.leadParagraph, { after: 140 })
    );

    for (const pt of sec.points) {
      children.push(
        makeBody(pt.detail, { boldPrefix: `${pt.heading}: `, after: 60 }),
        new Paragraph({
          spacing: { before: 0, after: 120 },
          children: [
            new TextRun({
              text: `Chỉ dấu kỹ thuật / tình báo: ${pt.evidence}`,
              font: FONT_SANS,
              size: 19,
              italics: true,
              color: COLORS.muted,
            }),
          ],
        })
      );
    }
  }

  // Phần II: Hồ sơ Chủ thể / Hạng mục R&D
  children.push(
    makeHairlineDivider(),
    makeSectionKicker(
      dossierId === 'wuhan'
        ? 'Phần II · Hồ sơ Hạng mục Nghiên cứu & Sản xuất'
        : 'Phần II · Hồ sơ Chủ thể Địa chính trị'
    ),
    makeHeading1(
      dossierId === 'wuhan'
        ? 'Chi tiết Từng Dự án tại Tổ hợp Vũ Hán (09/03/2023)'
        : 'Phân tích Động thái Từng Quốc gia & Mặt trận'
    )
  );

  for (const actor of bundle.actors) {
    children.push(
      makeHeading2(`${actor.name} (Chỉ số rủi ro: ${actor.riskIndex}/100)`),
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: `${actor.bloc}  ·  ${actor.alignment}  ·  Mức độ: ${actor.threatLevel}`,
            font: FONT_SANS,
            size: 19,
            color: COLORS.muted,
          }),
        ],
      }),
      makeBody(actor.summary, { after: 80 })
    );
    for (const sig of actor.keySignals) {
      children.push(makeBullet(sig));
    }
    children.push(
      makeCalloutBox(
        dossierId === 'wuhan'
          ? 'Kết luận Triển khai của Instance Two'
          : 'Đòn bẩy của Đế chế Trung Hoa (Nam Kinh)',
        actor.imperialLeverage
      ),
      new Paragraph({ spacing: { after: 100 } })
    );
  }

  // Phần III: Bảng Cân đối
  const tableHeaders =
    dossierId === 'wuhan'
      ? [
          'Hạng mục / Đề án',
          'Trình độ Công nghệ',
          'Chỉ số Sẵn sàng',
          'Chuỗi cung ứng',
          'Rủi ro Kỹ thuật',
          'Quyết sách Ưu tiên',
        ]
      : [
          'Chủ thể',
          'Thế trận Hiện tại',
          'Chỉ số Quân sự',
          'Đòn bẩy Kinh tế',
          'Nguy cơ Chuyển dịch',
          'Ưu tiên Chiến lược',
        ];

  children.push(
    makeHairlineDivider(),
    makeSectionKicker('Phần III · Bảng Tổng hợp Tương quan'),
    makeHeading1(
      dossierId === 'wuhan'
        ? 'Bảng Mức độ Sẵn sàng Sản xuất & Rủi ro Kỹ thuật (09/03/2023)'
        : 'Cân đối Lực lượng & Xu hướng Chuyển dịch (Tháng 12/2022)'
    ),
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          tableHeader: true,
          children: tableHeaders.map(
            (header) =>
              new TableCell({
                shading: { type: ShadingType.CLEAR, fill: COLORS.warmBg },
                margins: { top: 90, bottom: 90, left: 90, right: 90 },
                borders: {
                  top: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                  bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                  left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                },
                children: [
                  new Paragraph({
                    children: [
                      new TextRun({
                        text: header,
                        font: FONT_SANS,
                        size: 18,
                        bold: true,
                        color: COLORS.ink,
                      }),
                    ],
                  }),
                ],
              })
          ),
        }),
        ...bundle.balance.map(
          (row) =>
            new TableRow({
              children: [
                row.actor,
                row.posture,
                row.militaryIndex,
                row.economicLeverage,
                row.thawProbability,
                row.priority,
              ].map(
                (val, idx) =>
                  new TableCell({
                    margins: { top: 80, bottom: 80, left: 90, right: 90 },
                    borders: {
                      top: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                      bottom: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                      left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                      right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                    },
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({
                            text: val,
                            font: FONT_SANS,
                            size: 18,
                            bold: idx === 0,
                            color: idx === 4 ? COLORS.crimson : COLORS.ink,
                          }),
                        ],
                      }),
                    ],
                  })
              ),
            })
        ),
      ],
    })
  );

  // Phần IV: Khuyến cáo
  children.push(
    makeHairlineDivider(),
    makeSectionKicker('Phần IV · Khuyến cáo Hành động Cần thiết'),
    makeHeading1('Lộ trình Hành động Chiến lược cho Triều đình Nam Kinh')
  );

  for (const rec of bundle.recommendations) {
    children.push(
      makeHeading2(`[${rec.code} · ${rec.horizonLabel}] ${rec.title}`),
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new TextRun({
            text: `Đối tượng mục tiêu: ${rec.target}`,
            font: FONT_SANS,
            size: 19,
            bold: true,
            color: COLORS.crimson,
          }),
        ],
      }),
      makeBody(rec.objective, { boldPrefix: 'Mục tiêu: ', after: 80 })
    );
    for (const step of rec.execution) {
      children.push(makeBullet(step));
    }
    children.push(
      makeCalloutBox('Đánh đổi & Kiểm soát Rủi ro', rec.riskTradeoff),
      new Paragraph({ spacing: { after: 100 } })
    );
  }

  // Phần V: Phương án Đại Chiến lược
  children.push(
    makeHairlineDivider(),
    makeSectionKicker('Phần V · Quyết sách Ngự lâm Đề xuất'),
    makeHeading1('Phương án Đại Chiến lược & So sánh Kịch bản'),
    makeCalloutBox(
      `Phương án đang chọn: ${activePosture.name}`,
      `${activePosture.description}\n\nChỉ dụ kiến nghị: ${activePosture.directiveSummary}`
    ),
    new Paragraph({ spacing: { after: 120 } })
  );

  for (const posture of bundle.postures) {
    children.push(
      makeHeading2(posture.name),
      makeBody(posture.tagline, { italic: true, after: 60 }),
      makeBody(posture.description, { after: 60 }),
      makeBullet(`Tác động đối tác trọng tâm: ${posture.projectedOutcome.japanRetention}`),
      makeBullet(`Tác động cân bằng khu vực: ${posture.projectedOutcome.dprkRetention}`),
      makeBullet(`Nguy cơ bị cô lập/bao vây: ${posture.projectedOutcome.encirclementRisk}`),
      makeBullet(`Chi phí & ma sát nội trị: ${posture.projectedOutcome.domesticCost}`)
    );
  }

  const doc = new Document({
    styles: {
      default: {
        document: {
          run: {
            font: FONT_SERIF,
            size: 22,
            color: COLORS.ink,
          },
        },
      },
    },
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 1200,
              right: 1200,
              bottom: 1200,
              left: 1200,
            },
          },
        },
        headers: {
          default: new Header({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  new TextRun({
                    text: `${bundle.meta.codename.toUpperCase()}  ·  ${bundle.meta.documentRef}  ·  TRIỀU ĐÌNH NAM KINH`,
                    font: FONT_SANS,
                    size: 16,
                    color: COLORS.muted,
                  }),
                ],
              }),
            ],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: bundle.meta.classification,
                    font: FONT_SANS,
                    size: 16,
                    color: COLORS.muted,
                  }),
                ],
              }),
            ],
          }),
        },
        children,
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  triggerDownload(blob, `${bundle.fileBase}.docx`);
}

export function buildMarkdownText(
  dossierId: DossierId,
  selectedPostureId: StrategicPosture['id']
): string {
  const bundle = getDossierBundle(dossierId);
  const activePosture =
    bundle.postures.find((p) => p.id === selectedPostureId) ?? bundle.postures[0];

  const lines: string[] = [
    `# ${bundle.meta.title}`,
    '',
    `> **Hồ sơ:** \`${bundle.meta.documentRef}\` · **Cơ quan:** ${bundle.meta.authority} · **Bối cảnh:** ${bundle.meta.periodCovered}`,
    `> **Phân loại:** ${bundle.meta.classification}`,
    '',
    '## Tóm tắt Điều hành',
    '',
    bundle.meta.leadDeck,
    '',
    '---',
    '',
    '## Phần I. Đánh giá Tình hình Hiện tại',
    '',
  ];

  for (const sec of bundle.assessments) {
    lines.push(`### Mục ${sec.index}. ${sec.title}`, `*${sec.subtitle}*`, '', sec.leadParagraph, '');
    for (const pt of sec.points) {
      lines.push(`- **${pt.heading}:** ${pt.detail}`, `  - *Chỉ dấu tình báo:* ${pt.evidence}`);
    }
    lines.push('');
  }

  const part2Title =
    dossierId === 'wuhan'
      ? '## Phần II. Hồ sơ Hạng mục Nghiên cứu & Sản xuất'
      : '## Phần II. Hồ sơ Các Chủ thể Khu vực';

  lines.push('---', '', part2Title, '');
  for (const actor of bundle.actors) {
    lines.push(
      `### ${actor.name} (Chỉ số rủi ro: ${actor.riskIndex}/100)`,
      `**Phân nhóm:** ${actor.bloc} · **Định hướng:** ${actor.alignment} · **Mức độ:** ${actor.threatLevel}`,
      '',
      actor.summary,
      ''
    );
    for (const sig of actor.keySignals) {
      lines.push(`- ${sig}`);
    }
    lines.push('', `> **Đòn bẩy của Đế chế Trung Hoa:** ${actor.imperialLeverage}`, '');
  }

  const mdTableHeader =
    dossierId === 'wuhan'
      ? '| Hạng mục / Đề án | Trình độ Công nghệ | Chỉ số Sẵn sàng | Chuỗi cung ứng | Rủi ro Kỹ thuật | Quyết sách Ưu tiên |'
      : '| Chủ thể | Thế trận Hiện tại | Chỉ số Quân sự | Đòn bẩy Kinh tế | Nguy cơ Chuyển dịch | Ưu tiên Chiến lược |';

  lines.push(
    '---',
    '',
    '## Phần III. Bảng Tổng hợp Tương quan & Kiểm toán',
    '',
    mdTableHeader,
    '| :--- | :--- | :--- | :--- | :--- | :--- |'
  );
  for (const row of bundle.balance) {
    lines.push(
      `| **${row.actor}** | ${row.posture} | ${row.militaryIndex} | ${row.economicLeverage} | ${row.thawProbability} | ${row.priority} |`
    );
  }

  lines.push('', '---', '', '## Phần IV. Khuyến cáo Hành động Cần thiết', '');
  for (const rec of bundle.recommendations) {
    lines.push(
      `### [${rec.code} · ${rec.horizonLabel}] ${rec.title}`,
      `**Đối tượng:** ${rec.target}`,
      '',
      `**Mục tiêu:** ${rec.objective}`,
      '',
      '**Biện pháp Thực thi:**'
    );
    for (const step of rec.execution) {
      lines.push(`- ${step}`);
    }
    lines.push('', `> **Đánh đổi & Kiểm soát Rủi ro:** ${rec.riskTradeoff}`, '');
  }

  lines.push(
    '---',
    '',
    '## Phần V. Phương án Đại Chiến lược Đề xuất',
    '',
    `### Phương án Đang Chọn: ${activePosture.name}`,
    `*${activePosture.tagline}*`,
    '',
    activePosture.description,
    '',
    `- **Tác động đối tác trọng tâm:** ${activePosture.projectedOutcome.japanRetention}`,
    `- **Tác động cân bằng khu vực:** ${activePosture.projectedOutcome.dprkRetention}`,
    `- **Nguy cơ bị cô lập/bao vây:** ${activePosture.projectedOutcome.encirclementRisk}`,
    `- **Chi phí & Ma sát nội trị:** ${activePosture.projectedOutcome.domesticCost}`,
    '',
    `> **Chỉ dụ Kiến nghị:** ${activePosture.directiveSummary}`,
    ''
  );

  return lines.join('\n');
}

export function exportToMarkdown(
  dossierId: DossierId,
  selectedPostureId: StrategicPosture['id']
): void {
  const bundle = getDossierBundle(dossierId);
  const text = buildMarkdownText(dossierId, selectedPostureId);
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
  triggerDownload(blob, `${bundle.fileBase}.md`);
}
