'use strict';
const assert=require('node:assert/strict');
module.exports={name:"star-tile-repeat",run:async(page,downloadFile)=>{
await page.locator('#master').selectOption('0');await page.locator('#ink').fill('#ff0000');await page.locator('#paint').click();assert.equal(await page.locator('#mosaic .tile').first().evaluate(e=>e.style.background),'rgb(255, 0, 0)');await page.locator('#pattern').selectOption('Mirror');assert.equal(await page.locator('#mosaic .tile').nth(3).getAttribute('data-master'),'0');
}};
