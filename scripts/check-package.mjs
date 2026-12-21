import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const output = 'release-assets';
mkdirSync(output, { recursive: true });

// Inspect the actual npm tarball produced from the tested build.
const [archive] = JSON.parse(
  execFileSync(
    process.execPath,
    [
      process.env.npm_execpath,
      'pack',
      '--ignore-scripts',
      '--json',
      '--pack-destination',
      output,
    ],
    { encoding: 'utf8' },
  ),
);
assert.equal(archive.name, pkg.name);
assert.equal(archive.version, pkg.version);
const files = new Set(archive.files.map(({ path }) => path));
for (const path of [
  'LICENSE',
  'README.md',
  'package.json',
  'lib/pdf/selection.css',
]) {
  assert.ok(files.delete(path), `Missing ${path}`);
}
for (const entry of Object.values(pkg.exports)) {
  if (typeof entry === 'string') continue;
  for (const path of [entry.default, entry.types]) {
    assert.ok(files.has(path.slice(2)), `Missing export ${path}`);
  }
}
for (const path of files)
  assert.ok(path.startsWith('lib/'), `Unexpected file ${path}`);
console.log(`Verified ${output}/${archive.filename}`);
