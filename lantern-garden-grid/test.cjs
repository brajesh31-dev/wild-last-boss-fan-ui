'use strict';
const assert=require('node:assert/strict');
module.exports={name:"lantern-garden-grid",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Cell 1 empty'}).click();await page.getByRole('button',{name:'Cell 2 empty'}).click();assert.match(await page.locator('#status').textContent(),/Adjacent/);await page.locator('#color').selectOption('Gold');await page.getByRole('button',{name:'Cell 2 empty'}).click();assert.equal(await page.locator('#summary').textContent(),'2/9 LANTERNS');await page.getByRole('button',{name:'Cell 1 Violet'}).click();assert.equal(await page.locator('#summary').textContent(),'1/9 LANTERNS');
}};
