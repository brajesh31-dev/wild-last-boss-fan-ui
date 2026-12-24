'use strict';
const assert=require('node:assert/strict');
module.exports={name:"folio-sorter",run:async(page,downloadFile)=>{
await page.locator('#sort').selectOption('1');assert.match(await page.locator('#list .card').first().textContent(),/Vela/);await page.locator('#dir').click();assert.match(await page.locator('#list .card').first().textContent(),/Lyra/);assert.equal(await page.locator('#summary').textContent(),'DESCENDING');
}};
