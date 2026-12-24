'use strict';
const assert=require('node:assert/strict');
module.exports={name:"ink-mixture",run:async(page,downloadFile)=>{
await page.locator('#a').fill('#000000');await page.locator('#b').fill('#ffffff');await page.locator('#mixing').fill('25');assert.equal(await page.locator('#code').textContent(),'#404040');await page.locator('#mixing').fill('100');assert.equal(await page.locator('#code').textContent(),'#ffffff');
}};
