'use strict';
const assert=require('node:assert/strict');
module.exports={name:"armillary-alignment",run:async(page,downloadFile)=>{
await page.locator('#a').fill('45');await page.locator('#b').fill('120');await page.locator('#c').fill('270');await page.locator('#check').click();assert.match(await page.locator('#status').textContent(),/^3\/3/);assert.equal(await page.locator('#rings ellipse').count(),3);
}};
