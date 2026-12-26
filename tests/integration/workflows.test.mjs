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

test('codinary selects interface design sources per surface and routes critique to the reviewer', async () => {
  const references = path.join(ROOT, 'skills/codinary/references');
  const skill = await readFile(path.join(ROOT, 'skills/codinary/SKILL.md'), 'utf8');
  const roles = await readFile(path.join(references, 'roles.md'), 'utf8');
  const design = await readFile(path.join(references, 'ui-design.md'), 'utf8');
  const critique = await readFile(path.join(references, 'ui-critique.md'), 'utf8');

  assert.match(skill, /\[ui-design\.md\]\(references\/ui-design\.md\)/);
  assert.match(skill, /\[ui-critique\.md\]\(references\/ui-critique\.md\)/);
  assert.match(roles, /\[ui-design\.md\]\(ui-design\.md\)/);
  assert.match(roles, /\[ui-critique\.md\]\(ui-critique\.md\)/);
  for (const field of ['ui_design:', 'surfaces:', 'design_scope:', 'design_sources:']) {
    assert.ok(design.includes(field), `missing brief field in ui-design.md: ${field}`);
  }
  for (const name of ['web-direction', 'web-interface', 'ios', 'android']) {
    assert.ok(design.includes(`(design/${name}.md)`), `ui-design.md does not route to ${name}`);
  }
  for (const name of ['critique-heuristics', 'critique-load-personas', 'web-interface', 'ios', 'android']) {
    assert.ok(critique.includes(`(design/${name}.md)`), `ui-critique.md does not route to ${name}`);
  }
  assert.match(design, /This source always wins/);
  assert.match(critique, /does not reset or extend the two-fix budget/);
  for (const name of ['web-direction', 'web-interface', 'ios', 'android', 'critique-heuristics', 'critique-load-personas']) {
    const content = await readFile(path.join(references, 'design', `${name}.md`), 'utf8');
    assert.match(content, /Modified by Agentic/, `missing modification notice: ${name}`);
    assert.ok(content.split('\n').length <= 400, `design reference exceeds size cap: ${name}`);
  }
  for (const name of ['NOTICE.txt', 'LICENSE-Upstream-Anthropic-Apache-2.0.txt', 'LICENSE-Upstream-Impeccable-Apache-2.0.txt', 'LICENSE-Upstream-Vercel-MIT.txt']) {
    await access(path.join(ROOT, 'skills/codinary', name));
  }
});
