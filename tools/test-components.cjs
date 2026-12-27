const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs/promises'),{pathToFileURL}=require('node:url');const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const componentRoot=path.resolve(process.env.COMPONENT_ROOT||path.join(__dirname,'..'));
const tests=require('../package.json').files.filter(f=>require('node:fs').existsSync(path.join(__dirname,'../',f,'test.cjs'))).map(f=>require('../'+f+'/test.cjs'));
(async()=>{const browser=await chromium.launch({headless:true});let failures=[];try{for(const {name,run} of tests){if(process.env.TEST_ONLY&&!process.env.TEST_ONLY.split(',').includes(name))continue;for(const width of [930,390,320]){let page;try{page=await browser.newPage({viewport:{width,height:900},reducedMotion:width===320?'reduce':'no-preference',acceptDownloads:false});const errors=[];page.on('pageerror',e=>errors.push(e.message));await page.goto(pathToFileURL(path.join(componentRoot,name,'index.html')).href);assert.equal(await page.locator('img').evaluate(async i=>{await i.decode();return i.naturalWidth>0}),true);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true,'horizontal overflow at '+width);const downloadFile=async(button,filename)=>{
  // Verify the original toy model's Blob and filename without any actual browser download.
  await page.evaluate(()=>{
    const create=URL.createObjectURL, click=HTMLAnchorElement.prototype.click;
    const capture={blob:null,filename:null,url:null};
    window.__fixtureExport={capture,restore(){URL.createObjectURL=create;HTMLAnchorElement.prototype.click=click;delete window.__fixtureExport}};
    URL.createObjectURL=function(blob){capture.blob=blob;capture.url=create.call(URL,blob);return capture.url};
    HTMLAnchorElement.prototype.click=function(){if(this.hasAttribute('download')){capture.filename=this.download;if(this.href!==capture.url)throw Error('Unexpected export object URL');return}return click.call(this)};
  });
  try{
    await page.getByRole('button',{name:button}).click();
    const captured=await page.evaluate(async()=>{const c=window.__fixtureExport.capture;return {filename:c.filename,text:c.blob?await c.blob.text():null}});
    assert.equal(captured.filename,filename);assert.equal(typeof captured.text,'string');return captured.text;
  }finally{await page.evaluate(()=>window.__fixtureExport.restore())}
};await run(page,downloadFile);assert.deepEqual(errors,[]);await page.screenshot({path:'/tmp/wild-last-boss-'+(process.env.COMPONENT_ROOT?'code-':'')+name+'-'+width+'.png',fullPage:true});console.log(name,'PASS',width)}catch(e){console.error(name,width,e);failures.push(name+' '+width)}finally{await page?.close()}}}}finally{await browser.close()}if(failures.length){console.error('FAILED:',failures.join(', '));process.exitCode=1}else console.log('Every requested component passed.');})().catch(e=>{console.error(e);process.exitCode=1});
