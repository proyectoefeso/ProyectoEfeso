// Agrega la base del sitio a las rutas internas ("/uploads/x.jpg" -> "/ProyectoEfeso/uploads/x.jpg").
export function u(ruta: string | undefined | null): string {
  if (!ruta) return '';
  if (!ruta.startsWith('/') || ruta.startsWith('//')) return ruta;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return ruta.startsWith(base + '/') ? ruta : base + ruta;
}

const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const MESES_LARGOS = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];

function partes(f: string) {
  const [a, m, d] = f.split('-').map(Number);
  return { a, m, d, dia: new Date(Date.UTC(a, m - 1, d)).getUTCDay() };
}

// "sáb 14 feb" o "14 feb al 16 feb"
export function fechaCorta(fecha: string, hasta?: string): string {
  const p = partes(fecha);
  if (hasta && hasta > fecha) {
    const h = partes(hasta);
    return `${p.d} ${MESES[p.m - 1]} al ${h.d} ${MESES[h.m - 1]}`;
  }
  return `${DIAS[p.dia]} ${p.d} ${MESES[p.m - 1]}`;
}

// "14 de febrero de 2027"
export function fechaLarga(fecha: string): string {
  const p = partes(fecha);
  return `${p.d} de ${MESES_LARGOS[p.m - 1]} de ${p.a}`;
}

export function idYoutube(link: string): string {
  const m = /(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/.exec(link || '');
  return m ? m[1] : '';
}

export const ESTRELLA = '0,-474 19.5,-62.5 54.5,-132.5 30,-58.5 334.5,-335 58,-30 131.5,-55 62.5,-19.5 474,0 62.5,19.5 132.5,54.5 58.5,30 335,334.5 30,58 55,131.5 19.5,62.5 0,474 -19.5,62.5 -54.5,132.5 -30,58.5 -334.5,335 -58,30 -131.5,55 -62.5,19.5 -474,0 -62.5,-19.5 -132.5,-54.5 -58.5,-30 -335,-334.5 -30,-58 -55,-131.5 -19.5,-62.5';
