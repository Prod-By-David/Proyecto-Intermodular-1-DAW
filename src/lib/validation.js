/**
 * Validación y saneado de datos de formularios y exportaciones.
 *
 * IMPORTANTE: esto reduce basura y ataques desde el navegador, pero un atacante
 * puede saltarse el front y llamar a la API directamente. La validación definitiva
 * debe repetirse en el servidor (ver SECURITY.md).
 */

export const LIMITS = {
  nombre: 60,
  apellidos: 100,
  telefono: 15,
  mensaje: 500,
};

// Caracteres de control (salvo \n y \t en textos multilínea)
const CONTROL_SINGLE = /[\u0000-\u001F\u007F]/g;
const CONTROL_MULTI = /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g;
// Zero-width y marcas bidireccionales: sirven para ocultar texto o suplantar nombres
const INVISIBLE = /[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;

/** Normaliza y limpia texto libre introducido por el usuario. */
export function cleanText(value, max, { multiline = false } = {}) {
  let text = String(value ?? "").normalize("NFC");
  text = text.replace(multiline ? CONTROL_MULTI : CONTROL_SINGLE, " ").replace(INVISIBLE, "");
  text = multiline
    ? text.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n")
    : text.replace(/\s+/g, " ");
  return text.trim().slice(0, max);
}

export const isValidName = (value) => cleanText(value, LIMITS.apellidos).length >= 2;
export const isValidPhone = (value) => /^[0-9]{9,15}$/.test(value);

/**
 * Protección contra CSV/Formula Injection (OWASP).
 * Si una celda empieza por = + - @ (o tab / retorno de carro), Excel y LibreOffice
 * la ejecutan como fórmula al abrir el CSV. Los datos vienen de un formulario
 * público, así que cualquiera puede intentar plantar =HYPERLINK(...) para el admin.
 */
export function csvSafe(value) {
  const text = String(value ?? "");
  return /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
}
