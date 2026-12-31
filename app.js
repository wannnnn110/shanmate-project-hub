const $=s=>document.querySelector(s),dlg=$('#modal'),esc=x=>String(x??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const icons={
pen:'M4 16 16 4q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM14 6l4 4',gantt:'M3 3V21H22M7 6H13M10 11H19M14 16H21',arrow:'M5 19L19 5M6 5H19V18',
home:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15M15 6v15',
cup:'M7 3h10v6a5 5 0 1 1-10 0z M7 5H3q0 7 5 7M17 5h4q0 7-5 7M12 14v6M8 21h8',
task:'M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6q0-2 2-2h9 M8 11l4 4L22 4',
cal:'M4 5h16q1 0 1 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 1-2M7 3v4M17 3v4M3 10h18M8 14h1m3 0h1m3 0h1M8 17h1m3 0h1',
folder:'M3 5q0-1 2-1h5l2 3h8q1 0 1 2v9q0 2-2 2H5q-2 0-2-2z M3 10h18',
history:'M3 4v6h6 M3 10a9 9 0 1 1 1 7 M12 7v5l3 2',
money:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M15 8H11a2 2 0 0 0 0 4h2a2 2 0 0 1 0 4H9M12 6v12',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
bell:'M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 20q2 3 4 0',
plus:'M5 12h14M12 5v14',menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14M19 5L5 19',
flag:'M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',chart:'M5 20v-6M12 20V4M19 20V9',
file:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h5',link:'M10 14l4-4M8 10l-3 3a4 4 0 0 0 6 6l3-3M14 14l5-5a4 4 0 0 0-6-6L9 7',
cloud:'M7 19h11a4 4 0 0 0 0-8A7 7 0 0 0 4 10a5 5 0 0 0 3 9M9 12l2 2 4-4',
clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l4 2',
mount:'M2 20L10 5l5 9 3-5 5 11zM7 11l3 2 3-2',left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5'}
const I=k=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+icons[k]+'"/></svg>',btn=(t,fn,cl='btn',ic='')=>'<button type="button" class="'+cl+'" onclick="'+fn+'">'+(ic?I(ic):'')+t+'</button>',ico=(ic,t,f,cl='')=>'<button class="icon '+cl+'" title="'+t+'" aria-label="'+t+'" onclick="'+f+'">'+I(ic)+'</button>'
const nav=['專案總覽','產品與服務','計畫/獎賽投件','待辦清單','行事曆與甘特圖','文件與連結','財務管理','執行歷程','工作對話'],keys=['home','map','cup','task','cal','folder','money','history','file']
const status=['待評估','準備中','待處理','進行中','受阻','已投稿','入圍決選','獲選','未獲選','已完成','暫緩','不申請','待查證']
const applied=x=>status.slice(5,9).includes(x.status),opp=x=>topics.slice(1,4).includes(x.type),closed=x=>applied(x)||['已完成','暫緩','不申請','待查證'].includes(x.status),todo=x=>(opp(x)||['任務','風險','里程碑','決策'].includes(x.type))&&!closed(x)
let data={rows:seed,log:[]},rows=seed,rev='',page=0,mode=0,filter='',group='',person='',query='',busy=false,ready=false,tm
const local=location.protocol==='file:',today=()=>new Date(Date.now()+28800000).toISOString().slice(0,10),by=id=>rows.find(x=>x.id===id),dueSort=(a,b)=>(a.due||'z').localeCompare(b.due||'z')||['高','中','低'].indexOf(a.priority)-['高','中','低'].indexOf(b.priority),tasks=()=>rows.filter(todo).sort(dueSort),next=()=>tasks().filter(x=>x.due),days=x=>Math.round((Date.parse(x.due.slice(0,10))-Date.parse(today()))/86400000),over=x=>Date.parse(x.due+(dayOnly(x.due)?'T23:59:59':'')+'+08:00')<Date.now()
let month=(next()[0]?.due||today()).slice(0,7)
function toast(t){clearTimeout(tm);$('#toast').textContent=t;$('#toast').hidden=false;tm=setTimeout(()=>$('#toast').hidden=true,2600)}
async function init(){
 try{if(local){data=JSON.parse(localStorage.shanmate||'null')||data}
 else{let r=await fetch('/api',{cache:'no-store'});if(!r.ok)throw Error();rev=r.headers.get('x-rev')||'';data=(await r.json())||data}
 data=migrate(mergeLibrary(upgrade(data)));rows=data.rows;setRoute();month=(activePlans().find(x=>x.due&&!over(x))?.due||today()).slice(0,7);ready=true
  }catch{ready=false;data=migrate(mergeLibrary(upgrade(data)));rows=data.rows;setRoute()}
 render()
}
async function change(x,del=false,stay=false){
 if(!ready||busy)return;busy=true
 const batch=Array.isArray(x),updates=batch?x:[x],action=batch?'批次整理':del?'移至回收區':by(x.id)?'更新':'新增'
 const ids=new Map(updates.map(y=>[y.id,y])),stamp=new Date().toISOString()
 const d={sourceRevision:2,organized:true,rows:rows.filter(y=>!del||!ids.has(y.id)).map(y=>ids.get(y.id)||y),log:[...updates.map(y=>({time:stamp,action,title:y.title,id:y.id,old:by(y.id)})),...data.log]}
 if(!del)d.rows.unshift(...updates.filter(y=>!by(y.id)))
 try{
 if(local)localStorage.shanmate=JSON.stringify(d)
 else{let r=await fetch('/api',{method:'PUT',headers:{'content-type':'application/json','x-rev':rev||'new'},body:JSON.stringify(d)});if(!r.ok)throw Error(r.status===409?'另一個視窗已更新。請保留輸入內容並重新整理。':'儲存失敗，請確認連線或資料大小。');rev=r.headers.get('x-rev')||''}
 const expanded=dlg.hasAttribute?.("data-expanded"),previousTop=dlg.scrollTop,opened=stay&&dlg.className==='caseDrawer'?[...(dlg.querySelectorAll?.('.subnote[open]')||[])].map(el=>el.querySelector('summary').textContent.split(' · ')[0]):[]
 data=d;rows=d.rows;if(batch)chosen.clear();if(del)chosen.delete(x.id);dlg.close();render();if(stay){show(x.id);if(opp(x)){if(expanded)togglePlanSize(dlg.querySelector(".sizeToggle"));for(const el of dlg.querySelectorAll?.('.subnote')||[])el.open=opened.includes(el.querySelector('summary').textContent.split(' · ')[0]);dlg.scrollTop=previousTop}}else toast('已'+action+' · '+(local?'此瀏覽器':'雲端同步完成'))
 }catch(e){alert(e.message);render()}finally{busy=false}
}
const pill=(t,c='')=>'<span class="badge '+c+'">'+esc(t)+'</span>',st=x=>pill(stepLabel(x),({待評估:'gray',準備中:'gold',受阻:'red',待處理:'gray',入圍決選:'purple',已投稿:'blue',暫緩:'gray',未獲選:'gray'})[x.status]),countdown=x=>pill(over(x)?'已逾期':days(x)?'剩 '+days(x)+' 天':'今天截止',over(x)||days(x)<=3?'red':days(x)<=21?'gold':'')
const fmt=d=>(d||'未排期').replace('T',' ').replaceAll('-','/'),empty=t=>'<div class="empty">'+t+'</div>',ext=(u,t='查看來源')=>/^https?:\/\//i.test(u)?'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+I('link')+t+'</a>':''
function menu(){document.body.classList.toggle('menu')}
const routes=['overview','goals','submissions','tasks','calendar','sources','finance','history','chats']
function setRoute(){
 const [slug,tab]=String(location.hash||'').slice(1).split('/')
 const i=routes.indexOf(slug)
 if(i>=0){page=i;mode=Number.isInteger(+tab)&&+tab>=0&&+tab<([2,1,5,5,2,2,1,4,1][page])?+tab:0}
}
function go(p,m=0,g=''){scopeSM='';if(p!==2||page!==2){planSearch=planKind=tagChoice='';sortDue=0;onlyStrategy=false}if(p!==5)clearAssets();if(window.history)window.history.replaceState(null,'','#'+routes[p]+'/'+m);page=p;mode=m;group=g;query=filter=person='';document.body.classList.remove('menu');dlg.close();if(p===0)switchHome(m);else render();window.scrollTo(0,0)}
if(window.addEventListener)window.addEventListener('hashchange',()=>{setRoute();go(page,mode)})
function panel(title,icon,content,more=''){return '<section class="panel"><div class="line"><h2>'+I(icon)+title+'</h2>'+more+'</div>'+content+'</section>'}
function item(x,d=false){
 const f=d?x.due?.slice(0,10):'',icon=opp(x)?'cup':x.type==='文件'?'file':x.type==='收支'?'money':'task'
 return btn((f?'<span class="date"><small>'+Number(f.slice(5,7))+' 月</small>'+f.slice(-2)+'</span>':'<span class="tile '+(icon==='file'?'blue':icon==='cup'?'gold':'')+'">'+I(icon)+'</span>')+'<span><b>'+esc(x.title)+'</b><small>'+esc([x.type,...(d?[x.focus?'優先 · '+x.status:x.status,fmt(x.due)]:[x.group,x.date?fmt(x.date):'']),x.owner].filter(Boolean).join(' · '))+'</small></span><span class="push">'+(f?countdown(x):st(x))+'</span>',"show('"+x.id+"')",'item')
}
const items=(a,d=false)=>a.map(x=>item(x,d)).join('')||empty('目前沒有符合的項目'),more=p=>btn('查看全部','go('+p+')','link')
function tabs(names){return '<div class="tools filters">'+names.map((t,i)=>btn(t,'mode='+i+';if(window.history)window.history.replaceState(null,null,\'#\'+routes[page]+\'/\'+mode);render()','tog '+(mode===i?'on':''))).join('')+'</div>'}
const opts=(arr,v)=>arr.map(k=>'<option value="'+esc(k)+'" '+(v===k?'selected':'')+'>'+esc(k==='已投稿'?'已投件':k)+'</option>').join(''),sel=(arr,v,f,t)=>'<select aria-label="'+t+'" onchange="'+f+'=this.value;render()"><option value="">'+t+'</option>'+opts(arr,v)+'</select>'
function list(){
 let a=rows.filter(x=>[todo(x),todo(x),todo(x)||['任務','風險','里程碑','決策'].includes(x.type),todo(x)&&opp(x),todo(x)&&x.focus][mode]&&(!filter||x.status===filter)&&(!group||x.group===group)&&(!person||x.owner===person)).sort(dueSort)
 let s=tabs(['待辦清單','任務看板','全部工作','投件排程','優先投件'])+'<div class="tools filters">'+sel(status,filter,'filter','全部狀態')+sel(streams,group,'group','全部類別')+sel([...new Set(rows.map(x=>x.owner).filter(Boolean))],person,'person','全部負責人')+btn('匯出日曆','ics()','btn push','cal')+'</div><p class="intro">依截止時間排序（台灣時間），未排期列於最後。待評估為外部候選，申請資格與意願待確認。日期依 12 月專案紀錄與公告，僅列日期者須再確認收件時刻。</p>'
 if(mode===1)return s+'<div class="board">'+['尚未開始','進行中','受阻'].map((n,i)=>'<div class="lane"><h3>'+n+'</h3>'+a.filter(x=>(x.status==='受阻'?2:['進行中','準備中'].includes(x.status)?1:0)===i).map(x=>'<div class="card">'+btn(esc(x.title),"show('"+x.id+"')",'wrap')+'<p class="desc">'+fmt(x.due)+'</p>'+st(x)+' '+btn('調整',"edit('"+x.id+"')",'link')+'</div>').join('')+'</div>').join('')+'</div>'
 const other=mode===3&&!group&&!filter&&!person?rows.filter(x=>opp(x)&&x.status==='暫緩'&&x.due).sort(dueSort):[]
 return s+(['有截止時間','未排期'].map((n,i)=>{let b=a.filter(x=>!!x.due===!i);return b.length?panel(n+' · '+b.length,i?'task':'clock',b.map(x=>'<div class="row">'+(!opp(x)?'<input type="checkbox" aria-label="完成工作" onchange="toggle(\''+x.id+'\')" '+(x.status==='已完成'?'checked':'')+'>':'')+'<div style="flex:1;min-width:0">'+item(x,!!x.due&&!closed(x))+'</div>'+pill(x.priority+'優先',x.priority==='高'?'red':'gray')+'</div>').join('')):''}).join('')||empty('沒有符合條件的工作'))+(other.length?panel('暫緩申請 · 僅供參考','clock','<p class="intro">前次資料顯示尚未成立公司。請先核對登記資格，以下期限不計入日曆提醒。</p>'+items(other,true)):'')
}
function toggle(id){let x=by(id);change({...x,status:x.status==='已完成'?'待處理':'已完成',date:x.status==='已完成'?'':today()})}
function calendar(){
 if(page===4&&mode===1)return gantt()
 let [y,m]=month.split('-').map(Number),n=new Date(y,m,0).getDate(),k=new Date(y,m-1,1).getDay()
 let s=calendarTabs()+'<div class="panel calendar"><div class="line">'+ico('left','上個月','shift(-1)')+'<h2>'+y+' 年 '+m+' 月</h2>'+ico('right','下個月','shift(1)')+'</div><div class="cal">'+[...'日一二三四五六'].map(t=>'<center>'+t+'</center>').join('')
 for(let j=1-k;j<=Math.ceil((n+k)/7)*7-k;j++){let day=month+'-'+String(j).padStart(2,'0');s+='<div class="day">'+(j<1||j>n?'':btn(j,"edit('', '"+day+"','','競賽')",today()===day?'badge':'')+scheduleRows().filter(x=>((x.start===day||x.due?.startsWith(day))&&!['暫緩','不申請'].includes(x.status))||x.date===day).sort(dueSort).map(x=>btn((x.due?.startsWith(day)?(x.due.slice(11)||'當日')+' ':x.start===day?'開始 ':'紀錄 ')+esc(x.title),"show('"+x.id+"')",'event '+(stateOf(x)===4?'assessing':closed(x)?'gray':''))).join(''))+'</div>'}
 return s+'</div></div><div class="tools">'+btn('本月','month=today().slice(0,7);render()')+btn('匯出投件截止日','ics()')+'<small>點日期可新增投件。時間採台灣時區。</small></div>'
}
function shift(n){let [a,b]=month.split('-').map(Number);month=new Date(Date.UTC(a,b-1+n,1)).toISOString().slice(0,7);render()}
function budget(){let a=rows.filter(x=>x.type==='收支');return panel('實際收支','money','<h2>NT$ '+a.reduce((s,x)=>s+Number(x.amount||0),0).toLocaleString()+'</h2>'+ (a.map(x=>'<div class="row">'+item(x)+'<b>'+Number(x.amount).toLocaleString()+'</b></div>').join('')||empty('尚未記帳。新增收支時，收入填正數，支出填負數。')))+items(rows.filter(x=>x.id==='a3'))}
function historyView(){return tabs(['執行成果','異動紀錄','回收區','工作對話'])+(mode===3?panel('工作對話','history','<p class="intro">收錄工作對話的摘要、檔名、連結與歷史段落。</p>'+items(rows.filter(x=>x.type==='工作對話')),btn('加入對話','addChat()','link','plus')):mode===0?panel('已完成與投稿紀錄','history',items(rows.filter(x=>x.status==='已完成'&&!x.listed&&!x.id.startsWith('url-')||applied(x)).sort((a,b)=>(b.date||'').localeCompare(a.date||'')))):panel('紀錄','history',data.log.map((l,i)=>mode===2&&(l.action!=='移至回收區'||by(l.id)||data.log.find(y=>y.id===l.id)!==l)?'':'<div class="item"><span><b>'+l.action+' · '+esc(l.title)+'</b><small>'+new Date(l.time).toLocaleString('zh-TW',{timeZone:'Asia/Taipei'})+'</small></span>'+(l.old?btn('還原此版本','restore('+i+')','link push'):'')+'</div>').join('')||empty('尚無紀錄')))}
function restore(i){if(confirm('將還原異動前的內容，現有版本也會保留於紀錄中。'))change(data.log[i].old)}

