const planInfo=Object.fromEntries(PLANRECORDS.trim().split('\n').map(line=>{
 const [id,tags,brief,url,review]=line.split('|')
 return [id,{tags:tags.split(' '),brief,url:url?'https://'+url:seed.find(x=>x.id===id)?.url,review:review.split('；')}]
}))
const siteLabels={cht:'主辦官網',forest:'主辦官網',parks:'主辦官網',mile:'政策平台',sbtr:'主管機關',ilab:'主辦官網',homebiz:'主管機關',nfa:'主管機關',ncku:'校方官網',garage:'育成中心',yunus:'主辦官網',garageplus:'主辦官網',boost:'政府公告',sat:'徵件公告',soc:'競賽公告',base:'招募公告',sport:'徵件公告',niia:'徵件公告',silab:'政府公告',mw:'主辦官網'}
const planOrder=[1,2,4,3]
let tagChoice='',sortDue=0
function enrichPlan(x){
 if(!opp(x))return x
 const info=planInfo[x.id]
 const needs=['確認本期收件期限與主辦方簡章','確認申請主體、公司登記及合作資格','盤點交付內容與人力預算']
 return {...x,brief:x.brief??info?.brief??'',official:x.official??info?.url??x.url??'',
 tags:x.profiled?x.tags||[]:unique([...(x.tags||[]),...(info?.tags||[])]),
 review:x.review??info?.review??needs,profiled:true}
}
function tagHTML(x){
 return (x.tags||[]).map(t=>{
 const c=t==='需成立公司'?'company':t==='公司資格待確認'?'maybe':['SDG','社會企業','社會創新','低碳交通','自然保育'].includes(t)?'leaf':/技術|通訊|科技|AI|數位/.test(t)?'tech':/創業|育成|加速/.test(t)?'incubator':'plain'
 return `<span class="planTag ${c}">${esc(t)}</span>`
 }).join('')
}
function siteAnchor(x,full=false){
 const u=x.official
 const text=siteLabels[x.id]&&u===planInfo[x.id]?.url?siteLabels[x.id]:'官網'
 if(!/^https?:\/\//i.test(u||''))return btn('補網址',"edit('"+x.id+"')",'link')
 return `<a class="official" href="${esc(u)}" title="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(full?host(u)+' · '+text:text)}${I('arrow')}</a>`
}
function reviewProgress(x){
 const total=x.review?.length||0,n=x.review?.filter((_,i)=>x.reviewDone?.includes(i)).length||0
 return total?'已確認 '+n+' / '+total:''
}
function dateIcon(x){
 const d=x.due
 return d?`<span class="dateStamp"><b>${d.slice(0,4)} · ${Number(d.slice(5,7))} 月</b><strong>${d.slice(8,10)}</strong></span>${d.slice(11)?'<small>'+esc(d.slice(11))+'</small>':''}`:I('cal')+'<small>'+(x.id==='cf'?'常態申請':x.id==='ntu'?'滾動收件':applied(x)?'日期待補':'待公告')+'</small>'
}
function planContent(groupRows){
 const inline=Array.isArray(groupRows)
 let a=inline?[...groupRows]:plans().filter(x=>(!onlyStrategy||strategy[x.id])&&(!mode||stateOf(x)===mode)&&(!planKind||x.type===planKind)&&(!tagChoice||x.tags?.includes(tagChoice))&&[x.title,x.brief,x.body,x.official,x.owner,conditionText(x),...(x.review||[]),...(x.tags||[])].join(' ').toLowerCase().includes(planSearch.trim().toLowerCase()))
 if(sortDue)a.sort((x,y)=>!x.due?(!y.due?0:1):!y.due?-1:sortDue*x.due.localeCompare(y.due))
 function row(x){
  const open=`show('${x.id}')`,extra=stateOf(x)===4?reviewProgress(x):stepLabel(x)===categories[stateOf(x)]?'':stepLabel(x)
  return `<article class="entry" data-case="${x.id}" draggable="true" ondragstart="draggedPlan='${x.id}';event.dataTransfer.setData('text/plain',draggedPlan)" ondragend="draggedPlan=''">
  <button class="deadlineIcon" title="${esc(x.due?fmt(x.due):'未提供截止日')}" onclick="${inline?"jumpToPlan('"+x.id+"')":open}">${dateIcon(x)}</button>
  <button class="entryTitle" onclick="${open}"><b>${esc(x.title)}</b><span class="tags">${tagHTML(x)}</span></button>
  <button class="brief" onclick="${open}">${fits[x.id]?'<strong class="fitLabel">'+fits[x.id][0]+'</strong> ':''}${esc(x.brief||'尚未填寫簡介')}</button>
  <div class="statusCell">${planSelect(x)}${extra?'<small>'+esc(extra)+'</small>':''}</div>
  <div class="siteCell">${siteAnchor(x)}${ico('pen','編輯 '+esc(x.title),"edit('"+x.id+"')")}</div>${stateOf(x)===4&&(inline||mode===4&&!boardMode)?conditionsHTML(x,true):''}</article>`
 }
 if(!inline&&boardMode)return '<div class="caseBoard">'+planOrder.map(n=>`<section class="lane" ondragover="event.preventDefault();this.classList.add('dragIn')" ondragleave="if(!this.contains(event.relatedTarget))this.classList.remove('dragIn')" ondrop="dropPlan(event,${n})"><h3>${categories[n]}　${a.filter(x=>stateOf(x)===n).length}</h3>${a.filter(x=>stateOf(x)===n).map(row).join('')||empty('拖曳投件到這裡')}</section>`).join('')+'</div>'
 return `<section class="caseTable"><div class="entry caseHead">${btn('截止時間'+(sortDue===1?' ↑':sortDue===-1?' ↓':''),'sortDue=sortDue===1?-1:sortDue===-1?0:1;page===0?render():paintPlans()','','cal')}<span>計畫 / 獎賽</span><span>簡介</span><span>投件狀態</span><span>官網</span></div>${a.map(row).join('')||empty('沒有符合條件的投件')}</section>`
}
function planSelector(){
 const tags=unique(plans().flatMap(x=>x.tags||[])).sort((a,b)=>a.localeCompare(b,'zh-TW'))
 return sel(tags,tagChoice,'tagChoice','全部標籤')+btn('清除篩選',"tagChoice=planSearch=planKind='';sortDue=0;onlyStrategy=false;render()",'link')
}
function toggleReview(id,i,inline=false){
 const x=by(id),done=new Set(x.reviewDone||[])
 done.has(i)?done.delete(i):done.add(i)
 return change({...x,reviewDone:[...done]},false,!inline)
}
function planDetail(x){
 const id=x.id,pending=stateOf(x)===4,links=assetsFor(x),children=rows.filter(y=>y.ref===id&&!docType(y)&&!chatType(y)),source=sourceSection(x)
 const property=(ic,label,v)=>`<div class="property"><span>${I(ic)}${label}</span><div>${v||'—'}</div></div>`
 const checkList=(a,d,action)=>a.map((t,i)=>`<label class="reviewLine"><input type="checkbox" ${d?.includes(i)?'checked':''} onchange="${action}('${id}',${i})"><span>${esc(t)}</span></label>`).join('')
 const section=(label,contents,open=false)=>contents?`<details class="subnote" ${open?'open':''}><summary>${label}</summary>${contents}</details>`:''
 const reviews=`<div class="reviewBox"><div class="line"><h3>待確認項目</h3><small>${reviewProgress(x)}</small></div>${checkList(x.review||[],x.reviewDone,'toggleReview')||btn('新增確認項目',"edit('"+id+"')",'link','plus')}</div>`
 const proposal=`<p class="desc">${esc(x.body)}</p><div class="tools">${relatedTab(x)}${x.url!==x.official?ext(x.url,'原始資料'):''}${x.file?`<a class="btn" download href="/file/${esc(x.file.key)}">${esc(x.file.name)}</a>`:''}</div>`
 const comments=(x.comments||[]).map(c=>`<small>${esc(c.date)}</small><p class="desc">${esc(c.text)}</p>`).join('')
 const detail=`<div class="caseIntro">${I(x.type==='競賽'?'cup':x.type==='補助'?'money':'flag')}<h1>${esc(x.title)}</h1><p>${esc(x.brief)}</p></div>
 <div class="topProperties"><div><small>狀態</small>${planSelect(x)}</div><div><small>官方連結</small>${siteAnchor(x,true)}</div></div>
 <div class="properties">
 ${property('cal','截止時間',x.due?esc(fmt(x.due))+'（台灣）':'未提供')}
 ${x.start?property('clock','開始日期',esc(fmt(x.start))):''}
 ${property('stack','標籤','<div class="tags">'+tagHTML(x)+'</div>')}
 ${property('flag','目前進度',esc([stepLabel(x),x.owner,x.date?'紀錄 '+fmt(x.date):'',x.percent!==''&&x.percent!=null?x.percent+'%':''].filter(Boolean).join(' · ')))}
 ${property('folder','關聯資源',btn(links.length+' 份',"filterAssets('plan','"+id+"')",'link')+btn('加入資源',"newResource('"+id+"')",'link','plus'))}
 </div>
 ${pending?conditionsHTML(x):'<div class="prep"><h3>投件資格</h3><p class="desc">'+esc(conditionText(x))+'</p></div>'}
 ${fitView(x)}
 ${id==='base'&&operationsText?section('三重基地 · 營運計畫書全文','<p class="desc">'+esc(operationsText)+'</p>'):''}
 ${preparationView(x,links)}${strategyNote(x)}
 ${x.check?.length?section('執行清單 · '+(x.done?.length||0)+' / '+x.check.length,checkList(x.check,x.done,'tick'),stateOf(x)===2):''}
 ${section('提案內容與原文',proposal,applied(x))}
 ${section('相關文件與工作對話',connectionsView(x)+source+(children.length?items(children):'')+(by(x.ref)?item(by(x.ref)):''))}
 ${section('備註與狀態依據',[x.evidence,x.note].filter(Boolean).map(v=>'<p class="desc">'+esc(v)+'</p>').join(''))}
 ${!pending&&x.review?.length?section('評估紀錄',reviews):''}
 <div class="discuss"><h3>討論與筆記</h3>${comments}<form class="row" onsubmit="comment(event,'${id}')"><input name="comment" required placeholder="新增筆記或決議…" aria-label="新增筆記"><button class="btn">記錄</button></form></div>`
 pop(x.type+'　/　'+categories[stateOf(x)],detail)
 dlg.className='caseDrawer';dlg.removeAttribute?.('data-expanded')
 dlg.setAttribute?.('aria-label',x.title)
 const head=dlg.querySelector('.dh')
 head.insertAdjacentHTML?.('afterbegin',btn('展開整頁','togglePlanSize(this)','btn sizeToggle')+btn('編輯',"edit('"+id+"')",'link','pen'))
}
function planFields(x,field){
 x={...x,qualification:conditionText(x),preparation:preparationText(x)}
 return `<div class="caseFields">${criteriaFields(x)}<label class="field">投件資格<textarea name="qualification" rows="3">${esc(x.qualification)}</textarea></label><label class="field">提案要準備的事項（每行一項，可在行末附網址）<textarea name="preparation" rows="5" placeholder="提案簡報 https://…">${esc(x.preparation)}</textarea></label>${field('brief','簡介',2)}${field('official','官網或主辦單位網址','url','placeholder="https://"')}<label class="field">待確認項目（每行一項）<textarea name="review" rows="4">${esc((x.review||[]).join('\n'))}</textarea></label></div>`
}

function togglePlanSize(button){
 const full=dlg.toggleAttribute('data-expanded')
 button.textContent=full?'返回側欄':'展開整頁'
 button.setAttribute('aria-pressed',String(full))
}
function preparationText(x){
 const items=[...(x.check||[]),...(planInfo[x.id]?.review||[]).slice(1),strategy[x.id]?.[3]]
 return x.preparation?.trim()||unique(items.filter(Boolean)).join('\n')||'整理提案摘要、執行時程與團隊分工\n核對報名表及附件格式'
}
function preparationView(x,links){
 const tasks=preparationText(x).split('\n').filter(t=>t.trim()).map(t=>{
 const url=t.match(/https?:\/\/[^\s]+/i)?.[0]
 return '<li>'+esc(url?t.replace(url,''):t)+(url?ext(url,'開啟連結'):'')+'</li>'
 }).join('')
 const refs=links.filter(a=>/^https?:\/\//i.test(a.url)).map(a=>ext(a.url,esc(a.title)))
 return '<div class="prep"><h3>提案要準備的事項</h3><small>依專案紀錄整理，必備文件以當期簡章為準</small><ul>'+tasks+'</ul><div class="tools">'+siteAnchor(x)+relatedTab(x)+(x.url!==x.official?ext(x.url,'原始資料'):'')+unique(refs).slice(0,4).join('')+'</div></div>'
}
