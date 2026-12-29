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
const nav=['專案總覽','架構與目標','投稿紀錄','待辦清單','行事曆與甘特圖','文件與連結','財務管理','執行歷程','工作對話'],keys=['home','map','cup','task','cal','folder','money','history','file']
const status=['待評估','準備中','待處理','進行中','受阻','已投稿','入圍決選','獲選','未獲選','已完成','暫緩','不申請','待查證']
const applied=x=>status.slice(5,9).includes(x.status),opp=x=>topics.slice(1,4).includes(x.type),closed=x=>applied(x)||['已完成','暫緩','不申請','待查證'].includes(x.status),todo=x=>(opp(x)||['任務','風險','里程碑','決策'].includes(x.type))&&!closed(x)
let data={rows:seed,log:[]},rows=seed,rev='',page=0,mode=0,filter='',group='',person='',query='',busy=false,ready=false,tm
const local=location.protocol==='file:',today=()=>new Date(Date.now()+28800000).toISOString().slice(0,10),by=id=>rows.find(x=>x.id===id),dueSort=(a,b)=>(a.due||'z').localeCompare(b.due||'z')||['高','中','低'].indexOf(a.priority)-['高','中','低'].indexOf(b.priority),tasks=()=>rows.filter(todo).sort(dueSort),next=()=>tasks().filter(x=>x.due),days=x=>Math.round((Date.parse(x.due.slice(0,10))-Date.parse(today()))/86400000),over=x=>Date.parse(x.due+(dayOnly(x.due)?'T23:59:59':'')+'+08:00')<Date.now()
let month=(next()[0]?.due||today()).slice(0,7)
function toast(t){clearTimeout(tm);$('#toast').textContent=t;$('#toast').hidden=false;tm=setTimeout(()=>$('#toast').hidden=true,2600)}
async function init(){
 try{if(local){data=JSON.parse(localStorage.shanmate||'null')||data}
 else{let r=await fetch('/api',{cache:'no-store'});if(!r.ok)throw Error();rev=r.headers.get('etag')||'';data=(await r.json())||data}
 data=mergeLibrary(upgrade(data));rows=data.rows;month=(next().find(x=>!over(x))?.due||today()).slice(0,7);setRoute();ready=true
 }catch{ready=false}
 render()
}
async function change(x,del=false,stay=false){
 if(!ready||busy)return;busy=true
 const old=by(x.id),action=del?'移至回收區':old?'更新':'新增'
 const d={sourceRevision:2,rows:rows.filter(y=>y.id!==x.id),log:[{time:new Date().toISOString(),action,title:x.title,id:x.id,old},...data.log]}
 if(!del)d.rows.splice(old?rows.indexOf(old):0,0,x)
 try{
 if(local)localStorage.shanmate=JSON.stringify(d)
 else{let r=await fetch('/api',{method:'PUT',headers:{'content-type':'application/json','if-match':rev||'new'},body:JSON.stringify(d)});if(!r.ok)throw Error(r.status===409?'另一個視窗已更新。請保留輸入內容並重新整理。':'儲存失敗，請確認連線或資料大小。');rev=r.headers.get('etag')}
 data=d;rows=d.rows;dlg.close();render();if(stay)show(x.id);else toast('已'+action+' · '+(local?'此瀏覽器':'雲端同步完成'))
 }catch(e){alert(e.message);render()}finally{busy=false}
}
const pill=(t,c='')=>'<span class="badge '+c+'">'+esc(t)+'</span>',st=x=>pill(x.status,({待評估:'gray',準備中:'gold',受阻:'red',待處理:'gray',入圍決選:'purple',已投稿:'blue',暫緩:'gray',未獲選:'gray'})[x.status]),countdown=x=>pill(over(x)?'已逾期':days(x)?'剩 '+days(x)+' 天':'今天截止',over(x)||days(x)<=3?'red':days(x)<=21?'gold':'')
const fmt=d=>(d||'未排期').replace('T',' ').replaceAll('-','/'),empty=t=>'<div class="empty">'+t+'</div>',ext=(u,t='查看來源')=>/^https?:\/\//i.test(u)?'<a class="btn" target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+I('link')+t+'</a>':''
function menu(){document.body.classList.toggle('menu')}
const routes=['overview','goals','submissions','tasks','calendar','sources','finance','history','chats']
function setRoute(){
 const [slug,tab]=String(location.hash||'').slice(1).split('/')
 const i=routes.indexOf(slug)
 if(i>=0){page=i;mode=Number.isInteger(+tab)&&+tab>=0&&+tab<([1,1,7,5,2,2,1,4,1][page])?+tab:0}
}
function go(p,m=0,g=''){scopeSM='';if(window.history)window.history.replaceState(null,'','#'+routes[p]+'/'+m);page=p;mode=m;group=g;query=filter=person='';document.body.classList.remove('menu');dlg.close();render();window.scrollTo(0,0)}
if(window.addEventListener)window.addEventListener('hashchange',()=>{setRoute();go(page,mode)})
function render(){
 $('aside').innerHTML='<button class="logo" onclick="go(0)"><img src="LOGOPNG" alt="">ShanMate</button>'+nav.map((n,i)=>(i===0?'<div class="caption">工作空間</div>':i===5?'<div class="caption">專案資源</div>':'')+btn(n+(i===3?'<small>'+tasks().length+'</small>':''),'go('+i+')','nav '+(page===i?'on':''),keys[i])).join('')+'<div style="flex:1;min-height:45px"></div>'+btn('匯出與備份','backup()','nav','down')+'<div class="foot row"><div class="avatar">揪</div><div><b>揪山心</b><br><small>私人工作空間</small></div></div>'
 $('header').innerHTML=ico('menu','選單','menu()','mobile')+'<span class="muted desk">ShanMate</span><span class="muted desk">/</span><b>'+nav[page]+'</b>'+btn('<span>搜尋專案內容</span><span class="push key">⌘ K</span>','searchBox()','search push','search')+ico('bell','截止提醒','alerts()',next().some(x=>days(x)<=21)?'alert':'')+'<img class="mark" src="LOGOPNG" alt="ShanMate">'
 $('main').innerHTML=(!ready?'<div class="note">雲端資料讀取失敗，目前僅顯示初始資料。'+btn('重試','init()')+'</div>':'')+'<div class="head"><h1>'+nav[page]+'</h1>'+btn('新增項目',page===8?'addChat()':'edit()','primary','plus')+'</div>'+[home,architecture,submissions,list,calendar,files,budget,historyView,archivePane][page]()
}
function panel(title,icon,content,more=''){return '<section class="panel"><div class="line"><h2>'+I(icon)+title+'</h2>'+more+'</div>'+content+'</section>'}
function item(x,d=false){
 const f=d?x.due?.slice(0,10):'',icon=opp(x)?'cup':x.type==='文件'?'file':x.type==='收支'?'money':'task'
 return btn((f?'<span class="date"><small>'+Number(f.slice(5,7))+' 月</small>'+f.slice(-2)+'</span>':'<span class="tile '+(icon==='file'?'blue':icon==='cup'?'gold':'')+'">'+I(icon)+'</span>')+'<span><b>'+esc(x.title)+'</b><small>'+esc([x.type,...(d?[x.focus?'優先 · '+x.status:x.status,fmt(x.due)]:[x.group,x.date?fmt(x.date):'']),x.owner].filter(Boolean).join(' · '))+'</small></span><span class="push">'+(f?countdown(x):st(x))+'</span>',"show('"+x.id+"')",'item')
}
const items=(a,d=false)=>a.map(x=>item(x,d)).join('')||empty('目前沒有符合的項目'),more=p=>btn('查看全部','go('+p+')','link')
function home(){
 const done=rows.filter(x=>['任務','里程碑','風險'].includes(x.type)&&x.status==='已完成')
 return '<section class="hero"><div class="sunLine">揪山心</div><h2>ShanMate</h2><p>選對路，找對人，平安下山。</p><div class="tools">'+btn('架構與目標','go(1)','heroBtn','map')+'<a class="heroBtn appLink" href="'+webApp+'" rel="noopener noreferrer" target="_blank">Web App '+I('arrow')+'</a></div></section><div class="stats">'+[['task','待辦事項',tasks().length,3,''],['cup','已投稿件',rows.filter(x=>opp(x)&&applied(x)).length,2,'gold'],['flag','已完成任務',done.length,7,'blue'],['folder','專案文件',rows.filter(x=>x.type==='文件').length,5,'purple']].map(([ic,n,k,p,c])=>btn('<span class="tile '+c+'">'+I(ic)+'</span><span><small>'+n+'</small><strong>'+k+'</strong></span>','go('+p+(p===2?',1':'')+')','')).join('')+'</div><div class="cols"><div>'+panel('近期截止','cal',items(next().slice(0,4),true),btn('甘特圖','go(4,1)','link','gantt'))+panel('近期更新','history',items([...new Set([...data.log.map(l=>by(l.id)),...rows.filter(x=>x.date).sort((a,b)=>b.date.localeCompare(a.date))].filter(Boolean))].slice(0,5)),more(7))+'</div><div>'+panel('任務進度','chart',streams.map((g,i)=>{
 let a=rows.filter(x=>x.group===g&&['任務','里程碑','風險'].includes(x.type)),n=a.filter(x=>x.status==='已完成').length
 return a.length?'<div class="progress"><div class="line">'+btn(g,'go(3,2,streams['+i+'])','')+'<b>'+n+' / '+a.length+'</b></div><div class="bar"><div style="width:'+100*n/a.length+'%;background:'+['#316545','#5c865a','#a8b65f','#de9149','#397a71','#769158','#b96943'][i]+'"></div></div></div>':''
 }).join('')+'<small>依完成筆數統計，含里程碑與風險。</small>')+panel('優先投件','cup',items(rows.filter(x=>opp(x)&&x.focus&&!closed(x)).sort(dueSort)),more(2))+'</div></div>'
}
function architecture(){return '<div class="tools filters">'+btn('運作機制全文','readTab(1)','btn','file')+btn('研究與提案索引','go(5,1)','btn','folder')+ext(webApp,'測試站')+'</div><div class="intro">從規劃路線、揪團交通到平安下山，讓不同角色沿用同一份行程。</div>'+rows.filter(x=>x.type==='專案架構').map(x=>panel(esc(x.title),'mount','<p class="desc">'+esc(x.body)+'</p>'+btn('內容與來源',"show('"+x.id+"')",'link'))).join('')+panel('里程碑與風險','flag',items(rows.filter(x=>['里程碑','風險','決策'].includes(x.type))))}
function tabs(names){return '<div class="tools filters">'+names.map((t,i)=>btn(t,'mode='+i+';if(window.history)window.history.replaceState(null,null,\'#\'+routes[page]+\'/\'+mode);render()','tog '+(mode===i?'on':''))).join('')+'</div>'}
function submissions(){
 let a=rows.filter(opp).filter(x=>[true,applied(x),x.focus&&!closed(x),x.status==='待評估',x.status==='待查證',['暫緩','不申請'].includes(x.status),!x.focus&&['準備中','進行中','受阻','待處理'].includes(x.status)][mode]).sort((a,b)=>Number(applied(b))-Number(applied(a))||dueSort(a,b))
 return tabs(['全部','已投稿','優先投件','待評估','待查證','暫緩與不申請','其他進行中'])+'<p class="intro">已投稿依主辦公告或團隊自述標示。點「查看內容與附件」可比對工作稿、原始對話及相關簡報。</p>'+ (a.map(x=>'<article class="panel"><div class="line"><div class="tools">'+st(x)+pill(x.type,'gray')+(x.evidence?pill(x.evidence,'blue'):'')+'</div><small>'+(x.due?'截止 '+fmt(x.due):x.date?'紀錄 '+fmt(x.date):'日期待確認')+'</small></div><h2>'+esc(x.title)+'</h2><p class="desc">'+esc(x.body)+'</p><div class="tools">'+btn('查看內容與附件',"show('"+x.id+"')",'primary','file')+([10,11,12,13,14].includes(refs[x.id])?relatedTab(x):'')+ext(x.url,'相關連結')+btn('編輯',"edit('"+x.id+"')")+'</div>'+rows.filter(y=>y.type==='文件'&&y.ref===x.id).map(y=>item(y)).join('')+'</article>').join('')||empty('目前沒有符合的案件'))
}
const opts=(arr,v)=>arr.map(k=>'<option '+(v===k?'selected':'')+'>'+esc(k)+'</option>').join(''),sel=(arr,v,f,t)=>'<select aria-label="'+t+'" onchange="'+f+'=this.value;render()"><option value="">'+t+'</option>'+opts(arr,v)+'</select>'
function list(){
 let a=rows.filter(x=>[todo(x),todo(x),todo(x)||['任務','風險','里程碑','決策'].includes(x.type),todo(x)&&opp(x),todo(x)&&x.focus][mode]&&(!filter||x.status===filter)&&(!group||x.group===group)&&(!person||x.owner===person)).sort(dueSort)
 let s=tabs(['待辦清單','任務看板','全部工作','投件排程','優先投件'])+'<div class="tools filters">'+sel(status,filter,'filter','全部狀態')+sel(streams,group,'group','全部類別')+sel([...new Set(rows.map(x=>x.owner).filter(Boolean))],person,'person','全部負責人')+btn('匯出日曆','ics()','btn push','cal')+'</div><p class="intro">依截止時間排序（台灣時間），未排期列於最後。待評估為外部候選，申請資格與意願待確認。日期依 12 月專案紀錄與公告，僅列日期者須再確認收件時刻。</p>'
 if(mode===1)return s+'<div class="board">'+['尚未開始','進行中','受阻'].map((n,i)=>'<div class="lane"><h3>'+n+'</h3>'+a.filter(x=>(x.status==='受阻'?2:['進行中','準備中'].includes(x.status)?1:0)===i).map(x=>'<div class="card">'+btn(esc(x.title),"show('"+x.id+"')",'wrap')+'<p class="desc">'+fmt(x.due)+'</p>'+st(x)+' '+btn('調整',"edit('"+x.id+"')",'link')+'</div>').join('')+'</div>').join('')+'</div>'
 const other=mode===3&&!group&&!filter&&!person?rows.filter(x=>opp(x)&&x.status==='暫緩'&&x.due).sort(dueSort):[]
 return s+(['有截止時間','未排期'].map((n,i)=>{let b=a.filter(x=>!!x.due===!i);return b.length?panel(n+' · '+b.length,i?'task':'clock',b.map(x=>'<div class="row">'+(!opp(x)?'<input type="checkbox" aria-label="完成工作" onchange="toggle(\''+x.id+'\')" '+(x.status==='已完成'?'checked':'')+'>':'')+'<div style="flex:1;min-width:0">'+item(x,!!x.due&&!closed(x))+'</div>'+pill(x.priority+'優先',x.priority==='高'?'red':'gray')+'</div>').join('')):''}).join('')||empty('沒有符合條件的工作'))+(other.length?panel('暫緩申請 · 僅供參考','clock','<p class="intro">前次資料顯示尚未成立公司。請先核對登記資格，以下期限不計入日曆提醒。</p>'+items(other,true)):'')
}
function toggle(id){let x=by(id);change({...x,status:x.status==='已完成'?'待處理':'已完成',date:x.status==='已完成'?'':today()})}
function calendar(){
 if(mode===1)return gantt()
 let [y,m]=month.split('-').map(Number),n=new Date(y,m,0).getDate(),k=new Date(y,m-1,1).getDay()
 let s=calendarTabs()+'<div class="panel calendar"><div class="line">'+ico('left','上個月','shift(-1)')+'<h2>'+y+' 年 '+m+' 月</h2>'+ico('right','下個月','shift(1)')+'</div><div class="cal">'+[...'日一二三四五六'].map(t=>'<center>'+t+'</center>').join('')
 for(let j=1-k;j<=Math.ceil((n+k)/7)*7-k;j++){let day=month+'-'+String(j).padStart(2,'0');s+='<div class="day">'+(j<1||j>n?'':btn(j,"edit('', '"+day+"')",today()===day?'badge':'')+rows.filter(x=>((x.start===day||x.due?.startsWith(day))&&!['暫緩','不申請'].includes(x.status))||x.date===day).sort(dueSort).map(x=>btn((x.due?.startsWith(day)?(x.due.slice(11)||'當日')+' ':x.start===day?'開始 ':'紀錄 ')+esc(x.title),"show('"+x.id+"')",'event '+(closed(x)?'gray':''))).join(''))+'</div>'}
 return s+'</div></div><div class="tools">'+btn('本月','month=today().slice(0,7);render()')+btn('匯出待辦日曆','ics()')+'<small>點日期可新增項目。時間採台灣時區。</small></div>'
}
function shift(n){let [a,b]=month.split('-').map(Number);month=new Date(Date.UTC(a,b-1+n,1)).toISOString().slice(0,7);render()}
function files(){const head=tabs(['專案檔案','文件總彙整 · 18 分頁']);if(mode===1)return head+libraryPage();return head+'<div class="tools">'+btn('瀏覽總彙整','go(5,1)','primary','folder')+ext(webApp,'Web App 測試站')+'</div><div class="note"><b>初始資料範圍</b>　五份簡報與看板，共 84 頁。另收錄七則工作對話、87 個檔名與 127 個不同網址。文件日期採最後更新日，並非送件日期。</div>'+panel('工作對話與來源','history',items(rows.filter(x=>x.type==='工作對話')),more(8))+panel('簡報與文件','folder','<p class="intro">點選文件可讀取文字、查看關聯案件或開啟原檔。逐頁文字依圖層順序擷取，圖表與版面請以原檔為準。</p>'+items(rows.filter(x=>x.type==='文件')),btn('搜尋內文','searchBox()','link','search'))+panel('其他來源與附件','link',items(rows.filter(x=>!['文件','工作對話'].includes(x.type)&&(x.url||x.file))))}
function budget(){let a=rows.filter(x=>x.type==='收支');return panel('實際收支','money','<h2>NT$ '+a.reduce((s,x)=>s+Number(x.amount||0),0).toLocaleString()+'</h2>'+ (a.map(x=>'<div class="row">'+item(x)+'<b>'+Number(x.amount).toLocaleString()+'</b></div>').join('')||empty('尚未記帳。新增收支時，收入填正數，支出填負數。')))+items(rows.filter(x=>x.id==='a3'))}
function historyView(){return tabs(['執行成果','異動紀錄','回收區','工作對話'])+(mode===3?panel('工作對話','history','<p class="intro">收錄工作對話的摘要、檔名、連結與歷史段落。</p>'+items(rows.filter(x=>x.type==='工作對話')),btn('加入對話','addChat()','link','plus')):mode===0?panel('已完成與投稿紀錄','history',items(rows.filter(x=>x.status==='已完成'||applied(x)).sort((a,b)=>(b.date||'').localeCompare(a.date||'')))):panel('紀錄','history',data.log.map((l,i)=>mode===2&&(l.action!=='移至回收區'||by(l.id)||data.log.find(y=>y.id===l.id)!==l)?'':'<div class="item"><span><b>'+l.action+' · '+esc(l.title)+'</b><small>'+new Date(l.time).toLocaleString('zh-TW',{timeZone:'Asia/Taipei'})+'</small></span>'+(l.old?btn('還原此版本','restore('+i+')','link push'):'')+'</div>').join('')||empty('尚無紀錄')))}
function restore(i){if(confirm('將還原異動前的內容，現有版本也會保留於紀錄中。'))change(data.log[i].old)}

