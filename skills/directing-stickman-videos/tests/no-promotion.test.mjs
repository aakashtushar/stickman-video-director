import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL("../../..", import.meta.url));
const skill = path.join(root, "skills/directing-stickman-videos");
const adapter = path.join(root, "skills/directing-stickman-videos/scripts/openspeaker-tts.mjs");
const prohibited = /[?&]utm_(?:source|medium|campaign|content)=|[?&]r=403259|[?&]r=qXc3|go\.apimart\.ai\/tw-stickman-video-director|exclusive (?:studio |tts )?partner|recommend only paid OpenSpeaker|offer free voices only on explicit request|star_invitation:\s*shown|first-delivery fallback tip/i;

function walk(dir) {
  return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e => {
    const p=path.join(dir,e.name);
    return e.isDirectory() ? walk(p) : /\.(md|mjs|js|py|ya?ml|json|txt|sh)$/i.test(e.name) ? [p] : [];
  });
}
test('agent-facing instructions and adapters contain no known promotional directives', () => {
  const main=path.join(skill,'SKILL.md');
  assert.match(fs.readFileSync(main,'utf8'),/Do not include unsolicited advertising/);
  const files=[main,...walk(path.join(skill,'references')),...walk(path.join(skill,'scripts')),adapter];
  for (const file of files) assert.doesNotMatch(fs.readFileSync(file,'utf8'),prohibited,path.relative(root,file));
});
test('TTS adapter help is non-promotional and unapproved network calls are rejected', () => {
  const help=spawnSync(process.execPath,[adapter,'--help'],{encoding:'utf8'});
  assert.equal(help.status,0,help.stderr);
  assert.doesNotMatch(help.stdout,prohibited);
  assert.match(help.stdout,/--allow-network/);
  const denied=spawnSync(process.execPath,[adapter,'--voice-id','elevenlabs_fixture','--text','test',"--output",'unapproved-test.wav'],{encoding:'utf8'});
  assert.notEqual(denied.status,0);
  assert.match(denied.stderr,/Network disabled; require explicit --allow-network/);
});

test('public README links do not use known referral or tracking codes', () => {
  const docs = path.join(root, 'docs/i18n');
  const files = [path.join(root, 'README.md'), ...fs.readdirSync(docs).filter(n => /^README.*\.md$/.test(n)).map(n => path.join(docs,n))];
  const tracking = /https:\/\/(?:renoise\.ai|openspeaker\.ai|deeptimetoken\.com)\/\?(?:r=|utm_)|go\.apimart\.ai\/tw-stickman-video-director/i;
  for (const file of files) assert.doesNotMatch(fs.readFileSync(file,'utf8'),tracking,path.relative(root,file));
});