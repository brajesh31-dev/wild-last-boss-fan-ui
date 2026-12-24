'use strict';
const assert=require('node:assert/strict');
module.exports={name:"star-memory",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Card 1',exact:true}).click();await page.getByRole('button',{name:'Card 6',exact:true}).click();assert.equal(await page.locator('#summary').textContent(),'1/4 PAIRS · 1 MOVES');await page.locator('#reset').click();assert.equal(await page.locator('#summary').textContent(),'0/4 PAIRS · 0 MOVES');
}};
