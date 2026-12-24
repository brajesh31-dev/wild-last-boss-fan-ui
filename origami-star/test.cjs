'use strict';
const assert=require('node:assert/strict');
module.exports={name:"origami-star",run:async(page,downloadFile)=>{
await page.locator('#points').fill('8');await page.locator('#rotate').fill('40');assert.equal((await page.locator('#star-svg polygon').getAttribute('points')).split(' ').length,16);assert.equal(await page.locator('#summary').textContent(),'8 POINTS · 40°');
}};
