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
  applyWuhanClearanceFilter,
  WUHAN_ASSESSMENT_SECTIONS,
  WUHAN_BALANCE_METRICS,
  WUHAN_BRIEFING_META,
  WUHAN_PROGRAMS,
  WUHAN_RECOMMENDATIONS,
  WUHAN_STRATEGIC_POSTURES,
} from '../data/wuhanBriefingData';
import {
  ADMIN_TIERS,
  CORE_MINISTRIES,
  FIVE_YUAN_ORGANS,
  PUBLIC_ASSESSMENT_SECTIONS,
  PUBLIC_BALANCE_METRICS,
  PUBLIC_FACT_SHEET,
  PUBLIC_PILLARS,
  PUBLIC_PROFILE_META,
  PUBLIC_RECOMMENDATIONS,
  PUBLIC_STRATEGIC_POSTURES,
  SPECIAL_AGENCIES,
  STATE_LEADERSHIP,
} from '../data/publicProfileData';
import {
  BLACK_SHORES_ASSESSMENTS,
  BLACK_SHORES_BALANCE_METRICS,
  BLACK_SHORES_META,
  BLACK_SHORES_PILLARS,
  BLACK_SHORES_POSTURES,
  BLACK_SHORES_RECOMMENDATIONS,
  CLASSIFIED_INCIDENTS,
  SHADOW_PROTOCOL_LAYERS,
  UNDERGROUND_SUBSECTORS,
} from '../data/blackShoresData';
import {
  applySpacetrekClearanceFilter,
  SPACETREK_ASSESSMENTS,
  SPACETREK_BALANCE_METRICS,
  SPACETREK_ENDOWMENT_TRUSTS,
  SPACETREK_FIELD_SITES,
  SPACETREK_META,
  SPACETREK_PILLARS,
  SPACETREK_POSTURES,
  SPACETREK_RECOMMENDATIONS,
  SPACETREK_UNDERCURRENTS,
} from '../data/spacetrekData';
import {
  IMPERIAL_GIS_ACTORS,
  IMPERIAL_GIS_ASSESSMENTS,
  IMPERIAL_GIS_BALANCE,
  IMPERIAL_GIS_META,
  IMPERIAL_GIS_POSTURES,
  IMPERIAL_GIS_RECOMMENDATIONS,
} from '../data/imperialGisData';
import { MapActor } from '../components/StrategicMap';

import type { ManagedDossier } from '../services/dossierStore';

export type DossierId = string;

export interface DossierBundle {
  meta: typeof BRIEFING_META;
  actors: MapActor[];
  assessments: AssessmentSection[];
  balance: BalanceMetric[];
  recommendations: RecommendationItem[];
  postures: StrategicPosture[];
  fileBase: string;
}

export function getDossierBundle(dossierOrId: DossierId | ManagedDossier): DossierBundle {
  if (typeof dossierOrId !== 'string') {
    return {
      meta: dossierOrId.meta,
      actors: dossierOrId.actors,
      assessments: dossierOrId.assessments,
      balance: dossierOrId.balance,
      recommendations: dossierOrId.recommendations,
      postures: dossierOrId.postures,
      fileBase: dossierOrId.fileBase,
    };
  }
  const dossierId = dossierOrId;
  if (dossierId === 'imperial_gis') {
    return {
      meta: IMPERIAL_GIS_META,
      actors: IMPERIAL_GIS_ACTORS,
      assessments: IMPERIAL_GIS_ASSESSMENTS,
      balance: IMPERIAL_GIS_BALANCE,
      recommendations: IMPERIAL_GIS_RECOMMENDATIONS,
      postures: IMPERIAL_GIS_POSTURES,
      fileBase: 'Amethyst_GIS_Ho_So_07_Ban_Do_Hanh_Chinh_GIS_De_Quoc_Trung_Hoa',
    };
  }
  if (dossierId === 'spacetrek') {
    return {
      meta: SPACETREK_META,
      actors: SPACETREK_PILLARS,
      assessments: SPACETREK_ASSESSMENTS,
      balance: SPACETREK_BALANCE_METRICS,
      recommendations: SPACETREK_RECOMMENDATIONS,
      postures: SPACETREK_POSTURES,
      fileBase: 'Amethyst_GIS_Ho_So_06_Tham_Khong_Lien_Hiep_Spacetrek_Collective',
    };
  }
  if (dossierId === 'blackshores') {
    return {
      meta: BLACK_SHORES_META,
      actors: BLACK_SHORES_PILLARS,
      assessments: BLACK_SHORES_ASSESSMENTS,
      balance: BLACK_SHORES_BALANCE_METRICS,
      recommendations: BLACK_SHORES_RECOMMENDATIONS,
      postures: BLACK_SHORES_POSTURES,
      fileBase: 'Amethyst_GIS_Ho_So_05_Hac_Hai_Ngan_REDACTED',
    };
  }
  if (dossierId === 'public') {
    return {
      meta: PUBLIC_PROFILE_META,
      actors: PUBLIC_PILLARS,
      assessments: PUBLIC_ASSESSMENT_SECTIONS,
      balance: PUBLIC_BALANCE_METRICS,
      recommendations: PUBLIC_RECOMMENDATIONS,
      postures: PUBLIC_STRATEGIC_POSTURES,
      fileBase: 'Amethyst_GIS_Ho_So_04_Thong_Tin_Cong_Khai_Trung_Hoa_De_Quoc',
    };
  }
  if (dossierId === 'wuhan') {
    return {
      meta: WUHAN_BRIEFING_META,
      actors: WUHAN_PROGRAMS,
      assessments: WUHAN_ASSESSMENT_SECTIONS,
      balance: WUHAN_BALANCE_METRICS,
      recommendations: WUHAN_RECOMMENDATIONS,
      postures: WUHAN_STRATEGIC_POSTURES,
      fileBase: 'Amethyst_GIS_Bao_Cao_Vien_Robot_Vu_Han_09_03_2023',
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
      fileBase: 'Amethyst_GIS_Bao_Cao_Trung_Hoa_CHDC_Duc',
    };
  }
  return {
    meta: BRIEFING_META,
    actors: THEATER_ACTORS,
    assessments: ASSESSMENT_SECTIONS,
    balance: BALANCE_METRICS,
    recommendations: RECOMMENDATIONS,
    postures: STRATEGIC_POSTURES,
    fileBase: 'Amethyst_GIS_Bao_Cao_Dia_Chinh_Tri_Nam_Kinh',
  };
}

