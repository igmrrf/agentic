import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fixture, ROOT, runCli } from './fixtures.mjs';

for (const language of ['typescript', 'go', 'python']) {
  test(`actual ${language} init/install CLI in isolated existing project preserves user files`, async t => {
    const directory = await mkdtemp(path.join(tmpdir(), `agentic-${language}-`));
    t.after(() => rm(directory, { recursive: true, force: true }));
    await writeFile(path.join(directory, 'README.md'), 'User-owned project\n');
    const result = runCli(['init', '--lang', language, '--target', directory, '--claude', '--skills']);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(await readFile(path.join(directory, 'README.md'), 'utf8'), 'User-owned project\n');
    for (const name of ['codinary', 'grilling', 'egm-review']) await access(path.join(directory, `.agents/skills/${name}/SKILL.md`));
    await access(path.join(directory, '.agents/skills/codinary/references/modes.md'));
    await access(path.join(directory, 'CLAUDE.md'));
    const consumer = spawnSync(process.execPath, [path.join(directory, '.agents/skills/codinary/bundle/bin/handoff.mjs'), '--help'], { encoding: 'utf8' });
    assert.equal(consumer.status, 0, consumer.stderr);
  });
}

test('controlled medium/complex intake projects canonical IDs and rejects stale handoff without artifacts', async t => {
  const context = await fixture(t);
  context.artifact.payload.acceptanceCriteria[0].id = 'AC-PAY-1';
  context.artifact.lifecycle.state = 'approved';
  context.approveSynthetic();
  await context.save();
  const output = runCli([...context.args('intake'), '--mode', 'handoff']);
  assert.equal(output.status, 0, output.stderr);
  const intake = JSON.parse(output.stdout);
  assert.equal(intake.acceptanceCriteria[0].id, 'AC-PAY-1');
  const run = path.join(context.directory, 'controlled-caller');
  await mkdir(run);
  const brief = { input_mode: intake.mode, spec_id: intake.specId, spec_version: intake.specVersion, payload_hash: intake.payloadHash, criteria: intake.acceptanceCriteria, verification: [{ id: 'V1', criteria: ['AC-PAY-1'] }] };
  await writeFile(path.join(run, 'brief.json'), JSON.stringify(brief));
  assert.equal(JSON.parse(await readFile(path.join(run, 'brief.json'))).verification[0].criteria[0], intake.acceptanceCriteria[0].id);
  context.artifact.payload.acceptanceCriteria[0].text = 'Changed scope';
  await context.save();
  const rejected = runCli([...context.args('intake'), '--mode', 'handoff']);
  assert.equal(rejected.status, 1);
  assert.equal(rejected.stdout, '');
  await assert.rejects(access(path.join(context.root, 'brief.md')));
});

test('review-only handoff validation writes no source/artifact files; malformed input blocks CLI', async t => {
  const context = await fixture(t);
  const before = await readFile(path.join(context.root, 'handoff.json'));
  const result = runCli(context.args('validate'));
  assert.equal(result.status, 0, result.stderr);
  assert.deepEqual(await readFile(path.join(context.root, 'handoff.json')), before);
  assert.equal(context.git(['status', '--porcelain']).split('\n').length, 2);
  await access(path.join(ROOT, 'skills/codinary/references/roles.md'));
});

test('codinary execution options define role-adapted lazy mode and model-tiered sapa mode', async () => {
  const skill = await readFile(path.join(ROOT, 'skills/codinary/SKILL.md'), 'utf8');
  const roles = await readFile(path.join(ROOT, 'skills/codinary/references/roles.md'), 'utf8');
  const modes = await readFile(path.join(ROOT, 'skills/codinary/references/modes.md'), 'utf8');
  const registry = JSON.parse(await readFile(path.join(ROOT, 'registry/skills.json'), 'utf8'));
  const codinary = registry.skills.find((entry) => entry.id === 'codinary');

  assert.match(skill, /\/codinary lazy/);
  assert.match(skill, /\/codinary sapa/);
  assert.match(skill, /references\/modes\.md/);
  assert.match(roles, /\[modes\.md\]\(modes\.md\)/);
  for (const heading of [
    '#### Orchestrator (`lazy` discipline)',
    '#### Implementer (`lazy` addendum)',
    '#### Reviewer (`lazy` addendum)',
    '#### Fixer (`lazy` addendum)',
    '## Mode 2: `/codinary sapa`',
  ]) {
    assert.ok(modes.includes(heading), `missing section in modes.md: ${heading}`);
  }
  assert.match(modes, /shortcut: <the limit>, <when to upgrade>/);
  assert.match(modes, /Never cut:/);
  assert.match(modes, /Discover available models before dispatching subagents/);
  assert.match(modes, /Auto-escalate to the default model/);
  assert.match(codinary.invocation, /lazy/);
  assert.match(codinary.invocation, /sapa/);
});

