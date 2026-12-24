'use strict';
const assert=require('node:assert/strict');
module.exports={name:"celestial-tea-tray",run:async(page,downloadFile)=>{
for(let i=1;i<=3;i++)await page.getByRole('button',{name:'Cup '+i+' empty'}).click();assert.match(await page.locator('#status').textContent(),/Two-token/);await page.locator('#token').selectOption('Cloud');await page.getByRole('button',{name:'Cup 3 empty'}).click();assert.equal(await page.locator('#summary').textContent(),'3/6 CUPS');
}};
