'use strict';
const assert=require('node:assert/strict');
module.exports={name:"star-catalogue",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Favorite Ivory wing'}).click();await page.locator('#family').selectOption('Wing');await page.locator('#rating').fill('4');await page.locator('#favorites').check();assert.equal(await page.locator('#summary').textContent(),'1 MOTIFS');await page.getByRole('button',{name:'Unfavorite Ivory wing'}).click();assert.equal(await page.locator('#summary').textContent(),'0 MOTIFS');
}};
