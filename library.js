const master=MASTERDATA
const webApp='https://beishan-web-staging.yongguang-web.workers.dev/'
const newAt=seed.length
const refs={aim:1,past0:2,strategy:3,past1:4,past2:5,a3:6,hack:10,cht:11,sat:12,soc:13,eco:14,past11:15,todo10:15,t0:17,retest:17,todo4:16,ustart:9,fiti:16}
add('manual','文件','ShanMate 文件總彙整','已完成','18 個分頁，含研究、提案、參考資料和回饋紀錄。可從文件索引逐頁閱讀。',{url:master[15].link+'#heading=h.m17c8b2ufphs',group:streams[0]})
add('webapp','文件','ShanMate Web App｜測試站','已完成','首頁可瀏覽路線、找隊伍與開團入口。登入後流程及正式上線狀態尚待驗收。',{url:webApp,ref:'past3',group:streams[1]})
add('hack','競賽','2026 總統盃黑客松｜國內松','待查證','揪山心｜山域安全平台：能力評估×適配組隊×留守通報\n\n以能力與路線負荷比對、隊友配對及異常通報回應「安心社會」。工作稿提到 51 張介面，計畫串接天氣、示警及步道封閉公告。部分欄位仍待填寫，尚無法據此確認送件。',{due:'2026-08-31',evidence:'總彙整有工作稿 · 未見回執',url:master[10].link,ref:'manual'})
;[
 ['sbir','補助','SBIR 小型企業創新研發計畫','核對公司登記與研發資格，準備路線負荷或配速演算法的技術驗證。',17,'暫緩'],
 ['bloom','競賽','創業綻放計畫｜創業大聯盟競賽','追蹤新梯次與線上培訓，備妥原型與成長需求。'],
 ['ilab','計畫','社企流 iLab 孵化器','查核早期團隊的孵化梯次，準備社會影響力衡量方式。'],
 ['yunus','競賽','桃園社會企業創業競賽暨尤努斯獎','前屆截止日已過。追蹤第 12 屆與社會企業組資格。'],
 ['fun','計畫','FUN 大視野青年公益實踐計畫','以防災通報與山村接駁切入，查核新梯次。'],
 ['garageplus','計畫','Garage+ Startup Global Program','與臺大車庫分開追蹤。待技術驗證成熟後評估國際合作。'],
 ['forest','補助','林保署社區林業計畫','查詢試行地區分署梯次及社區合作資格。部分分署已截止。',16],
 ['parks','補助','國家公園署民間團體補助','查核是否能與立案團體共同提案，先確認研究場域。',16],
 ['tiip','補助','產業升級創新平台計畫（TIIP）','成立公司後查核主題與研發門檻。',17,'暫緩'],
 ['mile','競賽','社會創新平台千里馬創業競賽','追蹤下屆公告。舊稿中的 7 月日期僅供歷史參考。',16],
 ['sbtr','補助','SBTR 場域型補助','以山村交通、山屋與留守合作為切入點，核對當期計畫名稱與資格。',16],
 ['siti','補助','臺北市 SITI 產業發展獎勵補助','先查公司設立地及相關門檻。',16,'暫緩'],
 ['niia','競賽','2026 國家產業創新獎','早期清單列為待討論，未見參賽紀錄。',17,'待查證','2026-10-30T17:00']
].forEach(([id,type,title,body,i=9,state='待評估',due=''])=>{
 refs[id]=i;add(id,type,title,state,body,{url:master[i].link,ref:'manual',priority:'低',due,evidence:'文件總彙整 · '+master[i].title})
})
;[
 ['routes-test','以三條熱門路線測試完整行程',2,['玉山主峰','雪山東峰','合歡北峰'],'每條路線各跑一次能力比對、隊友媒合與行程守護，記錄卡點。'],
 ['gpx-test','蒐集並比對不同裝置的 GPX',1,['取得去識別化測試檔','比對軌跡、里程和爬升欄位'],'比對匯入結果並記錄差異。'],
 ['private-test','測試地形、報名條件與隱私設定',1,['核對技術地形選項','驗證抽籤、搶名額與申請篩選','確認隱私模式下領隊僅見條件摘要及申請訊息'],'以符合和未符合篩選條件的兩種帳號測試。'],
 ['driver-fee','釐清司機抽成與轉帳流程',5,['比較平台收費方式','檢視轉帳與平台外交易風險'],'先釐清收費、費用揭露與合法接駁業者分工。']
].forEach(([id,title,g,check,body])=>{refs[id]=16;add(id,'任務',title,'待處理',body,{check,group:streams[g],ref:'manual',evidence:'Jess 專區 · 完成情況待核對'})})
function mergeLibrary(d){
 const known=new Set([...d.rows,...d.log].map(x=>x.id))
 return {...d,rows:[...d.rows.map(x=>x.id==='sat'&&!x.due&&!d.log.some(l=>l.id===x.id)?{...x,due:'2026-10-30T17:00'}:x),...seed.slice(newAt).filter(x=>!known.has(x.id))]}
}
const inTab=(t,q)=>[t.title,t.summary,...t.lines].join(' ').toLowerCase().includes(q)
function tabCard(i,q=''){
 let t=master[i]
 return btn('<small>'+String(i+1).padStart(2,'0')+'　'+(!t.lines.length?'目錄':i<8?'產品研究':i<15?'提案資料':'團隊筆記')+'</small><strong>'+esc(t.title)+'</strong><span>'+esc(t.summary)+'</span>','readTab('+i+','+esc(JSON.stringify(q))+')','manualCard')
}
function libraryPage(){
 return '<div class="tools filters">'+ext(master[15].link,'開啟 Google 文件')+ext(webApp,'Web App 測試站')+btn('搜尋全部內容','searchBox()','btn push','search')+'</div><p class="intro">18 個分頁按原文件順序排列。站內保留文字快照，部分聯絡資料已省略。最新內容、圖表與附件請開啟原分頁。</p><div class="manualGrid">'+master.map((_,i)=>tabCard(i)).join('')+'</div>'
}
function readTab(i,q=''){
 let t=master[i], related=rows.filter(x=>refs[x.id]===i)
 let body='<p class="intro">'+esc(t.summary)+'</p><div class="tools">'+ext(t.link,'開啟原分頁')+btn('全部分頁','go(5,1)','link')+'</div>'
 if(!t.lines.length)body+='<div class="manualGrid">'+master.slice(i+1,i===0?8:15).map((_,j)=>tabCard(i+j+1)).join('')+'</div>'
 else body+='<input type="search" id="tabFind" placeholder="搜尋分頁內文" value="'+esc(q)+'" oninput="showLines('+i+',this.value)" aria-label="搜尋分頁內文"><div id="tabLines"></div>'
 if(related.length)body+='<h3>關聯項目</h3>'+items(related)
 pop(t.title,body,(i?btn('上個分頁','readTab('+(i-1)+')','btn','left'):'')+(i<17?btn('下個分頁','readTab('+(i+1)+')','btn','right'):''))
 if(t.lines.length)showLines(i,q)
}
function showLines(i,q){
 const lines=master[i].lines.filter(s=>s.toLowerCase().includes(q.toLowerCase().trim()))
 $('#tabLines').innerHTML=lines.map(s=>'<p>'+esc(s)+'</p>').join('')||empty('沒有符合的段落')
}
function relatedTab(x){
 const n=refs[x.id]
 return x.id==='manual'?btn('閱讀全部分頁','go(5,1)','btn','file'):n!=null?btn((n>=10&&n<=13?'閱讀提案工作稿':'查看原始筆記')+' · '+esc(master[n].title),'readTab('+n+')','btn','file'):''
}
