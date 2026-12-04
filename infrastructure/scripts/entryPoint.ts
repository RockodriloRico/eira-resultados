import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Indica si el módulo se ejecuta directamente con `node <script>`, también en Windows.
export function isEntryPoint(
  moduleUrl: string,
  argv1: string | undefined = process.argv[1],
  windows = process.platform === 'win32',
): boolean {
  if (!argv1) return false;
  const p = windows ? path.win32 : path.posix;
  return fileURLToPath(moduleUrl, { windows }) === p.resolve(argv1);
}
