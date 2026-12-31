let assetQuery='',assetFilters={},assetGrid=false,assetPage=0,chosen=new Set()
const tagsFrom=s=>unique(String(s||'').split(/[,，、\n]/).map(x=>x.trim()))
function clearAssets(){
 assetQuery='';assetFilters={};assetPage=0;chosen.clear()
}
function filterAssets(kind,id){
 clearAssets();assetFilters[kind]=id;go(5,0)
}
function assetSelect(k,label,choices){
 return `<select aria-label="${label}" onchange="assetFilters['${k}']=this.value;assetPage=0;paintAssets()"><option value="">${label}</option>${choices.map(([id,name])=>`<option value="${esc(id)}" ${assetFilters[k]===id?'selected':''}>${esc(name)}</option>`).join('')}</select>`
}
function files(){
 const main=tabs(['資源庫','文件總彙整'])
 if(mode===1)return main+libraryPage()
 const docs=rows.filter(docType),choices=a=>unique(a).sort().map(n=>[n,n]),unlinked=['none','尚未關聯']
 return main+`<div class="tools assetFilters">
 <input type="search" value="${esc(assetQuery)}" placeholder="搜尋檔名、內文、網址…" aria-label="搜尋資源" oninput="assetQuery=this.value;assetPage=0;paintAssets()">
 ${assetSelect('chat','來源對話',[unlinked,...rows.filter(chatType).map(x=>[x.id,x.title])])}
 ${assetSelect('plan','投件計畫',[unlinked,...plans().map(x=>[x.id,x.title])])}
 ${assetSelect('type','檔案類型',choices(docs.map(assetType)))}
 ${assetSelect('tag','全部標籤',choices(docs.flatMap(x=>x.tags||[])))}
 ${btn('清除篩選','clearAssets();render()','link')}</div><div id="assetsView">${assetsContent()}</div>`
}
function paintAssets(){$('#assetsView').innerHTML=assetsContent()}
function assetList(){
 const q=assetQuery.trim().toLowerCase(),f=assetFilters
 const test=(x,k,id)=>!id||(id==='none'?!linked(x,k).length:linked(x,k).some(y=>y.id===id))
 return rows.filter(docType).filter(x=>(!f.fav||x.star)&&(!f.type||assetType(x)===f.type)&&(!f.tag||x.tags?.includes(f.tag))&&test(x,'chatIds',f.chat)&&test(x,'planIds',f.plan)&&(!q||[x.title,x.body,x.file?.name,x.url,x.note,x.owner,...(x.tags||[]),...(docs[x.doc]?.pages||[]),...(master[x.section]?.lines||[]),...[...linked(x,'planIds'),...linked(x,'chatIds')].map(y=>y.title)].join(' ').toLowerCase().includes(q))).sort((a,b)=>Number(!!b.star)-Number(!!a.star))
}
function assetLinks(x,key,compact=false){
 const a=linked(x,key)
 return a.length?`<div class="related">${a.slice(0,compact?2:a.length).map(y=>btn(esc(key==='planIds'?labelOf(y):y.title),"show('"+y.id+"')",'chip')).join('')}${compact&&a.length>2?btn('+'+(a.length-2),"show('"+x.id+"')",'chip'):''}</div>`:'<small>'+(key==='chatIds'&&x.section!=null?'總彙整原文':'尚未關聯')+'</small>'
}
function toggleChosen(id,flag){
 if(flag)chosen.add(id);else chosen.delete(id);paintAssets()
}
function starAsset(id){let x=by(id);return change({...x,star:!x.star})}
function assetsContent(){
 const a=assetList(),pages=Math.max(1,Math.ceil(a.length/18))
 assetPage=Math.max(0,Math.min(assetPage,pages-1))
 const batch=a.slice(assetPage*18,assetPage*18+18)
 const selectPage=`<input type="checkbox" aria-label="選取本頁" ${batch.length&&batch.every(x=>chosen.has(x.id))?'checked':''} onchange="selectPage(this.checked)">`
 const toolbar=`<div class="tools assetControls">${selectPage}<small>共 ${a.length} 份</small>${btn('收藏','assetFilters.fav=!assetFilters.fav;assetPage=0;paintAssets()',assetFilters.fav?'link marked':'link','star')}
 ${chosen.size?btn('批次整理（'+chosen.size+'）','batchEdit()','primary')+btn('取消選取','chosen.clear();paintAssets()','link'):''}
 <div class="switchSM push">${btn('清單','assetGrid=false;paintAssets()',!assetGrid?'current':'','list')}${btn('格狀','assetGrid=true;paintAssets()',assetGrid?'current':'','home')}</div></div>`
 const results=batch.map(x=>`<article class="assetRow">
 <input type="checkbox" aria-label="選取 ${esc(x.title)}" ${chosen.has(x.id)?'checked':''} onchange="toggleChosen('${x.id}',this.checked)">
 <button class="assetName" onclick="show('${x.id}')"><span class="tile">${I(x.section!=null?'stack':assetType(x)==='連結'?'link':'file')}</span><span><b>${esc(x.title)}</b><small>${esc(unique([assetType(x),...(x.tags||[])]).join(' · '))}</small></span></button>
 <div data-field="來源對話">${assetLinks(x,'chatIds',true)}</div>
 <div data-field="投件計畫">${assetLinks(x,'planIds',true)}</div>
 <div class="row">${ico('star',x.star?'取消收藏':'收藏資源',"starAsset('"+x.id+"')",x.star?'marked':'')}${ico('pen','編輯關聯',"edit('"+x.id+"')")}</div></article>`).join('')
 return toolbar+`<section class="${assetGrid?'assetCards':'panel assetTable'}"><div class="assetRow tableHead"><span></span><span>資源名稱</span><span>來源對話</span><span>投件計畫</span></div>${results||empty('找不到符合條件的資源')}</section>`+(pages>1?`<div class="tools pagination">${assetPage?ico('left','上一頁','pageAsset(-1)'):''}<span>${assetPage+1} / ${pages}</span>${assetPage<pages-1?ico('right','下一頁','pageAsset(1)'):''}</div>`:'')
}
function pageAsset(n){assetPage+=n;paintAssets();window.scrollTo(0,0)}
function selectPage(flag){
 assetList().slice(assetPage*18,assetPage*18+18).forEach(x=>flag?chosen.add(x.id):chosen.delete(x.id));paintAssets()
}
function pickRelations(x,key){
 const choices=key==='planIds'?plans():rows.filter(chatType),active=new Set(linked(x,key).map(y=>y.id))
 return `<details class="picker"><summary>${key==='planIds'?'投件計畫':'來源對話'}　<small>可複選 · 已選 <span>${active.size}</span></small></summary><div>${choices.map(y=>`<label><input name="${key}" type="checkbox" value="${y.id}" ${active.has(y.id)?'checked':''} onchange="this.closest('details').querySelector('summary span').textContent=this.closest('details').querySelectorAll('input:checked').length">${esc(y.title)}</label>`).join('')}</div></details>`
}
function assetFields(x){
 return `<label class="field">標籤<input name="tags" value="${esc((x.tags||[]).filter(t=>!opp(x)||!criteriaTag(t)).join('、'))}" placeholder="以逗號分隔，可自行新增"></label><div id="relations" ${docType(x)?'':'hidden'}>${pickRelations(x,'chatIds')}${pickRelations(x,'planIds')}</div>`
}
function batchEdit(){
 pop('整理 '+chosen.size+' 份資源',`<form id="batchAssets" onsubmit="saveBatch(event)"><p class="intro">為選取的資源加上標籤或關聯，保留現有設定。</p>${assetFields({type:'文件'})}</form>`,btn('取消','dlg.close()')+'<button class="primary" form="batchAssets">套用</button>')
}
async function saveBatch(e){
 e.preventDefault()
 const f=new FormData(e.target),tags=tagsFrom(f.get('tags')),ids=f.getAll('planIds'),chats=f.getAll('chatIds')
 if(!tags.length&&!ids.length&&!chats.length)return alert('請新增標籤或勾選關聯')
 let a=[...chosen].map(by).filter(x=>x&&docType(x)).map(x=>({...x,tags:unique([...(x.tags||[]),...tags]),planIds:unique([...linked(x,'planIds').map(y=>y.id),...ids]),chatIds:unique([...linked(x,'chatIds').map(y=>y.id),...chats])}))
 if(a.length)await change(a)
}
function connectionsView(x){
 if(docType(x))return `<section class="connections">${x.origin?'<small>'+esc(x.origin)+'</small>':''}
 <h3>來源對話</h3>${assetLinks(x,'chatIds')}<h3>投件計畫</h3>${assetLinks(x,'planIds')}
 ${x.section!=null?btn('閱讀站內文字','readTab('+x.section+')','btn','file'):''}
 ${x.listed?linked(x,'chatIds').map(c=>ext(c.url,'回到 '+esc(c.title))).join(''):''}</section>`
 if(!opp(x)&&!chatType(x))return ''
 const a=assetsFor(x)
 const chats=opp(x)?unique([...(connections[x.id]||[]).map(i=>'chat'+i),...a.flatMap(z=>linked(z,'chatIds').map(y=>y.id)),x.ref]).map(by).filter(y=>y&&chatType(y)):[]
 return `<section class="connections"><div class="tools">${btn('關聯資源 · '+a.length,"filterAssets('"+(opp(x)?'plan':'chat')+"','"+x.id+"')",'btn','folder')}${btn('加入文件或連結',"newResource('"+x.id+"')",'link','plus')}</div>${chats.map(c=>btn(esc(c.title),"show('"+c.id+"')",'chip','chat')).join('')}
 ${a.length?'<details><summary>查看關聯資源</summary>'+items(a)+'</details>':''}</section>`
}
function newResource(id){edit('','',id,'文件')}

