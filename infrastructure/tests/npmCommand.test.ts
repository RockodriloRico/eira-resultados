import { spawnSync } from 'node:child_process';
import { describe, expect, it } from 'vitest';
import { npmCommand, stopTreeCommand } from '../../scripts/npm-command.ts';

const WIN_NODE = 'C:\\Program Files\\nodejs\\node.exe';
const WIN_NPM_CLI = 'C:\\Program Files\\nodejs\\node_modules\\npm\\bin\\npm-cli.js';

describe('npmCommand (scripts/demo.ts)', () => {
  it('Linux/macOS: sin cambios, spawn("npm", args) sin shell', () => {
    for (const platform of ['linux', 'darwin'] as const) {
      expect(npmCommand(['run', 'demo:api'], platform, { npm_execpath: '/x/npm-cli.js' })).toEqual({
        command: 'npm',
        args: ['run', 'demo:api'],
        options: {},
      });
    }
  });

  it('Windows con `npm run demo`: node + npm-cli.js, sin shell ni "npm" suelto (ENOENT)', () => {
    expect(
      npmCommand(['run', 'demo:api'], 'win32', { npm_execpath: WIN_NPM_CLI }, WIN_NODE),
    ).toEqual({ command: WIN_NODE, args: [WIN_NPM_CLI, 'run', 'demo:api'], options: {} });
  });

  it('Windows sin npm_execpath: npm.cmd a través de cmd.exe', () => {
    expect(npmCommand(['run', 'dev', '-w', '@eira/frontend'], 'win32', {}, WIN_NODE)).toEqual({
      command: 'npm run dev -w @eira/frontend',
      args: [],
      options: { shell: true },
    });
    // Un npm_execpath que no es el CLI de JavaScript no se ejecuta con node.
    expect(
      npmCommand(['run', 'demo:api'], 'win32', { npm_execpath: 'C:\\x\\npm.cmd' }).options,
    ).toEqual({
      shell: true,
    });
  });

  it.skipIf(!process.env.npm_execpath)('el comando de Windows arranca npm de verdad', () => {
    const npm = npmCommand(['--version'], 'win32');
    const result = spawnSync(npm.command, npm.args, { ...npm.options, encoding: 'utf8' });
    expect(result.status).toBe(0);
    expect(result.stdout.trim()).toMatch(/^\d+\.\d+\.\d+/);
  });
});

describe('stopTreeCommand (scripts/demo.ts)', () => {
  it('Windows: taskkill /T termina npm y sus hijos (vite, API)', () => {
    expect(stopTreeCommand(4321, 'win32')).toEqual({
      command: 'taskkill',
      args: ['/pid', '4321', '/T', '/F'],
    });
  });

  it('Linux/macOS: sin cambios, se usa child.kill("SIGTERM")', () => {
    expect(stopTreeCommand(4321, 'linux')).toBeUndefined();
    expect(stopTreeCommand(4321, 'darwin')).toBeUndefined();
  });
});
