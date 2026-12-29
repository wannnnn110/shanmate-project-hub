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
for(let i=0;i<8;i++){run('go('+i+')');assert.ok(el('main').innerHTML.length>240)}
run('rows.forEach(x=>{show(x.id);edit(x.id)});searchBox();results("山心");alerts();backup();go(3,1);go(2,1)')
assert.equal(run('docs.flatMap(d=>d.pages).length'),84)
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
