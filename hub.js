const navItems=[0,1,2,5,8]
let boardMode=false,planSearch='',planKind='',viewSM='gantt'
const buckets=['','已投件','投件中','暫緩與不申請']
const headerIcons={menuMore:'M4 12h.2m7.8 0h.2m7.8 0h.2',stack:'M3 7l9-4 9 4-9 4-9-4zm0 5l9 4 9-4M3 17l9 4 9-4',star:'M12 3l2.9 5.8 6.4.9-4.6 4.6 1.1 6.4-5.8-3-5.8 3 1.1-6.4-4.6-4.6 6.4-.9z',list:'M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5',board:'M3 4h18v16H3zM9 4v16M15 4v16',chat:'M4 4h16v13h-9l-6 4v-4H4zM8 9h8M8 13h5'}
Object.assign(icons,headerIcons)
function render(){
 $('aside').innerHTML=`<button class="logo" onclick="go(0)"><img src="LOGOPNG" alt="">ShanMate</button>${navItems.map(i=>(i===0?'<div class="caption">工作空間</div>':i===5?'<div class="caption">專案資源</div>':'')+btn(nav[i],'go('+i+')','nav '+(page===i?'on':''),i===8?'chat':keys[i])).join('')}<div class="foot row"><div class="avatar">揪</div><div><b>揪山心</b><br><small>私人工作空間</small></div></div>`
 $('header').innerHTML=ico('menu','選單','menu()','mobile')+'<span class="muted desk">ShanMate</span><span class="muted desk">/</span><b>'+nav[page]+'</b>'+btn('<span>搜尋專案內容</span><span class="push key">⌘ K</span>','searchBox()','search push','search')+ico('bell','截止提醒','alerts()',activePlans().some(x=>x.due&&days(x)<=21)?'alert':'')+ico('menuMore','工作空間選項','utilities()','moreIcon')
 const create=page===1?'':page===8?btn('新增對話','addChat()','primary','plus'):page===2?btn('新增投件','newPlan()','primary','plus'):page===5?btn('新增資源','edit()','primary','plus'):btn('新增項目','edit()','primary','plus')
 $('main').innerHTML=(!ready?'<div class="note">雲端資料讀取失敗，目前僅顯示初始資料。'+btn('重試','init()')+'</div>':'')+(page===0?'':'<div class="head"><h1>'+nav[page]+'</h1>'+create+'</div>')+[home,architecture,submissions,list,calendar,files,budget,historyView,archivePane][page]()
}
function utilities(){
 pop('工作空間選項','<div class="utilities">'+btn('匯出與備份','backup()','nav','down')+btn('異動紀錄與回收區','go(7,1)','nav','history')+btn('歷史工作與一般任務','go(3,2)','nav','task')+btn('財務紀錄','go(6)','nav','money')+'</div>')
}
function newPlan(){edit('','','','競賽')}
function switchHome(n){
 mode=n
 const date=overviewRows().find(x=>x.due&&(n===1||!over(x)))?.due||overviewRows().find(x=>x.due)?.due||today()
 month=date.slice(0,7)
 if(window.history)window.history.replaceState(null,'','#overview/'+n)
 render()
}
function overviewRows(){
 return (mode===1?plans().filter(applied).sort((a,b)=>(b.due||'').localeCompare(a.due||'')):activePlans())
}
function scheduleRows(){return page===0?overviewRows():plans().filter(x=>stateOf(x)!==3)}
const isSent=x=>applied(x)&&x.status==='已投稿'
const stepLabel=x=>isSent(x)?'已投件':x.status
function jumpToPlan(id){
 const x=by(id),d=x.due||x.start||x.date
 if(!d)return show(id)
 month=d.slice(0,7);render()
 $('#schedule').scrollIntoView?.({block:'start',behavior:'smooth'})
}
function home(){
 const a=overviewRows(),done=mode===1
 const toggle=[['投件中',activePlans().length],['已投件',plans().filter(applied).length]].map(([name,n],i)=>btn(name+' <span>'+n+'</span>','switchHome('+i+')',mode===i?'current':'')).join('')
 return `<section class="hero overviewBanner"><div class="sunLine">SHANMATE　/　揪山心</div><h1>專案總覽</h1></section>
 <section class="panel homeList"><div class="line"><h2>${I('task')}待辦清單</h2><div class="switchSM">${toggle}</div></div>
 ${a.map(x=>`<div class="planLine"><button class="date" title="查看時程" onclick="jumpToPlan('${x.id}')">${x.due?'<small>'+Number(x.due.slice(5,7))+' 月</small>'+x.due.slice(8,10):I('cup')}</button><button class="planTitle" onclick="show('${x.id}')"><span><b>${esc(x.title)}</b><small>${esc([x.type,x.due?'截止 '+fmt(x.due):'截止日未提供',x.owner].filter(Boolean).join(' · '))}</small></span></button>
 ${done?st(x):`<div class="planState">${st(x)}${x.due?countdown(x):''}</div>`}${ico('pen','編輯投件',"edit('"+x.id+"')")}</div>`).join('')||empty(done?'沒有已投件紀錄':'目前沒有投件中的計畫')}
 </section><div id="schedule"><div class="line sectionTitle"><h2>${I(viewSM==='gantt'?'gantt':'cal')}投件時程</h2><div class="switchSM">${btn('甘特圖',"viewSM='gantt';render()",viewSM==='gantt'?'current':'')}${btn('行事曆',"viewSM='month';render()",viewSM==='month'?'current':'')}</div></div>
 ${viewSM==='gantt'?gantt():calendar()}</div>`
}
const product=[
 ['能力校準','選對路，做好登山準備','把登山經歷、自評和 GPX 紀錄，放在路線的里程、爬升、天數與技術地形旁一起看。山友可以看出哪一段最吃力，以及出發前還需要哪些練習。','行程結束後，用實際行走紀錄更新能力檔案，讓下次選路更貼近自己的狀態。能力落差提示供行前判斷，無法保證登頂安全。','路線比較','能力檔案','行前清單'],
 ['智慧揪團與交通協作','找對人，也找到合適的交通','領隊設定日期、步調和入隊條件，山友自行決定揭露哪些能力資訊。成團後沿用同一份行程，分別確認去回程、上下車地點、座位和裝備空間。','私人共乘以費用分攤為原則，營業接送由合法業者提供。跨路線整合、順路集合點推薦及共同詢價仍在規劃，實際車次由雙方確認。','入隊條件','共乘安排','合法接駁'],
 ['行程守護','讓留守人知道何時該聯繫','出發前邀請親友擔任留守人，約好回報節點與下山時間。途中在有訊號時回報，若超過約定時間，留守人能依最後一次更新與聯絡資訊採取行動。下山後由隊伍確認行程結束。','離線位置交換與山友接力仍待實地驗證。歷史位置須經授權才能分享，並標明定位時間及精度，不能當作即時位置或取代專業搜救。','留守邀請','途中回報','下山確認']
]
function architecture(){
 const groups=[['產品架構與研究',[1,2,3,4,5,6,7]],['競賽與計畫提案',[9,10,11,12,13,14]],['技術驗證與團隊筆記',[15,16,17]]]
 return `<section class="hero productBanner"><div class="sunLine">ShanMate</div><h2>選對路，找對人，平安下山。</h2><p>一趟行程，串起山友、領隊、接駁與留守人。</p></section>
 <div class="productBlocks">${product.map(([t,lead,a,b,...tags],i)=>`<section class="core"><div><span class="coreNo">0${i+1}</span><h2>${t}</h2><div class="tools">${tags.map(t=>pill(t,'gray')).join('')}</div></div><div><h3>${lead}</h3><p>${a}</p><p>${b}</p></div></section>`).join('')}</div>
 <details class="panel citations"><summary>資料來源 <small>依主題分類</small></summary>
 ${groups.map(([name,ids])=>`<h3>${name}</h3><div class="tools">${ids.map(i=>btn(esc(master[i].title),'readTab('+i+')','btn','file')).join('')}</div>`).join('')}
 <h3>簡報與展示看板</h3>${items(rows.filter(x=>x.doc!=null))}
 <h3>Web App 與測試對話</h3><div class="tools">${ext(webApp,'開啟 Web App')}${rows.filter(x=>chatType(x)&&[4,5,6].includes(x.src)).map(x=>btn(esc(x.title),"show('"+x.id+"')",'btn','chat')).join('')}</div></details>`
}
function movePlan(id,n){
 const x=by(id);if(!x||!opp(x)||stateOf(x)===+n)return
 const status=x.previousState&&stateOf({status:x.previousState})===+n?x.previousState:['','已投稿','準備中','暫緩'][+n]
 if(!status)return
 return change({...x,status,focus:false,previousState:x.status})
}
function planSelect(x){
 return `<select class="movePlan bucket${stateOf(x)}" aria-label="移動 ${esc(x.title)}" onchange="movePlan('${x.id}',this.value)">${categories.slice(1).map((s,i)=>`<option value="${i+1}" ${stateOf(x)===i+1?'selected':''}>${s}</option>`).join('')}</select>`
}
let draggedPlan=''
function dropPlan(e,n){
 e.preventDefault();e.currentTarget.classList.remove('dragIn')
 const id=draggedPlan;draggedPlan=''
 if(id)return movePlan(id,n)
}
function submissions(){
 const a=plans()
 return `<div class="line planNav"><div class="tools">${categories.map((t,i)=>btn(t+' <small>'+(i?a.filter(x=>stateOf(x)===i).length:a.length)+'</small>','go(2,'+i+')','tog '+(mode===i?'on':''))).join('')}</div>
 <div class="switchSM">${btn('清單','boardMode=false;render()',!boardMode?'current':'','list')}${btn('看板','boardMode=true;render()',boardMode?'current':'','board')}</div></div>
 <div class="tools filters"><input type="search" placeholder="搜尋計畫或競賽" aria-label="搜尋投件" value="${esc(planSearch)}" oninput="planSearch=this.value;paintPlans()">
 ${sel(topics.slice(1,4),planKind,'planKind','全部類型')}</div><div id="plansView">${planContent()}</div>`
}
function paintPlans(){$('#plansView').innerHTML=planContent()}
function planContent(){
 const a=plans().filter(x=>(!mode||stateOf(x)===mode)&&(!planKind||x.type===planKind)&&[x.title,x.body,x.owner,...(x.tags||[])].join(' ').toLowerCase().includes(planSearch.trim().toLowerCase()))
 function row(x){
  const count=assetsFor(x).length
  return `<article class="proposal" draggable="true" ondragstart="draggedPlan='${x.id}';event.dataTransfer.setData('text/plain',draggedPlan)" ondragend="draggedPlan=''">
  <button class="propTitle" onclick="show('${x.id}')"><b>${esc(x.title)}</b><small>${esc([x.type,stepLabel(x)!==buckets[stateOf(x)]?stepLabel(x):'',x.owner,...(x.tags||[])].filter(Boolean).join(' · '))}</small></button>
  <span class="propDate">${x.due?fmt(x.due):'未排期'}</span>
  ${btn(count+' 份',"filterAssets('plan','"+x.id+"')",'link','folder')}
  ${planSelect(x)}${ico('pen','編輯 '+esc(x.title),"edit('"+x.id+"')")}</article>`
 }
 if(boardMode)return '<div class="board proposalBoard">'+[1,2,3].map(n=>`<section class="lane" ondragover="event.preventDefault();this.classList.add('dragIn')" ondragleave="if(!this.contains(event.relatedTarget))this.classList.remove('dragIn')" ondrop="dropPlan(event,${n})"><h3>${buckets[n]}　${a.filter(x=>stateOf(x)===n).length}</h3>${a.filter(x=>stateOf(x)===n).map(row).join('')||empty('拖曳投件到這裡')}</section>`).join('')+'</div>'
 return `<div class="panel proposalTable"><div class="proposal tableHead"><span>計畫 / 獎賽</span><span>截止時間</span><span>資源</span><span>投件狀態</span></div>${a.map(row).join('')||empty('沒有符合條件的投件')}</div>`
}
