'use strict';
const assert=require('node:assert/strict');
module.exports={name:"night-garden-gradient",run:async(page,downloadFile)=>{
await page.locator('#angle').fill('120');await page.locator('#stop').fill('70');assert.equal(await page.locator('#summary').textContent(),'120° · 70% MID');assert.match(await downloadFile('Export CSS','night-garden-gradient.css'),/120deg.*70%/);
}};
