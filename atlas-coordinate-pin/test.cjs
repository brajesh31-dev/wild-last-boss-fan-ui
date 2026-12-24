'use strict';
const assert=require('node:assert/strict');
module.exports={name:"atlas-coordinate-pin",run:async(page,downloadFile)=>{
await page.locator('#x').fill('4');await page.locator('#y').fill('8');await page.locator('#mirror').click();assert.equal(await page.locator('#summary').textContent(),'(6, 8)');assert.equal(await page.locator('#grid-svg circle').getAttribute('cx'),'130');
}};
