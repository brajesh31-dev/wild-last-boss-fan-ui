'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),base=path.resolve(__dirname,'..');
const c=require('../component.json'),controls=require('../contracts/controls.json'),outputs=require('../contracts/outputs.json'),fixture=require('./fixture.json');
const html=fs.readFileSync(path.join(base,'index.html'),'utf8');
assert.equal(c.id,'night-garden-gradient');assert.deepEqual(c.controls,controls.controls);assert.deepEqual(c.modelSelectors,outputs.selectors);assert.equal(fixture.expected,outputs.expectedScenario);assert.ok(fixture.walkthrough.length>30);for(const s of [...c.controls.map(x=>'#'+x.id),...outputs.selectors])assert.ok(html.includes('id="'+s.slice(1)+'"'),s);assert.equal(require('../test.cjs').name,c.id);
console.log(c.id+' supplemental contract PASS');
