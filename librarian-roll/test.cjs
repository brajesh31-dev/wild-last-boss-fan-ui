'use strict';
const assert=require('node:assert/strict');
module.exports={name:"librarian-roll",run:async(page,downloadFile)=>{
await page.getByRole('button',{name:'Aster Absent'}).press('Enter');await page.getByRole('button',{name:'Mira Absent'}).click();await page.getByRole('button',{name:'Mira Present'}).click();assert.equal(await page.locator('#summary').textContent(),'1 PRESENT · 1 LATE');assert.equal(JSON.parse(await downloadFile('Export sample roll','librarian-roll.json'))[1].s,'Late');
}};
