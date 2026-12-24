'use strict';
const assert=require('node:assert/strict');
module.exports={name:"celestial-folio-index",run:async(page,downloadFile)=>{
await page.locator('#section').selectOption('Stars');assert.equal(await page.locator('#summary').textContent(),'3 FOLIOS');await page.locator('#limit').fill('5');assert.equal(await page.locator('#summary').textContent(),'2 FOLIOS');await page.locator('#query').fill('lyra');assert.equal(await page.locator('#summary').textContent(),'1 FOLIOS');
}};
