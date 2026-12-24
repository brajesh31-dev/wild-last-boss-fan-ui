'use strict';
const assert=require('node:assert/strict');
module.exports={name:"moon-phase-dial",run:async(page,downloadFile)=>{
await page.locator('#step').fill('4');assert.equal(await page.locator('#name').textContent(),'Full');await page.locator('#scale').fill('90');assert.equal(await page.locator('#phase circle').getAttribute('r'),'90');
}};