test('ui-design owns design sources per surface and the critique that codinary reviewers invoke', async () => {
  const directory = path.join(ROOT, 'skills/ui-design');
  const loop = await readFile(path.join(ROOT, 'skills/codinary/SKILL.md'), 'utf8');
  const roles = await readFile(path.join(ROOT, 'skills/codinary/references/roles.md'), 'utf8');
  const design = await readFile(path.join(directory, 'SKILL.md'), 'utf8');
  const critique = await readFile(path.join(directory, 'CRITIQUE.md'), 'utf8');

  assert.match(loop, /invoke `ui-design` to select design sources/);
  assert.match(roles, /invoke `ui-design` for its critique/);
  assert.match(design, /\[CRITIQUE\.md\]\(CRITIQUE\.md\)/);
  assert.match(design, /\[RULES\.md\]\(RULES\.md\)/);
  for (const field of ['ui_design:', 'surfaces:', 'design_scope:', 'design_sources:']) {
    assert.ok(design.includes(field), `missing brief field in ui-design: ${field}`);
  }
  for (const name of ['web-direction', 'web-interface', 'ios', 'android']) {
    assert.ok(design.includes(`(design/${name}.md)`), `ui-design does not route to ${name}`);
  }
  for (const name of ['critique-heuristics', 'critique-load-personas', 'web-interface', 'ios', 'android']) {
    assert.ok(critique.includes(`(design/${name}.md)`), `CRITIQUE.md does not route to ${name}`);
  }
  assert.match(design, /This source always wins/);
  assert.match(critique, /does not reset or extend a caller's fix budget/);
  for (const name of ['web-direction', 'web-interface', 'ios', 'android', 'critique-heuristics', 'critique-load-personas']) {
    const content = await readFile(path.join(directory, 'design', `${name}.md`), 'utf8');
    assert.match(content, /Modified by Agentic/, `missing modification notice: ${name}`);
    assert.ok(content.split('\n').length <= 400, `design reference exceeds size cap: ${name}`);
  }
  for (const name of ['NOTICE.txt', 'LICENSE-Upstream-Anthropic-Apache-2.0.txt', 'LICENSE-Upstream-Impeccable-Apache-2.0.txt', 'LICENSE-Upstream-Vercel-MIT.txt']) {
    await access(path.join(directory, name));
  }
});

test('codinary is a loop: every step it sequences has exactly one installed owner', async () => {
  const loop = await readFile(path.join(ROOT, 'skills/codinary/SKILL.md'), 'utf8');
  const registry = JSON.parse(await readFile(path.join(ROOT, 'registry/skills.json'), 'utf8'));
  const codinary = registry.skills.find((entry) => entry.id === 'codinary');
  const table = loop.slice(loop.indexOf('| Step in the loop'), loop.indexOf('An owner that is not installed'));
  const owners = [...table.matchAll(/\| `([a-z-]+)`/g)].map((match) => match[1]).sort();
  assert.deepEqual(owners, codinary.dependencies);
  assert.equal(new Set(owners).size, owners.length);
  assert.match(loop, /the orchestrator edits no source, reviews nothing, and runs no\s+product check/);
  assert.match(loop, /at most \*\*two fix cycles\*\*, run-wide/);
  for (const reference of ['verification.md', 'platform-verification.md', 'ui-design.md', 'ui-critique.md', 'planning.md']) {
    await assert.rejects(access(path.join(ROOT, 'skills/codinary/references', reference)), reference);
  }
});

test('retired design-review commands resolve to the merged egm-review skill', async () => {
  const registry = JSON.parse(await readFile(path.join(ROOT, 'registry/skills.json'), 'utf8'));
  assert.deepEqual(registry.skills.find((entry) => entry.id === 'egm-review').aliases, ['egm-resolve', 'egm-review-loop']);
  const review = await readFile(path.join(ROOT, 'skills/egm-review/SKILL.md'), 'utf8');
  for (const branch of ['## Review', '## Resolve', '## Loop']) assert.ok(review.includes(branch), branch);
  const diagnosis = await readFile(path.join(ROOT, 'skills/diagnosing-bugs/SKILL.md'), 'utf8');
  assert.match(diagnosis, /Diagnosis ends at a proven cause\./);
});
