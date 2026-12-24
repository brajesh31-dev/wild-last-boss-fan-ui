'use strict';
const assert=require('node:assert/strict');
module.exports={name:"observatory-program",run:async(page,downloadFile)=>{
await page.locator('#add').click();await page.locator('#start').selectOption('1');await page.locator('#add').click();assert.match(await page.locator('#status').textContent(),/overlap/);await page.locator('#start').selectOption('2');await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'4/4 SLOTS');await page.locator('#clear').click();assert.equal(await page.locator('#summary').textContent(),'0/4 SLOTS');
}};
