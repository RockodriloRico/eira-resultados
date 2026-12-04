import path from 'node:path';
import { fileURLToPath } from 'node:url';

// fileURLToPath en lugar de URL.pathname: en Windows pathname da "/D:/..." y la ruta acaba en "D:\D:\...".
export function backendBuildPaths(scriptUrl: string | URL, windows = process.platform === 'win32') {
  const { join } = windows ? path.win32 : path.posix;
  const root = fileURLToPath(new URL('..', scriptUrl), { windows });
  return { root, handlersDir: join(root, 'src', 'handlers'), outdir: join(root, 'dist') };
}
