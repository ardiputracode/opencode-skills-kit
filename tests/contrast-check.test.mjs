// Purpose: test the contrast-check tool shipped with the UI workflow.
// Responsibility: verify usage errors, failing pairs, passing pairs, single-mode projects, and Not Verified cases.
// Side effects: spawns Node child processes; reads fixture files only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const tool = join(root, 'project-template', 'docs', 'ui', 'tools', 'contrast-check.mjs');
const fixture = (name) => join(root, 'tests', 'fixtures', name);

const run = (...args) => spawnSync(process.execPath, [tool, ...args], { cwd: root, encoding: 'utf8' });

test('prints usage and exits 2 without arguments', () => {
  const result = run();
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Usage:/);
});

test('fails when a token pair does not meet the contrast minimum', () => {
  const result = run(fixture('contrast-fail.css'));
  assert.equal(result.status, 1);
  assert.match(result.stdout, /FAIL/);
});

test('passes for a complete passing two-mode token set', () => {
  const result = run(fixture('contrast-pass.css'));
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /All \d+ checks passed/);
  assert.match(result.stdout, /2 modes/);
});

test('checks only the defined mode for a dark-only project', () => {
  const result = run(fixture('contrast-dark-only.css'));
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /single mode/);
  assert.doesNotMatch(result.stdout, /== light ==/);
});

test('checks only the defined mode for a light-only project', () => {
  const result = run(fixture('contrast-light-only.css'));
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /single mode/);
  assert.doesNotMatch(result.stdout, /== dark ==/);
});

test('reports Not Verified with a non-zero exit when both blocks contain only unrecognized tokens', () => {
  const result = run(fixture('contrast-unknown.css'));
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Not Verified: 0 contrast pairs checked/);
  assert.doesNotMatch(result.stdout, /All .*checks passed/);
});

test('reports Not Verified with a non-zero exit for empty theme blocks', () => {
  const result = run(fixture('contrast-empty-blocks.css'));
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Not Verified: 0 contrast pairs checked/);
});

test('reports Not Verified with a non-zero exit when no supported theme block exists', () => {
  const result = run(fixture('contrast-no-blocks.css'));
  assert.equal(result.status, 1);
  assert.match(result.stdout, /Not Verified: no supported theme block found/);
});
