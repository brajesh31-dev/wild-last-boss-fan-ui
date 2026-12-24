'use strict';
const assert=require('node:assert/strict');
module.exports={name:"screen-lattice",run:async(page,downloadFile)=>{
await page.locator('#rows').fill('3');await page.locator('#cols').fill('6');assert.equal(await page.locator('#summary').textContent(),'18 PANES');assert.equal(await page.locator('#lattice line').count(),7);
}};