const COLORS = {
  crimson: '6D28D9',
  ink: '0F172A',
  muted: '475569',
  border: 'CBD5E1',
  warmBg: 'F5F3FF',
};

const FONT_SERIF = 'Segoe UI';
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
  dossierOrId: DossierId | ManagedDossier,
  selectedPostureId: StrategicPosture['id'],
  accessLevel = 1
): Promise<void> {
  const dossierId = typeof dossierOrId === 'string' ? dossierOrId : dossierOrId.id;
  const rawBundle = getDossierBundle(dossierOrId);
  const bundle =
    dossierId === 'spacetrek'
      ? applySpacetrekClearanceFilter(rawBundle, accessLevel)
      : dossierId === 'wuhan'
      ? applyWuhanClearanceFilter(rawBundle, accessLevel)
      : rawBundle;
  const canReadClassified = accessLevel >= 3;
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
    dossierId === 'spacetrek'
      ? [
          ['Tổ chức & Hiến chương', 'Thâm Không Liên Hiệp (Spacetrek Collective) · Ký 14/10/1970 (Bảo trợ UNESCO)'],
          ['Các nước sáng lập', 'Trung Hoa Đế Quốc, Canada, Úc, Tây Đức cùng các quốc gia đối tác'],
          ['Chủ tịch đương nhiệm', 'Chase C. Briscoe (Học giả & Nhà ngoại giao khoa học · Canada)'],
          ['Đại bản doanh đặc khu', "Thành phố Học thuật Tây An (Xi'an Academic City) · Bán tự trị · Chân dãy Tần Lĩnh"],
          ['Hai trụ cột cộng sinh', 'Viện Nghiên cứu Thâm Không (Siêu dự án 20–50 năm) ↔ Học viện Tinh Cự (1974)'],
          [
            'Phân cấp truy xuất bản in',
            canReadClassified
              ? `Cấp ${accessLevel} · Hiển thị đầy đủ phụ lục đối chiếu mạch ngầm`
              : `Cấp ${accessLevel} · Hồ sơ Công khai (Một số đầu mối nhạy cảm đã được che mật [REDACTED])`,
          ],
        ]
      : dossierId === 'blackshores'
      ? [
          ['Hệ thống lập báo cáo', `${bundle.meta.codename} (-An Imperial General Intelligence System-)`],
          ['Ngày lập hồ sơ', '[██/██/████ · REDACTED] (Bản lưu trữ niêm phong)'],
          ['Tọa độ Tây Caroline', '6°30′B–8°15′B · 142°40′Đ–145°10′Đ (Bắc PNG · Đông Philippines)'],
          ['Dị thường khí tượng', 'Stormy Seas (đường kính ~180 hải lý) · Vùng cấm 50 hải lý (1952)'],
          ['Kiến trúc không gian', 'Hai tầng: Black Shores Archipelago ↔ Underground Region (>300m bazan)'],
          ['Mạng lưới bảo mật', 'Giao thức Bóng Tối 4 Lớp (Bộ An ninh Đế Quốc)'],
        ]
      : dossierId === 'public'
      ? PUBLIC_FACT_SHEET.map((item) => [item.label, item.value])
      : dossierId === 'wuhan'
      ? [
          ['Hệ thống lập báo cáo', `${bundle.meta.codename} (-An Imperial General Intelligence System-)`],
          ['Ngày lập hồ sơ', '09/03/2023 (Kiểm định Nội địa)'],
          ['Cơ sở được thanh tra', 'Viện Nghiên cứu Robot học Quốc gia (Cách Vũ Hán 37 km)'],
          ['Phân loại bảo mật', bundle.meta.classification],
          [
            'Hạng mục trọng tâm',
            canReadClassified
              ? 'Exoskeleton, Armed Exosuit, Pin Niobium (hậu LTO), Dự án KAN-SEN'
              : 'Exoskeleton, Armed Exosuit, Pin Niobium (hậu LTO), Dự án KAN-SEN [REDACTED · CẤP 3+]',
          ],
        ]
      : dossierId === 'gdr'
      ? [
          ['Hệ thống lập báo cáo', `${bundle.meta.codename} (-An Imperial General Intelligence System-)`],
          ['Trung tâm quyền lực', 'Triều đình Quân chủ Chuyên chế · Kinh đô Nam Kinh'],
          ['Đối tác trọng tâm', 'Cộng hòa Dân chủ Đức (Đức Thống nhất tại Berlin)'],
          ['Phân loại bảo mật', bundle.meta.classification],
          ['Trục thách thức', 'Quá cảnh Tân Liên Xô & Cổ chai Hàng hải Biển Nam'],
        ]
      : dossierId === 'asia'
      ? [
          ['Hệ thống lập báo cáo', `${bundle.meta.codename} (-An Imperial General Intelligence System-)`],
          ['Trung tâm quyền lực', 'Triều đình Quân chủ Chuyên chế · Kinh đô Nam Kinh'],
          ['Phân loại bảo mật', bundle.meta.classification],
          ['Trọng tâm khủng hoảng', 'Nhật Bản & Triều Tiên (tự chủ) rã băng quan hệ với QTCS'],
          ['Trục áp lực QTCS', 'Tân Liên Xô (phía Bắc) · Liên bang Đông Dương (phía Nam)'],
        ]
      : [
          ['Hệ thống lập báo cáo', `${bundle.meta.codename} (-An Imperial General Intelligence System-)`],
          ['Cơ quan ban hành', bundle.meta.authority],
          ['Phân loại bảo mật', bundle.meta.classification],
          ['Thời kỳ / Bối cảnh', bundle.meta.periodCovered],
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

  if (dossierId === 'public') {
    children.push(
      makeSectionKicker('Phụ lục Định chế · Cơ cấu Nhà nước Trung Hoa Đế quốc'),
      makeHeading1('Lãnh đạo Đỉnh, Ngũ Viện, 15 Bộ Cốt lõi, 4 Cấp Hành chính & Cơ quan Đặc biệt'),
      makeHeading2('1. Tầng Lãnh đạo Đỉnh'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            tableHeader: true,
            children: ['Chức vị', 'Xưng hiệu', 'Người giữ chức', 'Thẩm quyền'].map(
              (h) =>
                new TableCell({
                  shading: { type: ShadingType.CLEAR, fill: COLORS.warmBg },
                  margins: { top: 80, bottom: 80, left: 90, right: 90 },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                    bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                    left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                    right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: h, font: FONT_SANS, size: 18, bold: true, color: COLORS.ink }),
                      ],
                    }),
                  ],
                })
            ),
          }),
          ...STATE_LEADERSHIP.map(
            (role) =>
              new TableRow({
                children: [role.title, role.honorific, role.holder, role.mandate].map(
                  (val, idx) =>
                    new TableCell({
                      margins: { top: 70, bottom: 70, left: 90, right: 90 },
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
                              color: idx === 1 ? COLORS.crimson : COLORS.ink,
                            }),
                          ],
                        }),
                      ],
                    })
                ),
              })
          ),
        ],
      }),
      makeHeading2('2. Cơ cấu Ngũ Viện (Five Yuan)'),
      ...FIVE_YUAN_ORGANS.map((yuan) =>
        makeBody(`${yuan.lead} — ${yuan.structure}. ${yuan.mandate}`, {
          boldPrefix: `${yuan.index}. ${yuan.name}: `,
          after: 80,
        })
      ),
      makeHeading2('3. Mười lăm (15) Bộ Cốt lõi'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            tableHeader: true,
            children: ['STT', 'Tên tiếng Việt', 'Tên tiếng Anh', 'Phạm vi quản lý'].map(
              (h) =>
                new TableCell({
                  shading: { type: ShadingType.CLEAR, fill: COLORS.warmBg },
                  margins: { top: 80, bottom: 80, left: 90, right: 90 },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                    bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                    left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                    right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: h, font: FONT_SANS, size: 18, bold: true, color: COLORS.ink }),
                      ],
                    }),
                  ],
                })
            ),
          }),
          ...CORE_MINISTRIES.map(
            (ministry) =>
              new TableRow({
                children: [ministry.index, ministry.viName, ministry.enName, ministry.domain].map(
                  (val, idx) =>
                    new TableCell({
                      margins: { top: 65, bottom: 65, left: 90, right: 90 },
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
                              size: 17,
                              bold: idx === 1,
                              color: idx === 0 ? COLORS.crimson : COLORS.ink,
                            }),
                          ],
                        }),
                      ],
                    })
                ),
              })
          ),
        ],
      }),
      makeHeading2('4. Bốn (4) Cấp Hành chính & Hai (2) Cơ quan Đặc biệt'),
      ...ADMIN_TIERS.map((tier) =>
        makeBullet(`${tier.tier}: ${tier.unit} (${tier.headTitle}) — ${tier.scope}`)
      ),
      ...SPECIAL_AGENCIES.map((agency) =>
        makeCalloutBox(`${agency.name} · ${agency.status}`, agency.mandate)
      )
    );
  }

  if (dossierId === 'blackshores') {
    children.push(
      makeSectionKicker('Phụ lục Tối mật · Giao thức Bóng Tối 4 Lớp, 4 Phân khu Ngầm & Nhật ký Sự cố'),
      makeHeading1('Hạ tầng Bảo mật 4 Lớp, Tổ hợp Ngầm U-01..U-04 & Hồ sơ Sự cố [REDACTED]'),
      makeHeading2('1. Hệ thống Giữ Bí Mật 4 Lớp (Giao thức Bóng Tối)'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            tableHeader: true,
            children: ['Lớp', 'Tên hệ thống', 'Phạm vi / Tầm tác động', 'Cơ chế & Biện pháp kiểm soát'].map(
              (h) =>
                new TableCell({
                  shading: { type: ShadingType.CLEAR, fill: COLORS.warmBg },
                  margins: { top: 80, bottom: 80, left: 90, right: 90 },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                    bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                    left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                    right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: h, font: FONT_SANS, size: 18, bold: true, color: COLORS.ink }),
                      ],
                    }),
                  ],
                })
            ),
          }),
          ...SHADOW_PROTOCOL_LAYERS.map(
            (layer) =>
              new TableRow({
                children: [
                  layer.code,
                  layer.name,
                  layer.range,
                  `${layer.mechanism} ${layer.countermeasure}`,
                ].map(
                  (val, idx) =>
                    new TableCell({
                      margins: { top: 70, bottom: 70, left: 90, right: 90 },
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
                              size: 17,
                              bold: idx === 0 || idx === 1,
                              color: idx === 0 ? COLORS.crimson : COLORS.ink,
                            }),
                          ],
                        }),
                      ],
                    })
                ),
              })
          ),
        ],
      }),
      makeHeading2('2. Bốn (4) Phân khu Khu vực Ngầm (Black Shores Underground Region)'),
      ...UNDERGROUND_SUBSECTORS.map((sub) =>
        makeBody(`${sub.depth} · ${sub.clearance} · Thời điểm: ${sub.redactedTimestamp}. ${sub.functionSummary}`, {
          boldPrefix: `[${sub.code}] ${sub.name}: `,
          after: 80,
        })
      ),
      makeHeading2('3. Nhật ký Sự cố Bảo mật (Ngày tháng [REDACTED])'),
      ...CLASSIFIED_INCIDENTS.map((inc) =>
        makeCalloutBox(
          `${inc.id} · ${inc.redactedDate} · ${inc.perimeter}`,
          `${inc.title}\nPhản ứng Giao thức Bóng Tối: ${inc.response}\nKết cục: ${inc.outcome}`
        )
      )
    );
  }

  if (dossierId === 'spacetrek') {
    children.push(
      makeSectionKicker('Phụ lục Tổ chức · Quỹ Ủy thác Đa phương, 3 Địa điểm Thực địa & Mạch ngầm Đương đại'),
      makeHeading1('Nền tảng Tài chính Đa phương (1970), Hạ tầng Đặc khu Tây An & 3 Mạch ngầm Chiến lược'),
      makeHeading2('1. Bốn (4) Quỹ Ủy thác & Nguồn Tài trợ Sáng lập'),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            tableHeader: true,
            children: ['STT', 'Định chế Tài trợ / Quỹ Ủy thác', 'Trạng thái Hiện tại', 'Vai trò & Giám sát'].map(
              (h) =>
                new TableCell({
                  shading: { type: ShadingType.CLEAR, fill: COLORS.warmBg },
                  margins: { top: 80, bottom: 80, left: 90, right: 90 },
                  borders: {
                    top: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                    bottom: { style: BorderStyle.SINGLE, size: 6, color: COLORS.ink },
                    left: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                    right: { style: BorderStyle.SINGLE, size: 4, color: COLORS.border },
                  },
                  children: [
                    new Paragraph({
                      children: [
                        new TextRun({ text: h, font: FONT_SANS, size: 18, bold: true, color: COLORS.ink }),
                      ],
                    }),
                  ],
                })
            ),
          }),
          ...SPACETREK_ENDOWMENT_TRUSTS.map(
            (trust) =>
              new TableRow({
                children: [
                  trust.index,
                  trust.name,
                  trust.originStatus,
                  `${trust.role} ${trust.governanceNote}`,
                ].map(
                  (val, idx) =>
                    new TableCell({
                      margins: { top: 70, bottom: 70, left: 90, right: 90 },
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
                              size: 17,
                              bold: idx === 0 || idx === 1,
                              color: idx === 0 ? COLORS.crimson : COLORS.ink,
                            }),
                          ],
                        }),
                      ],
                    })
                ),
              })
          ),
        ],
      }),
      makeHeading2('2. Ba (3) Không gian Thực địa Trọng tâm tại Thành phố Học thuật Tây An'),
      ...SPACETREK_FIELD_SITES.map((site) =>
        makeBody(
          `${site.designation} (${site.coordinates}). ${site.caption} ${site.specs
            .map((s) => `${s.label}: ${s.value}`)
            .join(' · ')}.`,
          {
            boldPrefix: `${site.name}: `,
            after: 80,
          }
        )
      ),
      makeHeading2(
        canReadClassified
          ? '3. Ba (3) Mạch ngầm Đương đại · Bản Giải mật Đối chiếu (Cấp 3–4)'
          : '3. Ba (3) Mạch ngầm Đương đại · Bản Công khai (Cấp 1–2 · Phần nhạy cảm [REDACTED])'
      ),
      ...SPACETREK_UNDERCURRENTS.map((item) =>
        makeCalloutBox(
          `${item.code} · ${item.title} (${item.severity})`,
          `${canReadClassified ? item.classifiedSummary : item.publicSummary}\nChỉ dấu theo dõi: ${
            canReadClassified ? item.classifiedSignal : item.publicSignal
          }`
        )
      )
    );
  }

  // Phần I: Đánh giá
  children.push(
    makeSectionKicker(
      dossierId === 'spacetrek'
        ? 'Phần I · Phân tích Hiến chương 1970, Đặc khu Tây An, Hai Trụ cột & Mạch ngầm Đương đại'
        : dossierId === 'blackshores'
        ? 'Phần I · Phân tích Địa lý, Sử liệu, Kiến thiết Hai Tầng & Giao thức Bóng Tối'
        : dossierId === 'public'
        ? 'Phần I · Phân tích Hồ sơ Công khai Quốc gia'
        : 'Phần I · Đánh giá Tình hình Hiện tại'
    ),
    makeHeading1(
      dossierId === 'spacetrek'
        ? 'Thâm Không Liên Hiệp (Spacetrek Collective): Con Đường Thứ Ba, TP Học thuật Tây An & Kỷ nguyên Briscoe'
        : dossierId === 'blackshores'
        ? 'Đặc khu Mật Hắc Hải Ngạn (黑海岸): Stormy Seas 180 Hải lý & Tổ hợp Ngầm Tây Caroline'
        : dossierId === 'public'
        ? 'Ngũ Viện Minh Đình, Kinh tế 49,26T PPP (Gini 27,6 · HDI 0,894) & Kho Vàng 4.161+ Tấn'
        : dossierId === 'wuhan'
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

  // Phần II: Hồ sơ Chủ thể / Hạng mục R&D / Trụ cột Công khai / Trụ cột Hắc Hải Ngạn / Thâm Không Liên Hiệp
  children.push(
    makeHairlineDivider(),
    makeSectionKicker(
      dossierId === 'spacetrek'
        ? 'Phần II · Năm Trụ cột Định chế Thâm Không Liên Hiệp'
        : dossierId === 'blackshores'
        ? 'Phần II · Năm Trụ cột Phân tích Đặc khu Hắc Hải Ngạn'
        : dossierId === 'public'
        ? 'Phần II · Năm Trụ cột Thông tin Công khai Quốc gia'
        : dossierId === 'wuhan'
        ? 'Phần II · Hồ sơ Hạng mục Nghiên cứu & Sản xuất'
        : 'Phần II · Hồ sơ Chủ thể Địa chính trị'
    ),
    makeHeading1(
      dossierId === 'spacetrek'
        ? 'Chi tiết Hiến chương 1970, TP Học thuật Tây An, Viện Thâm Không, Học viện Tinh Cự & Kỷ nguyên Briscoe'
        : dossierId === 'blackshores'
        ? 'Chi tiết Địa lý Stormy Seas, Lịch sử 1698–1965, Tổ hợp Hai Tầng & Phòng vệ 4 Lớp'
        : dossierId === 'public'
        ? 'Chi tiết Định chế, Nhân khẩu, Kinh tế và Bản vị Vàng Hoàng Long Tệ'
        : dossierId === 'wuhan'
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
        dossierId === 'spacetrek'
          ? 'Tác động Chiến lược & Vị thế với Trung Hoa Đế Quốc'
          : dossierId === 'blackshores'
          ? 'Giá trị Chiến lược cho Trung Hoa Đế Quốc'
          : dossierId === 'public'
          ? 'Ý nghĩa Hiến định & Vị thế Quốc tế'
          : dossierId === 'wuhan'
          ? 'Kết luận Triển khai của Hệ thống Amethyst'
          : 'Đòn bẩy của Đế chế Trung Hoa (Nam Kinh)',
        actor.imperialLeverage
      ),
      new Paragraph({ spacing: { after: 100 } })
    );
  }

  // Phần III: Bảng Cân đối
  const tableHeaders =
    dossierId === 'spacetrek'
      ? [
          'Hạng mục Liên Hiệp',
          'Hiện trạng Định chế',
          'Quy mô / Tầm nhìn',
          'Nguồn lực & Đòn bẩy',
          'Biến số / Mạch ngầm',
          'Định hướng Điều phối',
        ]
      : dossierId === 'blackshores'
      ? [
          'Hạng mục Đặc khu',
          'Thông số / Tọa độ',
          'Phạm vi / Cấu trúc',
          'Cơ chế Vận hành',
          'Trạng thái / Rủi ro',
          'Ưu tiên Bảo mật',
        ]
      : dossierId === 'public'
      ? [
          'Hạng mục Công khai',
          'Thông số Chính thức',
          'Chỉ số Quy đổi / Chuẩn hóa',
          'Giá trị Cốt lõi',
          'Trạng thái / Biến số',
          'Định hướng Công báo',
        ]
      : dossierId === 'wuhan'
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
      dossierId === 'spacetrek'
        ? 'Bảng Đối chiếu Năng lực, Quỹ Ủy thác & Mạch ngầm Thâm Không Liên Hiệp (1970–2023)'
        : dossierId === 'blackshores'
        ? 'Bảng Kiểm toán Địa vật lý, Kiến thiết Hai Tầng & Giao thức Bóng Tối [REDACTED]'
        : dossierId === 'public'
        ? 'Bảng Tổng hợp Chỉ số Công khai Trung Hoa Đế quốc (Chinese Empire)'
        : dossierId === 'wuhan'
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
    makeHeading1(
      dossierId === 'spacetrek'
        ? 'Khuyến cáo Bảo toàn Tính Trung lập Tây An, Giữ Chân Nhân tài Tinh Cự & Điều phối Kỷ nguyên Briscoe'
        : dossierId === 'blackshores'
        ? 'Khuyến cáo Bảo toàn Vỏ bọc 1952, Tối ưu Giao thức Bóng Tối & Hạ tầng Ngầm U-01..U-04'
        : dossierId === 'public'
        ? 'Khuyến cáo Điều phối Ngũ Viện, Đệm Vàng +15% & Nâng HDI Vượt 0,910'
        : 'Lộ trình Hành động Chiến lược cho Triều đình Nam Kinh'
    )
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
  if (activePosture) {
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
                    text:
                      dossierId === 'spacetrek'
                        ? `AMETHYST GIS  ·  ${bundle.meta.documentRef}  ·  THÂM KHÔNG LIÊN HIỆP (SPACETREK COLLECTIVE)`
                        : dossierId === 'blackshores'
                        ? `AMETHYST GIS  ·  ${bundle.meta.documentRef}  ·  HẮC HẢI NGẠN (黑海岸)`
                        : dossierId === 'public'
                        ? `AMETHYST GIS  ·  ${bundle.meta.documentRef}  ·  MINH ĐÌNH · CHINESE EMPIRE`
                        : `AMETHYST GENERAL INTELLIGENCE SYSTEM  ·  ${bundle.meta.documentRef}  ·  TRIỀU ĐÌNH NAM KINH`,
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
  dossierOrId: DossierId | ManagedDossier,
  selectedPostureId: StrategicPosture['id'],
  accessLevel = 1
): string {
  const dossierId = typeof dossierOrId === 'string' ? dossierOrId : dossierOrId.id;
  const rawBundle = getDossierBundle(dossierOrId);
  const bundle =
    dossierId === 'spacetrek'
      ? applySpacetrekClearanceFilter(rawBundle, accessLevel)
      : dossierId === 'wuhan'
      ? applyWuhanClearanceFilter(rawBundle, accessLevel)
      : rawBundle;
  const canReadClassified = accessLevel >= 3;
  const activePosture =
    bundle.postures.find((p) => p.id === selectedPostureId) ?? bundle.postures[0];

  const lines: string[] = [
    `# ${bundle.meta.title}`,
    '',
    `> **Hệ thống:** Amethyst General Intelligence System (*-An Imperial General Intelligence System-*)`,
    `> **Hồ sơ:** \`${bundle.meta.documentRef}\` · **Cơ quan:** ${bundle.meta.authority} · **Bối cảnh:** ${bundle.meta.periodCovered}`,
    `> **Phân loại:** ${bundle.meta.classification}`,
    '',
    ...(dossierId === 'spacetrek'
      ? [
          '## Phụ lục Tổ chức: Quỹ Ủy thác Đa phương (1970), 3 Địa điểm Thực địa Tây An & Mạch ngầm Đương đại',
          '',
          '### 1. Bốn (4) Quỹ Ủy thác & Nguồn Tài trợ Sáng lập',
          '',
          '| STT | Định chế / Quỹ Ủy thác | Trạng thái Hiện tại | Vai trò & Giám sát |',
          '| :--- | :--- | :--- | :--- |',
          ...SPACETREK_ENDOWMENT_TRUSTS.map(
            (t) => `| **${t.index}** | **${t.name}** | ${t.originStatus} | ${t.role} ${t.governanceNote} |`
          ),
          '',
          '### 2. Ba (3) Không gian Thực địa Trọng tâm tại Thành phố Học thuật Tây An',
          '',
          ...SPACETREK_FIELD_SITES.map(
            (site) =>
              `- **${site.name}** (*${site.designation} · ${site.coordinates}*): ${site.caption}`
          ),
          '',
          canReadClassified
            ? '### 3. Ba (3) Mạch ngầm Đương đại (Bản Giải mật Đối chiếu Cấp 3–4)'
            : '### 3. Ba (3) Mạch ngầm Đương đại (Bản Công khai Cấp 1–2 · Phần nhạy cảm [REDACTED])',
          '',
          ...SPACETREK_UNDERCURRENTS.flatMap((u) => [
            `- **${u.code} · ${u.title}** (*${u.severity}*)`,
            `  - ${canReadClassified ? u.classifiedSummary : u.publicSummary}`,
            `  - *Chỉ dấu:* ${canReadClassified ? u.classifiedSignal : u.publicSignal}`,
          ]),
          '',
        ]
      : dossierId === 'blackshores'
      ? [
          '## Phụ lục Tối mật: Giao thức Bóng Tối 4 Lớp, 4 Phân khu Ngầm & Nhật ký Sự cố [REDACTED]',
          '',
          '### 1. Hệ thống Giữ Bí Mật 4 Lớp (Giao thức Bóng Tối)',
          '',
          '| Lớp | Tên hệ thống | Phạm vi | Cơ chế & Biện pháp kiểm soát |',
          '| :--- | :--- | :--- | :--- |',
          ...SHADOW_PROTOCOL_LAYERS.map(
            (l) => `| **${l.code}** | **${l.name}** | ${l.range} | ${l.mechanism} ${l.countermeasure} |`
          ),
          '',
          '### 2. Bốn (4) Phân khu Khu vực Ngầm (Black Shores Underground Region)',
          '',
          ...UNDERGROUND_SUBSECTORS.map(
            (s) =>
              `- **[${s.code}] ${s.name}** (*${s.depth} · ${s.clearance} · Thời điểm: ${s.redactedTimestamp}*): ${s.functionSummary}`
          ),
          '',
          '### 3. Nhật ký Sự cố Bảo mật (Ngày tháng bị che mật)',
          '',
          ...CLASSIFIED_INCIDENTS.flatMap((inc) => [
            `- **${inc.id} · ${inc.redactedDate} · ${inc.perimeter}** — **${inc.title}**`,
            `  - *Phản ứng Giao thức Bóng Tối:* ${inc.response}`,
            `  - *Kết cục:* ${inc.outcome}`,
          ]),
          '',
        ]
      : dossierId === 'public'
      ? [
          '## Bảng Thông số Công khai Chính thức',
          '',
          '| Hạng mục | Thông số Chính thức | Ghi chú |',
          '| :--- | :--- | :--- |',
          ...PUBLIC_FACT_SHEET.map((item) => `| **${item.label}** | ${item.value} | ${item.subtext} |`),
          '',
          '## Cơ cấu Nhà nước: Lãnh đạo Đỉnh, Ngũ Viện, 15 Bộ, 4 Cấp Hành chính & Cơ quan Đặc biệt',
          '',
          '### Tầng Lãnh đạo Đỉnh',
          '',
          '| Chức vị | Xưng hiệu | Người giữ chức | Thẩm quyền |',
          '| :--- | :--- | :--- | :--- |',
          ...STATE_LEADERSHIP.map(
            (r) => `| **${r.title}** | ${r.honorific} | ${r.holder} | ${r.mandate} |`
          ),
          '',
          '### Ngũ Viện (Five Yuan)',
          '',
          ...FIVE_YUAN_ORGANS.map(
            (y) => `- **${y.index}. ${y.name}** (*${y.lead}*): ${y.structure}. ${y.mandate}`
          ),
          '',
          '### Mười lăm (15) Bộ Cốt lõi',
          '',
          '| STT | Bộ (Tiếng Việt) | Bộ (Tiếng Anh) | Lĩnh vực |',
          '| :--- | :--- | :--- | :--- |',
          ...CORE_MINISTRIES.map(
            (m) => `| ${m.index} | **${m.viName}** | ${m.enName} | ${m.domain} |`
          ),
          '',
          '### 4 Cấp Hành chính & 2 Cơ quan Đặc biệt',
          '',
          ...ADMIN_TIERS.map((t) => `- **${t.tier}:** ${t.unit} (${t.headTitle}) — ${t.scope}`),
          ...SPECIAL_AGENCIES.map((a) => `- **${a.name}** (*${a.status}*): ${a.mandate}`),
          '',
        ]
      : []),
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
    dossierId === 'spacetrek'
      ? '## Phần II. Năm Trụ cột Định chế Thâm Không Liên Hiệp'
      : dossierId === 'blackshores'
      ? '## Phần II. Năm Trụ cột Phân tích Đặc khu Hắc Hải Ngạn'
      : dossierId === 'public'
      ? '## Phần II. Năm Trụ cột Thông tin Công khai Quốc gia'
      : dossierId === 'wuhan'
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
    lines.push(
      '',
      `> **${
        dossierId === 'spacetrek'
          ? 'Tác động Chiến lược & Vị thế với Trung Hoa Đế Quốc'
          : dossierId === 'blackshores'
          ? 'Giá trị Chiến lược cho Trung Hoa Đế Quốc'
          : dossierId === 'public'
          ? 'Ý nghĩa Hiến định & Vị thế Quốc tế'
          : 'Đòn bẩy của Đế chế Trung Hoa'
      }:** ${actor.imperialLeverage}`,
      ''
    );
  }

  const mdTableHeader =
    dossierId === 'spacetrek'
      ? '| Hạng mục Liên Hiệp | Hiện trạng Định chế | Quy mô / Tầm nhìn | Nguồn lực & Đòn bẩy | Biến số / Mạch ngầm | Định hướng Điều phối |'
      : dossierId === 'blackshores'
      ? '| Hạng mục Đặc khu | Thông số / Tọa độ | Phạm vi / Cấu trúc | Cơ chế Vận hành | Trạng thái / Rủi ro | Ưu tiên Bảo mật |'
      : dossierId === 'public'
      ? '| Hạng mục Công khai | Thông số Chính thức | Chỉ số Quy đổi / Chuẩn hóa | Giá trị Cốt lõi | Trạng thái / Biến số | Định hướng Công báo |'
      : dossierId === 'wuhan'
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

  if (activePosture) {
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
  }

  return lines.join('\n');
}

export function exportToMarkdown(
  dossierOrId: DossierId | ManagedDossier,
  selectedPostureId: StrategicPosture['id'],
  accessLevel = 1
): void {
  const bundle = getDossierBundle(dossierOrId);
  const text = buildMarkdownText(dossierOrId, selectedPostureId, accessLevel);
  const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
  triggerDownload(blob, `${bundle.fileBase}.md`);
}
