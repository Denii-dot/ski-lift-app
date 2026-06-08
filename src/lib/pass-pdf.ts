import { PDFDocument, rgb, type PDFFont, type PDFPage } from "pdf-lib";
import type { Pass } from "@/types/client";
import {
  downloadPdfBlob,
  loadPdfFonts,
  wrapPdfText,
} from "@/lib/pdf-utils";

export interface PassPdfLabels {
  title: string;
  subtitle: string;
  holderLabel: string;
  passIdLabel: string;
  typeLabel: string;
  typeValue: string;
  statusLabel: string;
  statusValue: string;
  validFromLabel: string;
  validUntilLabel: string;
  ridesUsedLabel: string;
  footer: string;
}

const PAGE_WIDTH = 420;
const PAGE_HEIGHT = 320;
const MARGIN = 24;

function drawField(
  page: PDFPage,
  regular: PDFFont,
  bold: PDFFont,
  x: number,
  topY: number,
  label: string,
  value: string
) {
  page.drawText(label, {
    x,
    y: topY,
    size: 9,
    font: regular,
    color: rgb(0.45, 0.48, 0.52),
  });
  page.drawText(value, {
    x,
    y: topY - 16,
    size: 12,
    font: bold,
    color: rgb(0.12, 0.16, 0.22),
  });
}

export async function downloadPassPdf(
  pass: Pass,
  holderName: string,
  labels: PassPdfLabels
) {
  const pdfDoc = await PDFDocument.create();
  const { regular, bold } = await loadPdfFonts(pdfDoc);
  const page = pdfDoc.addPage([PAGE_WIDTH, PAGE_HEIGHT]);

  const headerBottom = PAGE_HEIGHT - 78;
  const footerTop = 38;

  // Header
  page.drawRectangle({
    x: 0,
    y: headerBottom,
    width: PAGE_WIDTH,
    height: 78,
    color: rgb(0.15, 0.39, 0.92),
  });
  page.drawRectangle({
    x: PAGE_WIDTH * 0.52,
    y: headerBottom,
    width: PAGE_WIDTH * 0.48,
    height: 78,
    color: rgb(0.05, 0.65, 0.58),
  });

  page.drawText(labels.title, {
    x: MARGIN,
    y: PAGE_HEIGHT - 30,
    size: 20,
    font: bold,
    color: rgb(1, 1, 1),
  });
  page.drawText(labels.subtitle, {
    x: MARGIN,
    y: PAGE_HEIGHT - 48,
    size: 9,
    font: regular,
    color: rgb(0.88, 0.94, 1),
  });

  const passIdWidth = bold.widthOfTextAtSize(pass.id, 13);
  page.drawRectangle({
    x: PAGE_WIDTH - passIdWidth - 36,
    y: PAGE_HEIGHT - 56,
    width: passIdWidth + 20,
    height: 26,
    color: rgb(1, 1, 1),
    opacity: 0.2,
  });
  page.drawText(pass.id, {
    x: PAGE_WIDTH - passIdWidth - 26,
    y: PAGE_HEIGHT - 50,
    size: 13,
    font: bold,
    color: rgb(1, 1, 1),
  });

  // Main card
  page.drawRectangle({
    x: MARGIN - 4,
    y: footerTop + 8,
    width: PAGE_WIDTH - (MARGIN - 4) * 2,
    height: headerBottom - footerTop - 16,
    color: rgb(0.98, 0.99, 1),
    borderColor: rgb(0.86, 0.89, 0.92),
    borderWidth: 1,
  });

  // Holder
  const holderTop = headerBottom - 24;
  page.drawRectangle({
    x: MARGIN,
    y: holderTop - 40,
    width: PAGE_WIDTH - MARGIN * 2,
    height: 40,
    color: rgb(0.93, 0.96, 1),
    borderColor: rgb(0.82, 0.88, 0.96),
    borderWidth: 1,
  });
  page.drawText(labels.holderLabel, {
    x: MARGIN + 12,
    y: holderTop - 14,
    size: 9,
    font: regular,
    color: rgb(0.45, 0.48, 0.52),
  });
  page.drawText(holderName, {
    x: MARGIN + 12,
    y: holderTop - 32,
    size: 15,
    font: bold,
    color: rgb(0.1, 0.14, 0.2),
  });

  // Details — 2 columns, 3 rows, fixed spacing
  const col1 = MARGIN + 12;
  const col2 = PAGE_WIDTH / 2 + 8;
  let rowTop = holderTop - 56;
  const rowGap = 42;

  drawField(page, regular, bold, col1, rowTop, labels.typeLabel, labels.typeValue);
  drawField(page, regular, bold, col2, rowTop, labels.statusLabel, labels.statusValue);

  rowTop -= rowGap;
  drawField(page, regular, bold, col1, rowTop, labels.validFromLabel, pass.purchaseDate);
  drawField(page, regular, bold, col2, rowTop, labels.validUntilLabel, pass.validUntil);

  rowTop -= rowGap;
  drawField(
    page,
    regular,
    bold,
    col1,
    rowTop,
    labels.ridesUsedLabel,
    String(pass.ridesUsed)
  );

  // Footer — separate zone, wrapped text
  page.drawLine({
    start: { x: MARGIN, y: footerTop + 4 },
    end: { x: PAGE_WIDTH - MARGIN, y: footerTop + 4 },
    thickness: 0.5,
    color: rgb(0.82, 0.86, 0.9),
  });

  const footerLines = wrapPdfText(
    labels.footer,
    regular,
    8,
    PAGE_WIDTH - MARGIN * 2
  );
  let footerY = footerTop - 10;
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
  downloadPdfBlob(bytes, `karnet-${pass.id}.pdf`);
}
