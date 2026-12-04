import { spawn, type ChildProcess } from 'node:child_process';
import { npmCommand, stopTreeCommand } from './npm-command.ts';

// Demo local completa: API (127.0.0.1:3001, DynamoDB Local, datos sintéticos) + Vite (127.0.0.1:5173).
const runNpm = (args: string[]) => {
  const npm = npmCommand(args);
  return spawn(npm.command, npm.args, { ...npm.options, stdio: 'inherit' });
};
const children = [runNpm(['run', 'demo:api']), runNpm(['run', 'dev', '-w', '@eira/frontend'])];
const stopChild = (child: ChildProcess) => {
  const tree = child.pid === undefined ? undefined : stopTreeCommand(child.pid);
  if (!tree) return child.kill('SIGTERM');
  if (child.exitCode === null && child.signalCode === null) {
    spawn(tree.command, tree.args, { stdio: 'ignore' }).on('error', () => child.kill());
  }
};
const stop = () => {
  for (const child of children) stopChild(child);
};
for (const child of children) child.on('exit', (code) => (stop(), (process.exitCode = code ?? 0)));
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
