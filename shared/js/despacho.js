// Datos públicos del despacho: se usan en encabezados, portada y pie de los PDF.
// Edita aquí teléfono, correo y web. Nunca pongas claves de API ni datos de clientes.

export const DESPACHO = {
  nombre: 'Keyce Edificación',
  corto: 'KEYCE',
  lema: 'Casas y edificaciones',
  ciudad: 'Querétaro, Qro.',
  telefono: '', // p. ej. '442 000 0000'
  correo: '',   // p. ej. 'contacto@keyce.com.mx'
  web: '',      // p. ej. 'keyce.com.mx'
};

/** Línea de contacto para el pie de los PDF (solo los datos capturados). */
export function contactoPie() {
  return [DESPACHO.nombre, DESPACHO.telefono && `Tel. ${DESPACHO.telefono}`, DESPACHO.correo, DESPACHO.web]
    .filter(Boolean).join(' · ');
}
