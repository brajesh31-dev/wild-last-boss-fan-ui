'use strict';
const assert=require('node:assert/strict');
module.exports={name:"notice-atelier",run:async(page,downloadFile)=>{
await page.locator('#add').click();await page.locator('#headline').fill('Quiet archive');await page.locator('#add').click();await page.locator('#layout').selectOption('Roomy');assert.equal(await page.locator('#notices').evaluate(e=>e.style.gap),'18px');assert.equal(await page.locator('#summary').textContent(),'2/3 NOTES');await page.getByRole('button',{name:'Remove Quiet archive'}).click();assert.equal(await page.locator('#summary').textContent(),'1/3 NOTES');
}};
