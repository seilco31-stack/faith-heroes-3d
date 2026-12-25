const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:960,height:600}});p.on('pageerror',e=>console.log('E',e.message));
await p.goto('http://localhost:8123/game/index.html#dev');await p.waitForTimeout(4000);await p.click('#go');await p.waitForTimeout(3000);
for(let i=0;i<14;i++){await p.keyboard.press('e');await p.waitForTimeout(200)}
await p.evaluate(()=>{const s=[...document.querySelectorAll('button')].find(b=>/건너뛰기/.test(b.textContent)&&b.offsetParent);if(s)s.click()});await p.waitForTimeout(3000);
await p.screenshot({path:'/tmp/s1.png'});console.log(await p.evaluate(()=>Object.keys(window.__dev||{}).join()+' '+typeof scene+typeof player+typeof camera+typeof P));await b.close()})()
