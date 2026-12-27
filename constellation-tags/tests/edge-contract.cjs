'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const f=require('./edge-state.json'),base=process.env.CONTRACT_SOURCE_ROOT?path.join(process.env.CONTRACT_SOURCE_ROOT,f.component):path.resolve(__dirname,'..');
test(f.component+' pinned native edge fixture',()=>{
 const m=JSON.parse(fs.readFileSync(path.join(base,'component.json'),'utf8')),html=fs.readFileSync(path.join(base,m.entrypoint),'utf8');
 assert.equal(f.component,m.id);assert.equal(f.schemaVersion,1);assert.equal(f.sourceSha256,crypto.createHash('sha256').update(fs.readFileSync(path.join(base,m.script))).digest('hex'));
 const verify=x=>{assert.ok(['text','count','value','attribute','disabled'].includes(x.kind));const id=x.selector.match(/^#([\w-]+)/);assert.ok(id&&html.includes('id="'+id[1]+'"'),x.selector);assert.ok(Object.hasOwn(x,'expected'));};
 assert.ok(f.initial.length&&f.steps.length);for(const x of f.initial)verify(x);
 for(const s of f.steps){const a=s.action;assert.ok(['fill','select','click','named','press'].includes(a.kind));if(a.kind==='named')assert.ok(a.name);else{const id=a.selector.match(/^#([\w-]+)/);assert.ok(id&&html.includes('id="'+id[1]+'"'),a.selector);}if(a.kind==='select'||a.kind==='fill')assert.equal(typeof a.value,'string');if(a.kind==='press')assert.equal(typeof a.key,'string');assert.ok(s.expect.length);s.expect.forEach(verify);}
});
