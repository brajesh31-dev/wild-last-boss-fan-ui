'use strict';
const assert=require('node:assert/strict');
module.exports={name:"atlas-exhibit-poster",run:async(page,downloadFile)=>{
await page.locator('#title').fill('Star display');await page.locator('#layout').selectOption('Landscape');await page.locator('#theme').selectOption('Teal');assert.equal(await page.locator('#title-out').textContent(),'Star display');assert.equal(await page.locator('#summary').textContent(),'TEAL · LANDSCAPE');
}};
