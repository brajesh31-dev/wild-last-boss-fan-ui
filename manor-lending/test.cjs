'use strict';
const assert=require('node:assert/strict');
module.exports={name:"manor-lending",run:async(page,downloadFile)=>{
await page.locator('#folio').selectOption('Lyra atlas');await page.locator('#lend').click();await page.locator('#lend').click();assert.match(await page.locator('#status').textContent(),/No copy/);assert.equal(await page.locator('#summary').textContent(),'5 AVAILABLE');await page.locator('#back').click();assert.equal(await page.locator('#summary').textContent(),'6 AVAILABLE');
}};
