const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-webgl','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:960,height:600}});let n=0;p.on('pageerror',e=>{n++;console.log('E',e.message)});
await p.goto('http://localhost:8123/game/index.html#dev');await p.waitForTimeout(3500);await p.click('#go');await p.waitForTimeout(2500);for(let i=0;i<14;i++){await p.keyboard.press('e');await p.waitForTimeout(100)}
const pos=()=>p.evaluate(()=>{const v=new THREE.Vector3();__david.W.B.Hips.getWorldPosition(v);return v.toArray().map(x=>+x.toFixed(2))});
console.log('시작',await pos());await p.keyboard.down('w');await p.waitForTimeout(2500);await p.screenshot({path:'/tmp/sm0.png'});await p.keyboard.up('w');console.log('걷기',await pos());
await p.keyboard.press('Space');await p.waitForTimeout(250);console.log('점프',await pos());await p.waitForTimeout(1000);
await p.keyboard.press('l');await p.waitForTimeout(1200);await p.screenshot({path:'/tmp/sm1.png'});await p.waitForTimeout(3000);
await p.evaluate(()=>__dev.atk());await p.waitForTimeout(600);await p.keyboard.press('v');await p.waitForTimeout(700);await p.screenshot({path:'/tmp/sm2.png'});await p.keyboard.press('v');await p.keyboard.press('i');await p.waitForTimeout(500);await p.keyboard.press('i');console.log('오류',n);await b.close()})()
