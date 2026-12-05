// Purpose: test the contrast-check tool shipped with the UI workflow.
// Responsibility: verify usage errors, failing token pairs, and the shipped DESIGN-SPEC tokens.
// Side effects: spawns Node child processes; reads fixture and spec files only.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const root = fileURLToPath(new URL('..', import.meta.url));
const tool = join(root, 'project-template', 'docs', 'ui', 'tools', 'contrast-check.mjs');
const failFixture = join(root, 'tests', 'fixtures', 'contrast-fail.css');
const designSpec = join(root, 'project-template', 'docs', 'ui', 'DESIGN-SPEC.md');

const run = (...args) => spawnSync(process.execPath, [tool, ...args], { cwd: root, encoding: 'utf8' });

test('prints usage and exits 2 without arguments', () => {
  const result = run();
  assert.equal(result.status, 2);
  assert.match(result.stderr, /Usage:/);
});

test('fails when a token pair does not meet the contrast minimum', () => {
  const result = run(failFixture);
  assert.equal(result.status, 1);
  assert.match(result.stdout, /FAIL/);
});

test('passes for the shipped DESIGN-SPEC tokens', () => {
  const result = run(designSpec);
  assert.equal(result.status, 0, result.stdout + result.stderr);
  assert.match(result.stdout, /All checks passed/);
});
