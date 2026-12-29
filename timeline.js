const windowsSM={
 base:['2026-12-28','提案盤點'],eco:['2026-12-17','看板討論'],young:['2026-12-28','提案盤點'],
 sport:['2026-12-28','提案盤點'],fet:['2026-12-28','提案盤點'],mw:['2027-02-01','預告徵件'],
 hack:['2026-07-31','徵件紀錄'],sat:['2026-10-14','驗證規劃'],soc:['2026-10-07','提案筆記']
}
let spanSM=3,scopeSM='',referenceSM=true
const calendarTabs=()=>tabs(['月曆','甘特圖'])
const serial=d=>Date.parse(d.slice(0,10))/86400000
const dateAt=n=>new Date(n*86400000).toISOString().slice(0,10)
const short=d=>d.slice(5,10).replace('-','/')
function progressSM(x){
 if(x.status==='已完成'||applied(x))return 100
 if(x.percent!=null&&x.percent!=='')return Math.min(100,Math.max(0,Number(x.percent)))
 if(x.check?.length)return Math.round(100*x.check.filter((_,i)=>x.done?.includes(i)).length/x.check.length)
 return null
}
function workSpan(x){
 const end=x.due?.slice(0,10)||x.start||x.date
 const w=referenceSM&&!x.start&&x.due&&windowsSM[x.id]
 const hint=w&&w[0]<end?w:null
 return {end,start:x.start||hint?.[0]||end,hint,pc:progressSM(x)}
}
function timingSM(x){
 const {hint,pc}=workSpan(x)
 return (x.start?' · 開始 '+fmt(x.start):hint?' · '+hint[1]+' '+fmt(hint[0])+'（參考）':'')+(pc==null?'':' · 進度 '+pc+'%')
}
function bandSM(x,first,limit){
 const {start,end,pc,hint}=workSpan(x)
 const width=limit-first,day=100/width
 let lo=serial(start),hi=serial(end)
 if(hi<first||lo>=limit)return ''
 const l=Math.max(lo,first),r=Math.min(hi+1,limit),point=hi===lo&&!x.start
 const desc=`${esc(x.title)} · ${hint?hint[1]+'起算（參考）':point?x.due?'截止':'紀錄':'排程'} ${fmt(start)}${x.due?' → '+fmt(x.due):''}${pc==null?'':' · '+pc+'%'}`
 const label=`${hint?hint[1]+' '+short(start)+' → ':point?'':short(start)+' – '}${short(end)}${x.due?.slice(11)?' '+x.due.slice(11):''}`
 const bar=point?'':`<span class="duration ${hint?'estimated':''} ${lo<first?'leftOpen':''} ${hi>=limit?'rightOpen':''}" style="left:${(l-first)*day}%;width:${(r-l)*day}%"><span style="width:${Math.max(0,Math.min(100,((hi-lo+1)*(pc||0)+100*(lo-l))/(r-l)))}%"></span></span>`
 const mark=hi>=limit?'':`<i class="diamond ${!x.due?'circle':''}" style="left:${(hi-first+.5)*day}%"></i>`
 return `<div class="gRow ${closed(x)?'archived':x.status==='受阻'?'blocked':x.focus?'focus':''}">
 <div class="gName"><button onclick="show('${x.id}')" title="${desc}"><b>${esc(x.title)}</b><small>${esc([x.owner,x.status,pc==null?'':pc+'%'].filter(Boolean).join(' · '))}</small></button>
 <button class="pencil" title="編輯排程" aria-label="編輯 ${esc(x.title)} 排程" onclick="quickTime('${x.id}')">${I('pen')}</button></div>
 <button class="track" title="${desc}" aria-label="${desc}" onclick="show('${x.id}')">${bar}${mark}<small style="${hi-first<width*.52?'left:'+Math.max(0,(hi-first+.5)*day)+'%':'right:'+Math.max(0,(limit-hi-.5)*day)+'%'}">${label}</small></button></div>`
}
function gantt(){
 const [y,m]=month.split('-').map(Number),first=serial(month+'-01'),limit=Date.UTC(y,m-1+spanSM,1)/86400000,n=limit-first
 const daysGrid=Array.from({length:n},(_,i)=>dateAt(first+i))
 const head=daysGrid.map((d,i)=>spanSM===1||d.endsWith('-01')||[8,15,22].includes(+d.slice(8))?`<span style="left:${i/n*100}%">${spanSM===1?d.slice(-2):short(d)}</span>`:'').join('')
 const now=serial(today())-first
 const wallpaper=daysGrid.map((d,i)=>`<i class="${d.endsWith('-01')?'split':(first+i+4)%7%6===0?'weekend':''}"></i>`).join('')
 const filtered=rows.filter(x=>(todo(x)||(!['不申請','暫緩'].includes(x.status)&&(x.start||x.due||x.date&&['任務','里程碑','風險','決策'].includes(x.type))))
 &&(!scopeSM||({'未結工作':todo(x),'優先投件':x.focus&&todo(x),'競賽與補助':opp(x),'已結案或待查證':closed(x)})[scopeSM])
 &&(!group||x.group===group)&&(!person||person===x.owner)).sort(dueSort)
 const unscheduled=filtered.filter(x=>!x.due&&!x.start&&todo(x))
 const bands=filtered.filter(x=>x.due||x.start||!todo(x)&&x.date).map(x=>bandSM(x,first,limit)).filter(Boolean)
 const title=spanSM===1?y+' 年 '+m+' 月':y+' / '+m+' – '+(m>10?(y+1)+' / ':'')+((m+1)%12+1)+' 月'
 const controls=`<div class="tools filters">${sel(['未結工作','優先投件','競賽與補助','已結案或待查證'],scopeSM,'scopeSM','全部項目')}${sel(streams,group,'group','全部類別')}${sel([...new Set(rows.map(x=>x.owner).filter(Boolean))],person,'person','全部負責人')}
 <label class="showRefs push"><input type="checkbox" ${referenceSM?'checked':''} onchange="referenceSM=this.checked;render()">顯示參考期間</label></div>`
 const toolbar=`<div class="tools timebar">${ico('left','上一期','shift(-spanSM)')}<h2>${title}</h2>${ico('right','下一期','shift(spanSM)')}${btn('今天','month=today().slice(0,7);render()','link')}<input type="month" aria-label="跳至月份" value="${month}" onchange="if(this.value){month=this.value;render()}">
 <div class="switchSM push">${[1,3].map(n=>btn(n===1?'單月':'三個月','spanSM='+n+';render()',n===spanSM?'current':'')).join('')}</div></div>`
 const chart=`<div class="gScroll" tabindex="0" aria-label="甘特圖，左右捲動查看完整期間"><div class="gChart ${spanSM===1?'monthly':''}">
 <div class="gRow gHead"><div class="gName">工作項目　·　${bands.length}</div><div class="ticks">${head}</div></div>
 <div class="gLines">${wallpaper}</div>${now>=0&&now<n?`<div class="nowline"><i style="left:${100*(now+.5)/n}%"></i></div>`:''}
 ${bands.join('')}</div></div>`
 return calendarTabs()+controls+`<section class="panel gantt">${toolbar}${chart}${!bands.length?empty('這段期間沒有符合條件的工作。可切換月份或調整篩選。'):''}
 <div class="legend"><span>排定期間</span><span>完成比例</span>${referenceSM?'<span class="refKey">參考期間</span>':''}<span class="dueKey">截止</span><span class="dayKey">今天</span></div>
 <small>點名稱或橫條看內容，點鉛筆排期。${referenceSM?'虛線從提案討論、驗證規劃或徵件起日算到截止，僅供參考。':''}填入開始日期後改用實線。進度依手動設定或檢核清單計算。</small>
 </section>`+(unscheduled.length?panel('尚未排期 · '+unscheduled.length,'task',`<details><summary>展開工作清單，設定起訖日</summary>${unscheduled.map(x=>`<div class="row">${item(x)}${btn('排期',"quickTime('"+x.id+"')",'link schedule')}</div>`).join('')}</details>`):'')
}

