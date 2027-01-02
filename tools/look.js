// look.js 출력 W H 단계… : 다윗으로 들어가 단계(JS 또는 shot, sim:N)를 차례로. 화면의 글자도 그대로 찍는다
const {execFileSync}=require('child_process');const [,,out,W,H,...A]=process.argv;
console.log(execFileSync('node',['g3.js',out,'?new',W,H,"sim:5","(()=>{if(__dev.cine())__dev.CINE.stop();sim(3)})()",...A],{env:{...process.env,CHAR:process.env.CHAR||'david',NOVO:'1'},timeout:110000}).toString());
