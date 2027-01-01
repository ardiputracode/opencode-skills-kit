// Purpose: check the consistency of the OpenCode skills kit repository (skill frontmatter, reference links, skill lists, versions, task references).
// Responsibility: read repository files, compare the skill list across documents, verify referenced files exist, and report PASS/WARN/FAIL.
// Side effects: none (read-only). Exit code 1 if any FAIL.
// Usage: node scripts/check-consistency.mjs  (run from the repository root)
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const read = (p) => readFileSync(join(root, p), 'utf8');
let fails = 0;
let warns = 0;
const pass = (m) => console.log(`PASS  ${m}`);
const fail = (m) => { fails++; console.log(`FAIL  ${m}`); };
const warn = (m) => { warns++; console.log(`WARN  ${m}`); };

// 1. Skills: frontmatter, name equals directory, description length.
const skillsDir = join(root, 'skills');
const ids = readdirSync(skillsDir).filter((d) => statSync(join(skillsDir, d)).isDirectory()).sort();
for (const id of ids) {
  const p = `skills/${id}/SKILL.md`;
  if (!existsSync(join(root, p))) { fail(`${p} missing`); continue; }
  const text = read(p).replace(/\r\n/g, '\n');
  const fm = text.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) { fail(`${p}: no frontmatter`); continue; }
  const name = (fm[1].match(/^name:\s*(.+)$/m) || [])[1]?.trim();
  const desc = (fm[1].match(/^description:\s*(.+)$/m) || [])[1]?.trim().replace(/^["']|["']$/g, '');
  if (name !== id) fail(`${p}: name "${name}" differs from directory "${id}"`);
  else if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) || id.length > 64) fail(`${p}: invalid ID syntax`);
  else if (!desc) fail(`${p}: missing description`);
  else if (desc.length > 1024) fail(`${p}: description longer than 1024 chars (${desc.length})`);
  else pass(`${p}: frontmatter ok (description ${desc.length} chars)`);
}

// 1b. Relative references/*.md paths mentioned in SKILL.md must resolve.
for (const id of ids) {
  const p = `skills/${id}/SKILL.md`;
  if (!existsSync(join(root, p))) continue;
  const text = read(p).replace(/\r\n/g, '\n');
  const refs = [...new Set([...text.matchAll(/references\/[A-Za-z0-9._\/-]+\.md/g)].map((m) => m[0]))].sort();
  const missing = refs.filter((rel) => !existsSync(join(root, 'skills', id, rel)));
  if (missing.length) fail(`${p}: missing reference file(s) ${missing.join(', ')}`);
  else if (refs.length) pass(`${p}: ${refs.length} reference(s) resolve`);
}

// 2. The skill list must appear in every document that references it.
const taskFiles = existsSync(join(root, 'tasks')) ? readdirSync(join(root, 'tasks')).filter((f) => f.endsWith('.md')) : [];
const listDocs = ['templates/AGENTS.project.md', 'README.md', ...taskFiles.map((f) => `tasks/${f}`)];
for (const doc of listDocs) {
  if (!existsSync(join(root, doc))) { fail(`${doc} missing`); continue; }
  const text = read(doc);
  const missing = ids.filter((id) => !text.includes('`' + id + '`'));
  if (missing.length) fail(`${doc}: skill list missing ${missing.join(', ')}`);
  else pass(`${doc}: lists all ${ids.length} skills`);
}

// 3. Skill count wording (warning only, depends on phrasing).
const en = { 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 12: 'twelve' };
if (en[ids.length]) {
  if (!read('README.md').includes(`${en[ids.length]} reusable skills`)) warn(`README.md: expected "${en[ids.length]} reusable skills"`);
  else pass('README.md: skill count wording matches');
  if (!read('templates/AGENTS.project.md').includes(`${en[ids.length]} workflow skills`)) warn(`templates/AGENTS.project.md: expected "${en[ids.length]} workflow skills"`);
  else pass('templates/AGENTS.project.md: skill count wording matches');
}

// 4. Cross-references between task files.
for (const f of taskFiles) {
  const refs = [...read(`tasks/${f}`).matchAll(/TASK_[A-Za-z_]+_v\d+_\d+\.md/g)].map((m) => m[0]);
  const bad = [...new Set(refs)].filter((r) => !taskFiles.includes(r));
  if (bad.length) fail(`tasks/${f}: references missing file(s) ${bad.join(', ')}`);
  else pass(`tasks/${f}: cross-references resolve`);
}
const taskText = taskFiles.map((f) => read(`tasks/${f}`)).join('\n');
const versions = new Set([...taskText.matchAll(/\(v(\d+\.\d+)\)/g)].map((m) => m[1]));
if (versions.size > 1) warn(`tasks/: mixed task versions (${[...versions].join(', ')})`);

// 5. Repository version: VERSION, README title, CHANGELOG.
const version = read('VERSION').trim();
const title = (read('README.md').match(/^# .*\(v([\d.]+)\)/m) || [])[1];
if (title !== version) fail(`README title version "${title}" differs from VERSION "${version}"`);
else pass(`README title matches VERSION ${version}`);
if (!new RegExp(`^## ${version.replace(/\./g, '\\.')}\\b`, 'm').test(read('CHANGELOG.md'))) fail(`CHANGELOG.md has no entry for ${version}`);
else pass(`CHANGELOG.md has entry for ${version}`);
const releaseFolders = [...read('README.md').matchAll(/opencode-skills-full-v(\d+(?:\.\d+)+)/g)].map((m) => m[1]);
if (releaseFolders.length === 0) warn('README.md: no opencode-skills-full-v<version> reference found');
else if (releaseFolders.some((v) => v !== version)) fail(`README.md: release folder version ${[...new Set(releaseFolders)].join(', ')} differs from VERSION ${version}`);
else pass(`README.md: release folder version matches VERSION ${version}`);
const kitLine = (read('templates/AGENTS.project.md').match(/^Kit version:\s*([\d.]+)\s*$/m) || [])[1];
if (kitLine !== version) fail(`templates/AGENTS.project.md Kit version "${kitLine}" differs from VERSION "${version}"`);
else pass(`templates/AGENTS.project.md Kit version matches VERSION ${version}`);

// 6. UI documents required in the project template.
const uiFiles = ['RULES.md', 'CREATE-DESIGN-SPEC.md', 'QA.md', 'APP-MAP.template.md', 'tools/contrast-check.mjs'];
const missingUi = uiFiles.filter((f) => !existsSync(join(root, 'project-template/docs/ui', f)));
if (missingUi.length) {
  for (const f of missingUi) fail(`project-template/docs/ui/${f} missing`);
} else {
  pass('project-template/docs/ui files present');
}

// 7. Behavior evaluation scenarios (repo-only, configurable count 8-10).
const evalDir = join(root, 'evals', 'scenarios');
const scenarioFiles = existsSync(evalDir) ? readdirSync(evalDir).filter((f) => /^\d\d-.*\.md$/.test(f)).sort() : [];
if (scenarioFiles.length < 8 || scenarioFiles.length > 10) fail(`evals/scenarios: expected 8-10 numbered scenario files, found ${scenarioFiles.length}`);
else pass(`evals/scenarios: ${scenarioFiles.length} scenario files present`);
if (!existsSync(join(root, 'evals', 'RESULTS.md'))) fail('evals/RESULTS.md missing');
else pass('evals/RESULTS.md present');

console.log(`\n${fails} fail, ${warns} warn`);
process.exit(fails ? 1 : 0);
