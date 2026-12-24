'use strict';
const assert=require('node:assert/strict');
module.exports={name:"craft-reserve",run:async(page,downloadFile)=>{
await page.locator('#reserve').click();await page.locator('#qty').fill('12');await page.locator('#reserve').click();assert.match(await page.locator('#status').textContent(),/exceeds/);await page.locator('#qty').fill('1');await page.locator('#release').click();assert.equal(await page.locator('#summary').textContent(),'1 RESERVED');
}};
