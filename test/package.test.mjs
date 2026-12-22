import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { after, before, test } from 'node:test';
import { build } from 'vite';
import { JSDOM } from 'jsdom';

const root = fileURLToPath(new URL('..', import.meta.url));
const temp = mkdtempSync(join(tmpdir(), 'domassist-package-'));
const consumer = join(temp, 'consumer');
const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
let files;

function node(source, esm = false) {
  return execFileSync(process.execPath, [...(esm ? ['--input-type=module'] : []), '-e', source], {
    cwd: consumer, encoding: 'utf8'
  });
}

before(() => {
  mkdirSync(consumer);
  writeFileSync(join(consumer, 'package.json'), '{"private":true}');
  const packResult = JSON.parse(execFileSync(npm, ['pack', '--ignore-scripts', '--json', '--pack-destination', temp], {
    cwd: root, encoding: 'utf8'
  }));
  // npm 11 and earlier return an array; npm 12 keys results by package name.
  const [packed] = Array.isArray(packResult) ? packResult : Object.values(packResult);
  files = packed.files.map(file => file.path);
  execFileSync(npm, ['install', '--ignore-scripts', '--no-audit', '--no-fund', '--package-lock=false', join(temp, packed.filename)], {
    cwd: consumer, stdio: 'pipe'
  });
});

after(() => rmSync(temp, { recursive: true, force: true }));

test('tarball contains both builds and source but no development tooling', () => {
  for (const file of ['dist/domassist.js', 'dist/domassist.cjs', 'domassist.js', 'domassist.default.js', 'lib/find.js']) {
    assert.ok(files.includes(file), file);
  }
  assert.ok(!files.some(file => /^(test|scripts|node_modules|\.github)\//.test(file)));
  assert.ok(!files.includes('rollup.config.js'));
});

test('CommonJS loads without browser globals and exposes default and named helpers', () => {
  node(`
    const assert = require('node:assert/strict');
    assert.equal(typeof window, 'undefined');
    const domassist = require('domassist');
    assert.match(require.resolve('domassist'), /domassist\\.cjs$/);
    assert.equal(Object.keys(domassist.default).length, 28);
    for (const [name, fn] of Object.entries(domassist.default)) {
      assert.equal(typeof fn, 'function');
      assert.equal(domassist[name], fn);
    }
    assert.equal(domassist.isWindow(null), false);
    assert.equal(require('domassist/domassist.js'), domassist);
    const metadata = require('domassist/package.json');
    assert.equal(metadata.type, 'module');
    assert.equal(require('./node_modules/domassist/' + metadata.main), domassist);
  `);
});

test('native ESM supports default, named, legacy dist and source helper imports', () => {
  node(`
    import assert from 'node:assert/strict';
    import domassist, * as named from 'domassist';
    import legacy from 'domassist/dist/domassist.js';
    import source from './node_modules/domassist/domassist.js';
    import find from 'domassist/lib/find.js';
    import extensionless from 'domassist/lib/find';
    assert.equal(typeof window, 'undefined');
    assert.equal(Object.keys(domassist).length, 28);
    assert.equal(domassist, legacy);
    const { createRequire } = await import('node:module');
    const metadata = createRequire(import.meta.url)('domassist/package.json');
    const moduleEntry = await import('./node_modules/domassist/' + metadata.module);
    assert.equal(moduleEntry.default, domassist);
    assert.equal(source.find, find);
    assert.equal(find, extensionless);
    for (const [name, fn] of Object.entries(domassist)) {
      assert.equal(typeof fn, 'function');
      assert.equal(named[name], fn);
      assert.equal(typeof source[name], 'function');
    }
  `, true);
});

test('browser bundler supports root and legacy module entry with working DOM helpers', async () => {
  const entry = join(consumer, 'browser.js');
  writeFileSync(entry, `
    import domassist, { addClass } from 'domassist';
    import legacy from 'domassist/dist/domassist.js';
    const el = document.createElement('button');
    document.body.appendChild(el);
    addClass(el, 'bundled');
    domassist.on(el, 'click', () => { el.dataset.clicked = 'yes'; });
    legacy.fire(el, 'click');
    window.packageResult = el.className + ':' + el.dataset.clicked;
  `);
  const result = await build({
    configFile: false, root: consumer, logLevel: 'silent',
    build: { write: false, minify: false, lib: { entry, name: 'PackageSmoke', formats: ['iife'] } }
  });
  const dom = new JSDOM('<!doctype html><body></body>', { runScripts: 'outside-only' });
  try {
    const [bundle] = Array.isArray(result) ? result : [result];
    dom.window.eval(bundle.output[0].code);
    assert.equal(dom.window.packageResult, 'bundled:yes');
  } finally {
    dom.window.close();
  }
});
