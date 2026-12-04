import { fileURLToPath } from 'node:url';

// Directorio de datos locales en la raíz del repositorio, a partir de la URL de src/local/start.ts.
export function localDataDir(
  startUrl: string | URL,
  windows = process.platform === 'win32',
): string {
  return fileURLToPath(new URL('../../../.local-data', startUrl), { windows });
}
