#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {inspectReadme} from './readme-check.mjs';
const corpus=JSON.parse(fs.readFileSync(new URL('../evals/readme-check-cases.json',import.meta.url),'utf8'));
const repoAction='Install this Skill: https://github.com/example/writing-skill';
const attached=corpus.base['README.md'].replace(repoAction,'Install the attached skill package supplied with this document.');
function run(text,options){const root=fs.mkdtempSync(path.join(os.tmpdir(),'publisher-install-source-'));try{return inspectReadme(text,root,'README.md',options).findings;}finally{fs.rmSync(root,{recursive:true,force:true});}}
test('default repository source still rejects an attachment-only request',()=>{
 assert.ok(run(attached,{}).some(x=>/install requires rewrite/.test(x.title)));
});
test('explicit attachment source accepts real package action',()=>{
 assert.ok(!run(attached,{installationSource:'attached-package'}).some(x=>/install requires rewrite/.test(x.title)));
});
test('attachment source never waives Features/ten-section structure',()=>{
 const f=run(attached.replace('## Features','## What it does'),{installationSource:'attached-package'});
 assert.ok(f.some(x=>x.title==='README missing section: Features'));
});
test('attachment source still rejects manual pip scaffolding',()=>{
 assert.ok(run(attached.replace('Install the attached','pip install something\nInstall the attached'),{installationSource:'attached-package'}).some(x=>/install requires rewrite/.test(x.title)));
});
test('unknown source is an explicit failure',()=>{
 assert.ok(run(attached,{installationSource:'skip'}).some(x=>x.title==='README invalid installation source'&&x.level==='FAIL'));
});
