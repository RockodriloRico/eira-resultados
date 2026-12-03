// @vitest-environment node
import { describe, expect, it } from 'vitest';
import { distDir, distEntryName } from '../scripts/paths.ts';

const WIN_VERIFY = 'file:///D:/Dev/eira-resultados-main/frontend/scripts/verify-dist.ts';

describe('rutas de verify-dist', () => {
  it('Windows: dist con una sola unidad', () => {
    expect(distDir(WIN_VERIFY, true)).toBe('D:\\Dev\\eira-resultados-main\\frontend\\dist\\');
    expect(distDir('file:///D:/Mis%20Proyectos/eira/frontend/scripts/verify-dist.ts', true)).toBe(
      'D:\\Mis Proyectos\\eira\\frontend\\dist\\',
    );
  });

  it('Windows: nombres relativos con "/" para las reglas de config.json, index.html y .map', () => {
    const dist = distDir(WIN_VERIFY, true);
    expect(distEntryName(dist, `${dist}config.json`, true)).toBe('config.json');
    expect(distEntryName(dist, `${dist}index.html`, true)).toBe('index.html');
    expect(distEntryName(dist, `${dist}assets\\index-abc.js.map`, true)).toBe(
      'assets/index-abc.js.map',
    );
  });

  it('POSIX', () => {
    const dist = distDir('file:///home/u/eira/frontend/scripts/verify-dist.ts', false);
    expect(dist).toBe('/home/u/eira/frontend/dist/');
    expect(distEntryName(dist, '/home/u/eira/frontend/dist/config.json', false)).toBe(
      'config.json',
    );
    expect(distEntryName(dist, '/home/u/eira/frontend/dist/assets/index.js', false)).toBe(
      'assets/index.js',
    );
  });
});
