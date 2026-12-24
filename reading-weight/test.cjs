'use strict';
const assert=require('node:assert/strict');
module.exports={name:"reading-weight",run:async(page,downloadFile)=>{
await page.locator('#a').fill('20');await page.locator('#b').fill('15');assert.equal(await page.locator('#summary').textContent(),'35/100 PAGES');assert.equal(await page.locator('#meter').evaluate(e=>e.value),35);
}};
