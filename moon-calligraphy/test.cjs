'use strict';
const assert=require('node:assert/strict');
module.exports={name:"moon-calligraphy",run:async(page,downloadFile)=>{
await page.locator('#direction').selectOption('vertical-rl');await page.locator('#size').fill('33');assert.equal(await page.locator('#letter').evaluate(e=>e.style.writingMode),'vertical-rl');assert.equal(await page.locator('#summary').textContent(),'33 PX · VERTICAL');
}};
