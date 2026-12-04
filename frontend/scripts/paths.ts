import path from 'node:path';
import { fileURLToPath } from 'node:url';

// fileURLToPath en lugar de URL.pathname: en Windows pathname da "/D:/..." y la ruta acaba en "D:\D:\...".
export function distDir(scriptUrl: string | URL, windows = process.platform === 'win32'): string {
  return fileURLToPath(new URL('../dist/', scriptUrl), { windows });
}

// Nombre relativo a dist con "/" en cualquier sistema (p. ej. "assets/index.js").
export function distEntryName(
  dist: string,
  file: string,
  windows = process.platform === 'win32',
): string {
  const p = windows ? path.win32 : path.posix;
  return p.relative(dist, file).split(p.sep).join('/');
}
