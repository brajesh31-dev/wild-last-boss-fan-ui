'use strict';
const assert=require('node:assert/strict');
module.exports={name:"desk-constellation",run:async(page,downloadFile)=>{
await page.locator('#assign').click();await page.locator('#scholar').selectOption('Mira');await page.locator('#assign').click();assert.match(await page.locator('#status').textContent(),/occupied/);await page.locator('#desk').selectOption('1');await page.locator('#assign').click();await page.locator('#scholar').selectOption('Aster');await page.locator('#desk').selectOption('2');await page.locator('#assign').click();assert.equal(await page.locator('#summary').textContent(),'2/4 SEATED');assert.match(await page.locator('#desk-grid .card').first().textContent(),/Empty/);
}};
