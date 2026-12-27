// node mk.js : icon.svg → game/icons/*.png
const {chromium}=require('playwright'),fs=require('fs');(async()=>{const b=await chromium.launch(),s=fs.readFileSync(__dirname+'/icon.svg','utf8'),O=__dirname+'/../../game/icons/';
for(const [n,f] of [[512,'icon-512.png'],[192,'icon-192.png'],[180,'apple-touch-icon.png'],[512,'icon-maskable-512.png']]){const p=await b.newPage({viewport:{width:n,height:n}});
await p.setContent('<style>body{margin:0}svg{display:block;width:100vw;height:100vh}</style>'+s);await p.screenshot({path:O+f})}await b.close()})()
