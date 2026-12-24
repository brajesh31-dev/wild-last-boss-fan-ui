'use strict';
const assert=require('node:assert/strict');
module.exports={name:"reflection-ledger",run:async(page,downloadFile)=>{
await page.locator('#save').click();await page.locator('#search').fill('garden');assert.equal(await page.locator('#summary').textContent(),'0/1 ENTRIES');assert.equal(JSON.parse(await downloadFile('Export journal','atlas-reflections.json'))[0].note,'Quiet star reading.');
}};