function focusPeriod(x){
 const focus=x.start||x.due
 if(focus){
  const [y,m]=month.split('-').map(Number)
  const until=new Date(Date.UTC(y,m-1+(mode===1?spanSM:1),1)).toISOString().slice(0,10)
  if(focus>=until||(x.due||focus)<month+'-01')month=focus.slice(0,7)
 }
 scopeSM=group=person=''
}
function quickTime(id){
 const x=by(id),h=workSpan(x).hint
 const input=(name,title,type,value,attrs='')=>`<label class="field">${title}<input type="${type}" name="${name}" value="${esc(value)}" ${attrs}></label>`
 pop('編輯排程',`<form id="timeForm" class="timeForm" onsubmit="applyTime(event,'${id}')">
 <p class="desc">${esc(x.title)}</p>${h?`<div class="note">參考起日為 ${fmt(h[0])}（${h[1]}）。請依實際工作安排填入開始日期。</div>`:''}
 <div class="pair">${input('start','開始日期','date',x.start)}${input('end','截止日期','date',x.due?.slice(0,10))}${input('hour','截止時刻（台灣）','time',x.due?.slice(11))}</div>
 <div class="pair">${input('owner','負責人','text',x.owner)}${input('percent','進度 %','number',x.percent,'min=0 max=100 step=1 placeholder="依檢核清單"')}</div>
 <small>只填截止日會顯示截止標記。未填進度時依檢核清單計算，已完成或已投稿的項目顯示 100%。</small></form>`,
 btn('完整編輯',"edit('"+id+"')",'link')+btn('取消','dlg.close()','btn push')+'<button form="timeForm" class="primary">儲存排程</button>')
}
async function applyTime(e,id){
 e.preventDefault()
 const {start,end,hour,owner,percent}=Object.fromEntries(new FormData(e.target))
 if(hour&&!end)return alert('請填寫截止日期')
 if(start&&end&&start>end)return alert('開始日期不能晚於截止日期')
 const x={...by(id),start,due:end+(hour?'T'+hour:''),owner,percent}
 focusPeriod(x)
 await change(x)
}
