import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { RideScheduleData } from "@/types/client";
import {
  downloadPdfBlob,
  loadPdfFonts,
  truncatePdfText,
  wrapPdfText,
} from "@/lib/pdf-utils";

export interface SchedulePdfRow {
  name: string;
  type: string;
  status: string;
  openTime: string;
  closeTime: string;
  waitTime: string;
  capacity: string;
}

export interface SchedulePdfLabels {
  title: string;
  subtitle: string;
  dateLabel: string;
  scheduleDate: string;
  columns: {
    rideName: string;
    type: string;
    status: string;
    openTime: string;
    closeTime: string;
    waitTime: string;
    capacity: string;
  };
  summary: {
    operating: string;
    maintenance: string;
    closed: string;
  };
  footer: string;
}

const PAGE_WIDTH = 842;
const PAGE_HEIGHT = 595;
const MARGIN = 32;
const FOOTER_TOP = 36;
const ROW_HEIGHT = 22;

const COL_WIDTHS = [155, 95, 78, 68, 68, 82, 95];

function drawHeader(
  page: PDFPage,
  regular: PDFFont,
  bold: PDFFont,
  labels: SchedulePdfLabels
) {
  const headerBottom = PAGE_HEIGHT - 72;

  page.drawRectangle({
    x: 0,
    y: headerBottom,
    width: PAGE_WIDTH,
    height: 72,
    color: rgb(0.15, 0.39, 0.92),
  });
  page.drawRectangle({
    x: PAGE_WIDTH * 0.55,
    y: headerBottom,
    width: PAGE_WIDTH * 0.45,
    height: 72,
    color: rgb(0.05, 0.65, 0.58),
  });

  page.drawText(labels.title, {
    x: MARGIN,
    y: PAGE_HEIGHT - 28,
    size: 20,
    font: bold,
    color: rgb(1, 1, 1),
  });
  page.drawText(labels.subtitle, {
    x: MARGIN,
    y: PAGE_HEIGHT - 44,
    size: 9,
    font: regular,
    color: rgb(0.88, 0.94, 1),
  });

  const dateText = `${labels.dateLabel}: ${labels.scheduleDate}`;
  page.drawText(dateText, {
    x: MARGIN,
    y: PAGE_HEIGHT - 58,
    size: 10,
    font: bold,
    color: rgb(1, 1, 1),
  });
}

function drawSummary(
  page: PDFPage,
  regular: PDFFont,
  bold: PDFFont,
  labels: SchedulePdfLabels,
  summary: RideScheduleData["summary"],
  topY: number
) {
  const items = [
    { label: labels.summary.operating, value: summary.operational, color: rgb(0.12, 0.55, 0.32) },
    { label: labels.summary.maintenance, value: summary.maintenance, color: rgb(0.78, 0.55, 0.08) },
    { label: labels.summary.closed, value: summary.closed, color: rgb(0.78, 0.22, 0.18) },
  ];

  const cardWidth = (PAGE_WIDTH - MARGIN * 2 - 24) / 3;
  items.forEach((item, index) => {
    const x = MARGIN + index * (cardWidth + 12);
    page.drawRectangle({
      x,
      y: topY - 42,
      width: cardWidth,
      height: 42,
      color: rgb(0.97, 0.98, 0.99),
      borderColor: rgb(0.86, 0.89, 0.92),
      borderWidth: 1,
    });
    page.drawText(String(item.value), {
      x: x + 12,
      y: topY - 18,
      size: 16,
      font: bold,
      color: item.color,
    });
    page.drawText(item.label, {
      x: x + 12,
      y: topY - 34,
      size: 8,
      font: regular,
      color: rgb(0.45, 0.48, 0.52),
    });
  });
}

function drawTable(
  page: PDFPage,
  regular: PDFFont,
  bold: PDFFont,
  labels: SchedulePdfLabels,
  rows: SchedulePdfRow[],
  topY: number
) {
  const headers = [
    labels.columns.rideName,
    labels.columns.type,
    labels.columns.status,
    labels.columns.openTime,
    labels.columns.closeTime,
    labels.columns.waitTime,
    labels.columns.capacity,
  ];

  let y = topY;
  let x = MARGIN;

  page.drawRectangle({
    x: MARGIN,
    y: y - ROW_HEIGHT,
    width: PAGE_WIDTH - MARGIN * 2,
    height: ROW_HEIGHT,
    color: rgb(0.93, 0.96, 1),
  });

  headers.forEach((header, index) => {
    page.drawText(truncatePdfText(header, bold, 8, COL_WIDTHS[index] - 8), {
      x: x + 6,
      y: y - 14,
      size: 8,
      font: bold,
      color: rgb(0.2, 0.28, 0.38),
    });
    x += COL_WIDTHS[index];
  });

  y -= ROW_HEIGHT;

  rows.forEach((row, rowIndex) => {
    const values = [
      row.name,
      row.type,
      row.status,
      row.openTime,
      row.closeTime,
      row.waitTime,
      row.capacity,
    ];

    if (rowIndex % 2 === 0) {
      page.drawRectangle({
        x: MARGIN,
        y: y - ROW_HEIGHT,
        width: PAGE_WIDTH - MARGIN * 2,
        height: ROW_HEIGHT,
        color: rgb(0.99, 0.99, 1),
      });
    }

    x = MARGIN;
    values.forEach((value, colIndex) => {
      page.drawText(
        truncatePdfText(value, regular, 9, COL_WIDTHS[colIndex] - 8),
        {
          x: x + 6,
          y: y - 14,
          size: 9,
          font: colIndex === 0 ? bold : regular,
          color: rgb(0.12, 0.16, 0.22),
        }
      );
      x += COL_WIDTHS[colIndex];
    });

    y -= ROW_HEIGHT;
  });

  page.drawRectangle({
    x: MARGIN,
    y: y,
    width: PAGE_WIDTH - MARGIN * 2,
    height: topY - y,
    borderColor: rgb(0.86, 0.89, 0.92),
    borderWidth: 1,
  });
}

export async function downloadRideSchedulePdf(
  data: RideScheduleData,
  rows: SchedulePdfRow[],
  labels: SchedulePdfLabels
) {
  const pdfDoc = await PDFDocument.create();
  const { regular, bold } = await loadPdfFonts(pdfDoc);
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);

  drawHeader(page, regular, bold, labels);

  const summaryTop = PAGE_HEIGHT - 92;
  drawSummary(page, regular, bold, labels, data.summary, summaryTop);

  const tableTop = summaryTop - 58;
  drawTable(page, regular, bold, labels, rows, tableTop);

  page.drawLine({
    start: { x: MARGIN, y: FOOTER_TOP + 6 },
    end: { x: PAGE_WIDTH - MARGIN, y: FOOTER_TOP + 6 },
    thickness: 0.5,
    color: rgb(0.82, 0.86, 0.9),
  });

  const footerLines = wrapPdfText(
    labels.footer,
    regular,
    8,
    PAGE_WIDTH - MARGIN * 2
  );
  let footerY = FOOTER_TOP - 8;
  for (const line of footerLines) {
    page.drawText(line, {
      x: MARGIN,
      y: footerY,
      size: 8,
      font: regular,
      color: rgb(0.55, 0.58, 0.62),
    });
    footerY -= 11;
  }

  const bytes = await pdfDoc.save();
  downloadPdfBlob(bytes, "harmonogram-tras.pdf");
}
