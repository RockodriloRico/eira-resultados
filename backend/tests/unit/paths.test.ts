import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { backendBuildPaths } from '../../scripts/paths.ts';
import { localDataDir } from '../../src/local/paths.ts';

const WIN_BUILD = 'file:///D:/Dev/eira-resultados-main/backend/scripts/build.ts';

describe('rutas del build del backend', () => {
  it('Windows: una sola unidad y separadores "\\"', () => {
    expect(backendBuildPaths(WIN_BUILD, true)).toEqual({
      root: 'D:\\Dev\\eira-resultados-main\\backend\\',
      handlersDir: 'D:\\Dev\\eira-resultados-main\\backend\\src\\handlers',
      outdir: 'D:\\Dev\\eira-resultados-main\\backend\\dist',
    });
    // Con URL.pathname la raíz era "/D:/Dev/..." y se resolvía como "D:\D:\Dev\...".
    expect(new URL('..', WIN_BUILD).pathname).toBe('/D:/Dev/eira-resultados-main/backend/');
  });

  it('decodifica espacios en la ruta', () => {
    const { handlersDir } = backendBuildPaths(
      'file:///D:/Mis%20Proyectos/eira/backend/scripts/build.ts',
      true,
    );
    expect(handlersDir).toBe('D:\\Mis Proyectos\\eira\\backend\\src\\handlers');
    expect(
      backendBuildPaths('file:///home/u/mis%20proyectos/backend/scripts/build.ts', false).outdir,
    ).toBe('/home/u/mis proyectos/backend/dist');
  });

  it('POSIX y ruta real del repositorio', () => {
    expect(
      backendBuildPaths('file:///home/u/eira/backend/scripts/build.ts', false).handlersDir,
    ).toBe('/home/u/eira/backend/src/handlers');
    expect(
      // eslint-disable-next-line security/detect-non-literal-fs-filename -- ruta fija del propio backend
      existsSync(backendBuildPaths(new URL('../../scripts/build.ts', import.meta.url)).handlersDir),
    ).toBe(true);
  });
});

describe('directorio de datos locales', () => {
  it('apunta a .local-data en la raíz del repositorio', () => {
    expect(
      localDataDir('file:///D:/Dev/eira-resultados-main/backend/src/local/start.ts', true),
    ).toBe('D:\\Dev\\eira-resultados-main\\.local-data');
    expect(localDataDir('file:///home/u/eira/backend/src/local/start.ts', false)).toBe(
      '/home/u/eira/.local-data',
    );
  });
});
