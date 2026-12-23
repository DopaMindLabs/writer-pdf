import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const commit = execFileSync('git', ['rev-parse', 'HEAD'], {
  encoding: 'utf8',
}).trim();
const source = `git+${pathToFileURL(process.cwd()).href}#${commit}`;
const consumer = mkdtempSync(join(tmpdir(), 'writer-pdf-consumer-'));
try {
  const manifest = join(consumer, 'package.json');
  writeFileSync(manifest, JSON.stringify({ private: true }));
  execFileSync(
    process.execPath,
    [process.env.npm_execpath, 'install', '--no-audit', '--no-fund', source],
    {
      cwd: consumer,
      stdio: 'inherit',
    },
  );
  const resolve = createRequire(manifest).resolve;
  const name = '@dopamindlabs/writer-pdf';
  const root = dirname(resolve(`${name}/package.json`));
  for (const suffix of ['', '/annotations', '/worker', '/bytes', '/library', '/zotero', '/search', '/citations', '/inspection','/broker','/zotero-ui']) {
    assert.ok(resolve(name + suffix).startsWith(join(root, 'lib') + sep));
  }
  assert.ok(existsSync(join(root, 'lib/pdf/selection.css')));
} finally {
  rmSync(consumer, { recursive: true, force: true });
}
