import vm from 'node:vm'
import assert from 'node:assert/strict'
import worker from './dist/server/index.js'
let objects=new Map()
const BUCKET={get:k=>objects.get(k),put:async(k,body,o)=>{
 if(o&&(objects.has(k)?objects.get(k).etag!==o.onlyIf.etagMatches:!o.onlyIf.etagDoesNotMatch))return null
 const etag=crypto.randomUUID(),v={body:await new Response(body).text(),etag,httpEtag:'"'+etag+'"'}
 objects.set(k,v);return v
}}
const fetch=(path,opts)=>worker.fetch(new Request('https://test.local'+path,opts),{BUCKET})
const html=await (await fetch('/')).text(),script=html.split('<script>')[1].split('</script>')[0]
const nodes={},el=s=>nodes[s]??={innerHTML:'',showModal(){},close(){},querySelector(){return {focus(){}}}}
const ctx=vm.createContext({console,fetch,location:{protocol:'https:'},document:{querySelector:el,body:{classList:{remove(){}}},addEventListener(){}},window:{scrollTo(){}},setTimeout(){},clearTimeout(){},alert(s){throw new Error(s)}})
const run=s=>vm.runInContext(s,ctx)
await run(script)
assert.equal(run('ready'),true)
for(let i=0;i<9;i++){run('go('+i+')');assert.ok(el('main').innerHTML.length>240)}
run('rows.forEach(x=>{show(x.id);edit(x.id)});searchBox();results("山心");alerts();backup();go(3,1);go(2,1)')
assert.equal(run('docs.flatMap(d=>d.pages).length'),84)
assert.equal(run('sources.length'),7)
assert.equal(run('sources.flatMap(s=>s.excerpts).length'),17)
assert.equal(run('new Set(rows.map(x=>x.id)).size===rows.length'),true)
assert.equal(run('rows.every(x=>!x.ref||by(x.ref))'),true)
assert.equal(run('next().filter(x=>x.focus).map(x=>x.id).join()'),'base,eco,young')
assert.equal(run('rows.filter(x=>opp(x)&&applied(x)).length'),2)
assert.equal(run('upgrade({rows:[{id:"eco",title:"keep"}],log:[{id:"eco"},{id:"soc"}]}).rows.some(x=>x.id==="soc")'),false)
assert.equal(run('upgrade({rows:[{id:"eco",title:"keep"}],log:[{id:"eco"}]}).rows[0].title'),'keep')
run('go(3,3);go(3,4);go(2,2);go(8);results("第三輪逐條驗收");show("chat0");document.querySelector("#modal").innerHTML.includes("創業企劃書 V3")||(()=>{throw Error("missing")})()')
console.log(run('next().map(x=>[x.title,x.due])'))
console.log('initial',run('rows.length'),run('tasks().length'),run('next().length'))
await run('change({...by("eco"),status:"已投稿"})')
await run('init()')
assert.equal(run('by("eco").status'),'已投稿')
await run('change(by("eco"),true)')
assert.equal(run('by("eco")'),undefined)
await run('change(data.log[0].old)')
assert.equal(run('by("eco").status'),'已投稿')
const file=await fetch('/upload',{method:'POST',headers:{'x-upload':'1'},body:'demo'})
assert.equal(await (await fetch('/file/'+await file.text())).text(),'demo')
console.log("All checks passed")
assert.ok(html.includes('data:image/webp;base64,')&&html.includes('data:image/png;base64,'))
assert.equal(run('master.length'),18)
assert.equal(run('master.filter(t=>t.lines.length).length'),16)
assert.equal(run('master[12].lines.join("").includes("災損評估")'),true)
run('go(5,1);master.forEach((_,i)=>readTab(i));results("山域安全平台")')
assert.match(el('#results').innerHTML,/總統盃/)
assert.equal(run('by("hack").status'),"待查證")
assert.equal(run('mergeLibrary({rows:[],log:[{id:"hack"}]}).rows.some(x=>x.id==="hack")'),false)
assert.equal(run('mergeLibrary({rows:[{id:"sat",due:""}],log:[{id:"sat"}]}).rows[0].due'),'')
run('location.hash="#calendar/1";setRoute();month="2027-01";render()')
assert.match(el('main').innerHTML,/甘特圖/)
assert.match(el('main').innerHTML,/預告徵件/)
assert.match(el('main').innerHTML,/01\/03 23:59/)
assert.equal(run('progressSM({check:["1","2"],done:[0]})'),50)
assert.equal(run('progressSM({percent:"27"})'),27)
assert.equal(run('progressSM({status:"已完成",percent:"27"})'),100)
run('referenceSM=false;render()')
assert.doesNotMatch(el('main').innerHTML,/duration estimated/)
run('spanSM=1;scopeSM="優先投件";render()')
assert.doesNotMatch(el('main').innerHTML,/遠傳新創加速器/)
run('shift(-1);shift(2);scopeSM="";render()')
assert.equal(run('month'),'2027-02')
assert.match(el('main').innerHTML,/U-start/)
await run('change({...by("base"),start:"2026-12-29",percent:"38"})')
await run('init()')
assert.equal(run('by("base").start'),'2026-12-29')
assert.equal(run('by("base").due'),'2027-01-03T23:59')
run('month="2026-12";render()')
assert.match(el('main').innerHTML,/rightOpen/)
assert.match(el('main').innerHTML,/38%/)
run('shift(1)')
assert.match(el('main').innerHTML,/leftOpen/)
run('go(4,0);shift(-1)')
assert.match(el('main').innerHTML,/開始 新北青創/)
run('go(4,1);month="2028-02";render()')
assert.match(el('main').innerHTML,/>29<\/span>/)
console.log('Verified references, search, Gantt filtering, persisted edits, leap year and cross-year boundaries')
ctx.FormData=class {constructor(f){return Object.entries(f)}}
run('go(4,1);quickTime("base")')
assert.match(el('#modal').innerHTML,/value="23:59"/)
await assert.rejects(run('applyTime({preventDefault(){},target:{start:"2027-01-05",end:"2027-01-03"}},"base")'),/開始日期/)
await run('applyTime({preventDefault(){},target:{start:"2026-12-30",end:"2027-01-03",hour:"23:59",percent:"40",owner:"test"}},"base")')
await run('init()')
assert.equal(run('by("base").percent'),"40")
assert.equal(run('by("base").check.length'),6)
assert.equal(run('by("base").due'),"2027-01-03T23:59")
const inspect=()=>{
 for(const element of Object.values(nodes)){
  for (const match of element.innerHTML.matchAll(/\bon(?:submit|click|change|input)="([^"]*)"/g)) {
   new Function('event',match[1].replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(+n)))
  }
 }
}
for(const [page,count] of [1,1,7,5,2,2,1,4,1].entries()){
 for(let i=0;i<count;i++){run('go('+page+','+i+')');inspect()}
}
run('searchBox();results("隊友");quickTime("base")');inspect()
console.log("Validated edit form, persistence and inline event handler syntax")