function assetEditor(x){
 const id=x.id||''
 return `<form id="editor" onsubmit="saveResource(event,'${id}')">
 <label class="field">資源名稱<input required maxlength="600" name="title" value="${esc(x.title)}"></label>
 <label class="field">網址<input type="url" name="url" value="${esc(x.url)}" placeholder="https://"></label>
 ${local?'':`<label class="field">${x.file?'替換附件 · '+esc(x.file.name):'上傳檔案（20 MB 以內）'}<input type="file" name="file"></label>`}
 ${assetFields(x)}
 <label class="field">摘要或內容<textarea rows="4" name="body">${esc(x.body)}</textarea></label>
 <div class="pair"><label class="field">紀錄日期<input name="date" type="date" value="${esc(x.date)}"></label><label class="field">負責人<input name="owner" value="${esc(x.owner)}"></label></div>
 <label class="field">備註<textarea rows="2" name="note">${esc(x.note)}</textarea></label></form>`
}
async function saveResource(e,id){
 e.preventDefault()
 const f=new FormData(e.target),x=by(id)||{id:crypto.randomUUID(),status:'已完成',priority:'中',type:'文件',group:streams[0]}
 const title=f.get('title').trim(),url=f.get('url').trim()
 if(!title)return alert('請輸入資源名稱')
 if(url&&!/^https?:\/\//i.test(url))return alert('請使用 http 或 https 網址')
 const y={...x,title,url,body:f.get('body'),owner:f.get('owner'),date:f.get('date'),note:f.get('note'),tags:tagsFrom(f.get('tags')),chatIds:f.getAll('chatIds'),planIds:f.getAll('planIds')}
 if(by(x.ref)&&(chatType(by(x.ref))||opp(by(x.ref))))y.ref=''
 const file=f.get('file')
 if(file?.size){
  const uploaded=await uploadAttachment(file)
  if(!uploaded)return
  y.file=uploaded;y.listed=false
 }
 if(!id&&page===5){clearAssets();mode=0}
 await change(y)
}
async function uploadAttachment(file){
 if(file.size>20971520)return alert('檔案大小超過 20 MB')
 const submit=dlg.querySelector('.primary'),label=submit.textContent
 submit.disabled=true;submit.textContent='上傳中'
 try{
  const r=await fetch('/upload',{method:'POST',headers:{'content-type':'application/octet-stream','x-upload':'1'},body:file})
  if(!r.ok)throw Error()
  return {key:await r.text(),name:file.name,size:file.size}
 }catch{alert('上傳失敗，請稍後重試')}finally{submit.disabled=false;submit.textContent=label}
}
function assetDetails(x){
 const meta=unique([assetType(x),x.date&&fmt(x.date),x.owner,x.file?.size&&Math.ceil(x.file.size/1024)+' KB'])
 return `<div class="tools">${(x.tags||[]).map(t=>pill(t)).join('')}</div><h2 class="wrap">${esc(x.title)}</h2><small>${esc(meta.join(' · '))}</small>
 <p class="desc">${esc(x.body)}</p><div class="tools">${ext(x.url,'開啟原始連結')}${x.file?`<a class="btn" download href="/file/${esc(x.file.key)}">${I('down')}${esc(x.file.name)}</a>`:''}</div>
 ${x.file&&/\.(png|jpe?g|webp|gif)$/i.test(x.file.name)?`<img class="assetPreview" alt="附件預覽" src="/file/${esc(x.file.key)}">`:''}`
}
