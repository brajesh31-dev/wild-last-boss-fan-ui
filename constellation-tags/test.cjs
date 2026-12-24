'use strict';
const assert=require('node:assert/strict');
module.exports={name:"constellation-tags",run:async(page,downloadFile)=>{
for(const n of ['Moon','Comet','Garden','Window'])await page.getByRole('button',{name:n,exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'3/3 TAGS');assert.match(await page.locator('#status').textContent(),/Maximum/);assert.deepEqual(JSON.parse(await downloadFile('Export tags','constellation-tags.json')),['Moon','Comet','Garden']);await page.getByRole('button',{name:'Moon',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'2/3 TAGS');
}};
