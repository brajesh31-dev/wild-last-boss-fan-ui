'use strict';
const assert=require('node:assert/strict');
module.exports={name:"shelf-insignia",run:async(page,downloadFile)=>{
await page.locator('#start').fill('12');assert.equal(await page.locator('#labels .label').first().textContent(),'LY-12');await page.locator('#start').fill('99');assert.equal(await page.locator('#summary').textContent(),'INVALID LABEL RANGE');await page.locator('#count').fill('1');assert.equal(await page.locator('#labels .label').first().textContent(),'LY-99');
}};
