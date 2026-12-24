'use strict';
const assert=require('node:assert/strict');
module.exports={name:"lantern-contrast",run:async(page,downloadFile)=>{
await page.locator('#paper').fill('#ffffff');await page.locator('#ink').fill('#000000');assert.equal(await page.locator('#ratio').textContent(),'21.00:1');await page.locator('#swap').click();assert.equal(await page.locator('#ratio').textContent(),'21.00:1');await page.locator('#ink').fill('#000000');assert.equal(await page.locator('#ratio').textContent(),'1.00:1');
}};
