// Reference identifiers stay stable across reloads. Only add missing, never deleted, records.
const confirmed=['hack','cht','sat','soc','eco']
const docType=x=>x.type==='文件',chatType=x=>x.type==='工作對話'
const categories=['全部','已投件','投件中','暫緩與不申請','待評估']
const stateOf=x=>applied(x)?1:['待評估','待查證'].includes(x.status)?4:['不申請','暫緩','已完成'].includes(x.status)?3:2
const activePlans=()=>rows.filter(x=>opp(x)&&stateOf(x)===2).sort(dueSort)
const plans=()=>rows.filter(opp).sort((a,b)=>planOrder.indexOf(stateOf(a))-planOrder.indexOf(stateOf(b))||dueSort(a,b))
const unique=a=>[...new Set(a.filter(Boolean))]
const planNames={soc:'社企創業提案',cht:'中華電信',sat:'衛星數位應用',hack:'總統盃黑客松',eco:'環境關懷設計',base:'三重社創基地',young:'Young 飛',dream:'築夢工場'}
const labelOf=x=>planNames[x.id]&&seed.find(y=>y.id===x.id)?.title===x.title?planNames[x.id]:x.title
const linked=(x,what)=>unique(x[what]??[x.ref]).map(by).filter(y=>y&&(what==='planIds'?opp(y):chatType(y)))
const associated=(x,p)=>linked(x,opp(p)?'planIds':'chatIds').some(y=>y.id===p.id)
const assetsFor=p=>rows.filter(x=>docType(x)&&associated(x,p))
const host=u=>(u||'').split('/')[2]?.replace(/^www\./,'')||''
const assetType=x=>x.section!=null?'文件分頁':x.doc!=null?'簡報':(/\.(ppt|pptx)$/i.test(x.file?.name||x.title)?'簡報':/\.pdf$/i.test(x.file?.name||x.title)?'PDF':/\.(png|jpe?g|webp|gif|heic)$/i.test(x.file?.name||x.title)?'圖片':/\.(docx?|txt|md)$/i.test(x.file?.name||x.title)?'文字文件':/\.(xlsx?|csv)$/i.test(x.file?.name||x.title)?'試算表':x.id==='manual'?'總彙整':x.url?'連結':'其他檔案')
const sharedMap=[['chat2'],['chat2'],['chat3'],['chat3'],['chat3']]
const connections={soc:[0,3],base:[1],eco:[0,2],cht:[6],sat:[6],dream:[6],young:[0],mw:[0],sport:[0],fet:[0]}
const defaultTags=(x)=>x.doc!=null?['簡報',x.ref==='eco'?'永續交通':'決選']:x.section!=null?['總彙整',x.section<8?'產品研究':x.section<15?'提案資料':'團隊筆記']:x.id==='webapp'?['產品測試']:[]
function filePlans(s,j){
 if([1,2,3].includes(s))return [['base'],['eco'],['soc']][s-1]
 if(!s)return j>=1&&j<=5?['soc']:[12,15].includes(j)?['eco']:[]
 if(s===6)return [7,8].includes(j)?['sat']:j===9?['dream']:[]
 return []
}
function urlPlans(s,u){
 const ids=seed.filter(x=>opp(x)&&x.url===u).map(x=>x.id)
 const dom=host(u),key={'efdesign.tw':'eco','fiti.stpi.niar.org.tw':'fiti','iyouth.yda.gov.tw':'young','smartcity.org.tw':'smart','impact.mediatek.com':'mtk','winwin.org.tw':'win','startup.ncku.edu.tw':'ncku','youth.ntpc.gov.tw':'base','taiwan4718.tw':'sinyi','changemaker.yda.gov.tw':'actor','twpathfinder.yda.gov.tw':'dream','appworks.tw':'aw','seietw.org':'mw'}[dom]
 if(key)ids.push(key)
 if(s===1)ids.push('base')
 if(s===2)ids.push('eco')
 if(s===3)ids.push('soc')
 if(s===6&&(/twpathfinder|sac-cas|trolltunga|preikestolen|alpinesicherheit|montanasegura/.test(dom)))ids.push('dream')
 if(u.includes('t.xj86fl8bwym7'))ids.push('soc')
 return unique(ids)
}
function makeCatalog(){
 const assets=[],index=new Map(),shared=seed.filter(docType).map(x=>({...x,chatIds:sharedMap[x.doc]||[],planIds:[x.ref].filter(Boolean),tags:defaultTags(x)}))
 for(const x of shared){
  if(x.id==='manual'){x.chatIds=['chat0','chat1','chat2','chat3'];x.planIds=[...confirmed];x.tags=['總彙整']}
  if(x.id==='webapp')x.chatIds=['chat0','chat6']
  if([2,4].includes(x.doc))x.origin='依決選簡報主題歸類'
  if(x.url)index.set(x.url,x)
  if(x.doc!=null)index.set(x.title,x)
 }
 function addAsset(id,title,extra){
  let x={id,title,type:'文件',status:'已完成',priority:'中',group:streams[0],chatIds:[],planIds:[],...extra}
  assets.push(x);return x
 }
 master.forEach((t,i)=>{
  const x=addAsset('part-'+i,t.title,{section:i,body:t.summary,url:t.link,planIds:i>=10&&i<=14?[confirmed[i-10]]:[],origin:'Google 文件總彙整'})
  x.tags=defaultTags(x)
  index.set(t.link,x)
 })
 sources.forEach((s,i)=>{
  s.files.forEach((title,j)=>{
   let x=index.get(title)
   if(!x)x=addAsset('attachment-'+i+'-'+j,title,{listed:true,body:'對話附件索引。可回到來源對話查找原檔。',tags:['附件索引']})
   x.chatIds=unique([...x.chatIds,'chat'+i]);x.planIds=unique([...x.planIds,...filePlans(i,j)])
  })
  ;[s.provided,s.links].forEach((urls,k)=>urls.forEach((u,j)=>{
   const tab=master.findIndex(t=>u.includes('11VOgS0yzCV')&&u.includes(t.link.split('tab=')[1]))
   let x=index.get(u)
   const ids=urlPlans(i,u)
   if(!x){
    const resource=ids.length?planNames[ids[0]]||seed.find(y=>y.id===ids[0])?.title:''
    const name=tab>=0?master[tab].title:resource||({'docs.google.com':'Google 文件','beishan-web-staging.yongguang-web.workers.dev':'Web App 測試站','drive.google.com':'雲端檔案'})[host(u)]||host(u)
    x=addAsset('url-'+i+'-'+k+'-'+j,name+(host(u)!==name?' · '+host(u):''),{url:u,body:u,tags:[]})
    index.set(u,x)
   }
   if(tab>=0){
    const a=index.get(master[tab].link)
    a.chatIds=unique([...a.chatIds,'chat'+i])
   }
   x.chatIds=unique([...x.chatIds,'chat'+i]);x.planIds=unique([...x.planIds,...ids])
   x.tags=unique([...x.tags,k?'引用網址':'對話連結'])
  }))
 })
 for(const x of seed.filter(opp)){
  if(!x.url||index.has(x.url)||master.some(t=>t.link===x.url))continue
  const a=addAsset('source-'+x.id,(planNames[x.id]||x.title)+' · '+host(x.url),{url:x.url,planIds:[x.id],chatIds:(connections[x.id]||[]).map(i=>'chat'+i),tags:['案件來源'],origin:'投件資料'})
  index.set(x.url,a)
 }
 return {assets,shared}
}
const catalog=makeCatalog()
function migrate(d){
 const seen=new Set([...d.rows,...d.log].map(x=>x.id))
 const current=d.rows.map(x=>{
  const original=seed.find(y=>y.id===x.id)
  if(docType(x)){
   const info=catalog.shared.find(y=>y.id===x.id)
   if(info&&!x.planIds)return {...info,...x,planIds:unique([...info.planIds,x.ref].filter(id=>seed.some(y=>y.id===id&&opp(y))))}
  }
  if(d.organized)return x
  if(x.id==='todo2'&&x.title===original?.title)return {...x,title:'保存環境關懷競賽報名與收件紀錄'}
  if(x.id==='work10'&&x.body===original?.body)return {...x,body:'團隊已確認報名。補存送件時間、收件編號、送出版及後續結果。'}
  if(!confirmed.includes(x.id))return x
  let body=x.body
  if(original&&body===original.body){
   body=body.replace('部分欄位仍待填寫，尚無法據此確認送件。','已確認報名，總彙整保留早期工作稿。').replace('未見收件證明，保留兩版文字供比對。','已確認報名，保留兩版文字供比對。').replace('尚待查核是否送出。','團隊已確認報名。')
  }
  return {...x,body,status:applied(x)?x.status:'已投稿',focus:false,
   evidence:'團隊確認已報名'+(x.id==='soc'?' · 主辦公告入圍決選':''),
   ...(x.id==='eco'&&x.title===original.title?{title:'2026–2027 環境關懷友善設計競賽'}:{}),
   ...(x.id==='eco'&&JSON.stringify(x.check)===JSON.stringify(original.check)&&!x.done?.length?{check:['保存報名回執與送出版本','追蹤決審入圍名單']}:{}),
   ...(x.evidence&&x.evidence!==original?.evidence?{note:[x.note,x.evidence].filter(Boolean).join('\n')}:{})}
 })
 return {...d,organized:true,rows:[...current.filter(x=>x.id!=='dream').map(x=>applyOperations(applyStrategy(enrichPlan(x),d.log))),...catalog.assets.filter(x=>!seen.has(x.id))]}
}
