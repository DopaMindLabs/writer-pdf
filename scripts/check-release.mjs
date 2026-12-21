import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { parse } from 'smol-toml';

const read = (path) => readFileSync(path, 'utf8');
const json = (path) => JSON.parse(read(path));
const pkg = json('package.json');
const lock = json('package-lock.json');
const cargo = parse(read('desktop/Cargo.toml')).package;
const crates = parse(read('desktop/Cargo.lock')).package;
const tauri = json('desktop/tauri.conf.json');

assert.match(pkg.version, /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/);
assert.equal(
  tauri.version,
  '../package.json',
  'Tauri must use the npm version',
);
assert.equal(pkg.license, 'PolyForm-Noncommercial-1.0.0');
assert.equal(cargo.license, pkg.license);
assert.equal(pkg.publishConfig.access, 'public');
assert.equal(pkg.publishConfig.registry, 'https://registry.npmjs.org');
assert.equal(tauri.bundle.licenseFile, '../LICENSE');
assert.match(read('LICENSE'), /# PolyForm Noncommercial License 1\.0\.0/);

for (const [file, version] of Object.entries({
  'package-lock.json': lock.version,
  'package-lock.json root': lock.packages[''].version,
  '.release-please-manifest.json': json('.release-please-manifest.json')['.'],
  'desktop/Cargo.toml': cargo.version,
  'desktop/Cargo.lock': crates.find((crate) => crate.name === cargo.name)
    ?.version,
})) {
  assert.equal(version, pkg.version, `Version mismatch in ${file}`);
}

if (process.argv[2])
  assert.equal(process.argv[2], `v${pkg.version}`, 'Unexpected release tag');
console.log(`Writer PDF v${pkg.version} release metadata verified`);
