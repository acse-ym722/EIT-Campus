const {chromium}=require('playwright-core')
;(async()=>{
let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader','--use-angle=swiftshader']})
try{
let p=await b.newPage({viewport:{width:1440,height:850}})
p.on('pageerror',console.error);p.on('console',m=>{if(m.type()==='error')console.log(m.text())})
await p.goto(require('url').pathToFileURL(__dirname+'/index.html').href)
await p.waitForTimeout(1100)
await p.screenshot({path:'docs/overview.png'})
for(let id of [1,8]){
await p.selectOption('select',''+id);await p.waitForTimeout(2000);await p.screenshot({path:'docs/'+id+'.png'})
}
await p.click('#home');await p.waitForTimeout(1800)
const dl=p.waitForEvent('download');await p.click('#save');await (await dl).saveAs('EIT-campus.glb')
await p.click('#tour');console.log(await p.innerText('strong'));await p.keyboard.press('Escape')
}finally{await b.close()}
})()

