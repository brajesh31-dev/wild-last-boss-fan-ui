'use strict';
const assert=require('node:assert/strict');
module.exports={name:"paper-layer-stack",run:async(page,downloadFile)=>{
await page.locator('#front').click();assert.equal(await page.locator('#summary').textContent(),'FRONT MOON');await page.locator('#opacity').fill('30');await page.locator('#apply').click();assert.match(await page.locator('#layers .card').last().textContent(),/30%/);await page.locator('#undo').click();assert.match(await page.locator('#layers .card').last().textContent(),/65%/);
}};
