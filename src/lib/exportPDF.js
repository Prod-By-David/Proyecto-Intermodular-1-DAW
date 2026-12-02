import { jsPDF } from "jspdf";
import { format } from "date-fns";
import { es } from "date-fns/locale";
import { IMAGES } from "@/config/site";

const LOGO_URL = IMAGES.logo;

const ACTIVITY_LABELS = {
  funcional: "Funcional",
};

const COLOR_LIME = [204, 253, 50];
const COLOR_BLACK = [0, 0, 0];
const COLOR_DARK = [13, 13, 13];
const COLOR_GRAY = [80, 80, 80];
const COLOR_LIGHT_ROW = [20, 20, 20];

function formatDate(dateStr) {
  if (!dateStr) return "—";
  try {
    return format(new Date(dateStr), "dd MMM yyyy", { locale: es });
  } catch {
    return "—";
  }
}

async function loadLogoBase64(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const blob = await res.blob();
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export async function exportToPDF(data, title, filename) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 14;

  // ── Background ──
  doc.setFillColor(...COLOR_BLACK);
  doc.rect(0, 0, pageW, pageH, "F");

  // ── Logo ──
  const logoBase64 = await loadLogoBase64(LOGO_URL);
  if (logoBase64) {
    doc.addImage(logoBase64, "PNG", margin, 8, 14, 14);
  }

  // ── Header brand text ──
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.setTextColor(...COLOR_LIME);
  doc.text("ONE WOUND ONE VICTORY", margin + 18, 16);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(...COLOR_GRAY);
  doc.text("CLUB DEPORTIVO ELEMENTAL · San Martín de Valdeiglesias, Madrid", margin + 18, 21);

  // ── Title ──
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.setTextColor(...COLOR_LIME);
  doc.text(title.toUpperCase(), margin, 34);

  // ── Lime divider line ──
  doc.setDrawColor(...COLOR_LIME);
  doc.setLineWidth(0.4);
  doc.line(margin, 37, pageW - margin, 37);

  // ── Table config ──
  const colWidths = [50, 50, 36, 36, 80, 36];
  const headers = ["Nombre", "Apellidos", "Teléfono", "Actividad", "Mensaje", "Fecha"];
  const colX = [];
  let cx = margin;
  for (const w of colWidths) { colX.push(cx); cx += w; }

  const rowH = 8;
  let y = 42;

  // ── Table header ──
  doc.setFillColor(...COLOR_LIME);
  doc.rect(margin, y, pageW - margin * 2, rowH, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.5);
  doc.setTextColor(...COLOR_BLACK);
  headers.forEach((h, i) => {
    doc.text(h.toUpperCase(), colX[i] + 2, y + 5.5);
  });
  y += rowH;

  // ── Rows ──
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);

  data.forEach((row, idx) => {
    if (y + rowH > pageH - 18) {
      doc.addPage();
      doc.setFillColor(...COLOR_BLACK);
      doc.rect(0, 0, pageW, pageH, "F");
      y = 14;
      // repeat header
      doc.setFillColor(...COLOR_LIME);
      doc.rect(margin, y, pageW - margin * 2, rowH, "F");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(7.5);
      doc.setTextColor(...COLOR_BLACK);
      headers.forEach((h, i) => doc.text(h.toUpperCase(), colX[i] + 2, y + 5.5));
      y += rowH;
      doc.setFont("helvetica", "normal");
    }

    // alternating row bg
    if (idx % 2 === 0) {
      doc.setFillColor(...COLOR_LIGHT_ROW);
      doc.rect(margin, y, pageW - margin * 2, rowH, "F");
    }

    doc.setTextColor(...COLOR_LIME);
    const cells = [
      row.nombre || "",
      row.apellidos || "",
      row.telefono || "",
      ACTIVITY_LABELS[row.actividad] || row.actividad || "",
      row.mensaje || "—",
      formatDate(row.created_date),
    ];
    cells.forEach((cell, i) => {
      const maxW = colWidths[i] - 4;
      const text = doc.splitTextToSize(String(cell), maxW)[0] || "";
      doc.text(text, colX[i] + 2, y + 5.5);
    });
    y += rowH;
  });

  // ── Bottom border line ──
  doc.setDrawColor(...COLOR_LIME);
  doc.setLineWidth(0.3);
  doc.line(margin, y + 2, pageW - margin, y + 2);

  // ── Footer ──
  const totalPages = doc.internal.getNumberOfPages();
  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setFillColor(...COLOR_BLACK);
    doc.rect(0, pageH - 10, pageW, 10, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(...COLOR_GRAY);
    doc.text(
      `Exportado el ${format(new Date(), "dd/MM/yyyy HH:mm")} · One Wound One Victory`,
      margin,
      pageH - 4
    );
    doc.text(`Página ${p} / ${totalPages}`, pageW - margin, pageH - 4, { align: "right" });
  }

  doc.save(filename);
}