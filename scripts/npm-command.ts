import type { SpawnOptions } from 'node:child_process';

export interface NpmCommand {
  command: string;
  args: string[];
  options: SpawnOptions;
}

// En Windows `npm` es `npm.cmd`: spawn('npm') da ENOENT y Node no ejecuta .cmd sin shell (EINVAL).
// Allí se usa el mismo npm-cli.js que lanzó `npm run demo` (npm_execpath) con el node actual.
// En Linux/macOS el comando no cambia: spawn('npm', args).
export function npmCommand(
  args: string[],
  platform: NodeJS.Platform = process.platform,
  env: NodeJS.ProcessEnv = process.env,
  execPath: string = process.execPath,
): NpmCommand {
  if (platform !== 'win32') return { command: 'npm', args, options: {} };
  const npmCli = env.npm_execpath;
  if (npmCli && /\.[cm]?js$/i.test(npmCli)) {
    return { command: execPath, args: [npmCli, ...args], options: {} };
  }
  // Fuera de `npm run` (p. ej. `node scripts/demo.ts`): cmd.exe resuelve npm.cmd. Argumentos fijos.
  return { command: ['npm', ...args].join(' '), args: [], options: { shell: true } };
}
