const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:960,height:600}});p.on('pageerror',e=>console.log('E',e.message));
await p.goto('http://localhost:8123/game/index.html');await p.waitForTimeout(6000);await p.screenshot({path:'/tmp/s0.png'});
console.log(await p.evaluate(()=>[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.id+':'+b.textContent).join('|')));await b.close()})()
