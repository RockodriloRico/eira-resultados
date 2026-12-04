import { describe, expect, it } from 'vitest';
import { isEntryPoint } from '../scripts/entryPoint.ts';

const WIN_URL = 'file:///D:/Dev/eira-resultados-main/infrastructure/scripts/local-tables.ts';
const WIN_ARGV = 'D:\\Dev\\eira-resultados-main\\infrastructure\\scripts\\local-tables.ts';

describe('isEntryPoint', () => {
  it('Windows: reconoce el script ejecutado con node', () => {
    expect(isEntryPoint(WIN_URL, WIN_ARGV, true)).toBe(true);
    // La comparación anterior con `file://${argv[1]}` nunca coincidía en Windows.
    expect(`file://${WIN_ARGV}`).not.toBe(WIN_URL);
  });

  it('POSIX, rutas con espacios y otros scripts', () => {
    expect(
      isEntryPoint(
        'file:///home/u/eira/infrastructure/scripts/local-tables.ts',
        '/home/u/eira/infrastructure/scripts/local-tables.ts',
        false,
      ),
    ).toBe(true);
    expect(
      isEntryPoint(
        'file:///home/u/mis%20proyectos/local-tables.ts',
        '/home/u/mis proyectos/local-tables.ts',
        false,
      ),
    ).toBe(true);
    expect(
      isEntryPoint(
        WIN_URL,
        'D:\\Dev\\eira-resultados-main\\node_modules\\vitest\\vitest.mjs',
        true,
      ),
    ).toBe(false);
    expect(isEntryPoint(WIN_URL, undefined, true)).toBe(false);
  });
});
