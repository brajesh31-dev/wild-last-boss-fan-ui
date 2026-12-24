'use strict';
const assert=require('node:assert/strict');
module.exports={name:"atlas-bookmarks",run:async(page,downloadFile)=>{
await page.locator('#add').click();await page.locator('#add').click();assert.equal(await page.locator('#summary').textContent(),'1 RIBBONS');await page.locator('#page').fill('2');await page.locator('#add').click();assert.match(await page.locator('#list .row').first().textContent(),/^2 /);await page.getByRole('button',{name:'Remove page 2'}).click();assert.equal(await page.locator('#summary').textContent(),'1 RIBBONS');
}};
