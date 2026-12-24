'use strict';
const assert=require('node:assert/strict');
module.exports={name:"atlas-itinerary",run:async(page,downloadFile)=>{
await page.locator('#add').click();await page.locator('#add').click();assert.match(await page.locator('#status').textContent(),/already/);await page.locator('#stop').selectOption('Tea nook');await page.locator('#add').click();assert.equal(await page.locator('#total').textContent(),'25 minutes');await page.locator('#undo').click();assert.equal(await page.locator('#total').textContent(),'15 minutes');
}};
