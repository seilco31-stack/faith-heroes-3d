const {chromium}=require('playwright');(async()=>{const [,,out,q,...sh]=process.argv;const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:960,height:600}});p.on('pageerror',e=>console.log('E',e.message));
await p.goto('http://localhost:8123/game/index.html'+q+'#dev');await p.waitForTimeout(4000);await p.click('#go');await p.waitForTimeout(2500);
for(let i=0;i<14;i++){await p.keyboard.press('e');await p.waitForTimeout(150)}await p.waitForTimeout(2000);
for(const [i,s] of sh.entries()){await p.evaluate(s);await p.waitForTimeout(900);await p.screenshot({path:`${out}${i}.png`})}await b.close()})()
