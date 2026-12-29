const sources=SOURCES
const baseIds=seed.map(x=>x.id)
const modify=(id,o)=>Object.assign(seed.find(x=>x.id===id),o)
const sourceInfo=[
['11–12 月｜企劃書 V3、介面驗收、Beta 問卷、離線接力及交通三階段開發需求。12 月 28 日比較 14 案。團隊明確排除 AppWorks 與 FITI。',6,'soc'],
['12 月｜第四期虛擬進駐申請。從六頁舊稿修訂到十頁營運計劃書，補強三個核心服務、影響力與年度指標。',6,'base'],
['12 月 17–24 日｜概念設計組。迭代交通情境、效益試算、三面橫式 A2 看板及可編輯版。',3,'eco'],
['12 月 10 日起｜社企決選。整合市場背景、使用者旅程、競品、三大服務及測試，準備口頭講稿和 18 題模擬問答。',6,'soc'],
['12 月 5 日起｜口述測試與試算表。整理 10 項最高優先問題，另依一位測試者四個任務的 F 欄整理 20 項調整。兩份清單有重疊。',2,'past6'],
['12 月 4 日｜11 月 29 日清單的第三輪驗收。64 項中 25 項通過、27 項部分符合、1 項未符合、11 項待驗。',2,'audit'],
['10–11 月｜中華電信版、衛星大賽、路線與建隊規格、識別設計、影片腳本，以及海外山域安全與交通見習規劃。',0,'cht']
]
sources.forEach(({title,url},i)=>add('chat'+i,'工作對話',title,'已完成',sourceInfo[i][0],{url,group:streams[sourceInfo[i][1]],ref:sourceInfo[i][2],src:i}))
modify('soc',{due:'2026-11-16T23:59',evidence:'主辦方入圍公告',clips:[[0,0],[3,0]],extra:[['社企企劃書',sources[1].provided[2]],['簡報連結',sources[3].provided[0]]],note:'舊稿 V3 探討 SDG 12.8，決選簡報轉向 SDG 11.7。12/19 是決選日期。11/16 收件期限依舊對話。議程 https://www.asset.org.tw/zh-tw/activity/news/social-competition/9th1219notice'})
modify('eco',{focus:true,clips:[[2,1],[2,0]],evidence:'優先投件 · 有看板，未見回執',extra:[['設計競賽工作文件',sources[2].provided[0]]],check:['先查收件確認信與報名系統，避免重複送件','核對最新版三面 A2 看板及上傳格式','檢查品牌、素材授權與外部引用','將 43% 標為接駁里程試算，補上前段交通限制','上傳並保存確認信與定稿']})
modify('aim',{body:'串聯登山行前、行中與行後，預防山難，推動永續交通。\n\n以自主登山者、領隊與留守人為核心。先比對能力與路線，再安排隊友與車程，最後把回報時間和異常聯絡方式交給留守人。\n\n安全與可及性對應 SDG 11.7，無車山友的轉乘與共乘對應 11.2，交通排放差異則觀察對 SDG 13 的貢獻。山難率屬長期指標，目前先看留守設定、回報完成、無車者成行與交通里程。'})
add('strategy','專案架構','團隊分工與投入條件','進行中','依 12 月規劃，兩位核心成員兼職執行，尚未設立公司。研究與服務設計端負責訪談、專案協調及合作推廣，產品端負責 Web App、介面、資料串接與測試。兩人共同招募山友、接觸合法接駁業者及驗證實際行程。\n\n優先篩選可由未立案團隊參與、能取得試行場域的計畫。涉及公司登記、全職、學研資格時，先檢查門檻。',{ref:'chat1',group:streams[0]})
add('cht','競賽','中華電信智慧創新應用大賽','已投稿','團隊在 10 月 6 日的對話中提到「以下提供你目前我們投件中華電信比賽的計劃書」。\n\n提案以行程串接能力判斷、隊友媒合與留守回報。當地面訊號中斷時，探索替代通訊與狀態交接。原附件為貼入的 Markdown，下方收錄當時閱讀摘要，送出日期與結果待補。',{clips:[[6,0]],evidence:'團隊自述已投 · 回執待補'})
add('sat','競賽','2026 衛星數位應用創新大賽','待查證','以衛星遙測辨識災前災後疑似崩塌、阻斷路段，再用多源通訊支援行程安全事件與留守。從只談行程守護，延伸到行前選路、隊伍決策與途中回報。\n\n已有完整創意構想書 Word 紀錄。未見收件證明，保留兩版文字供比對。',{ref:'chat6',clips:[[6,3],[6,1]],evidence:'構想書已製作 · 送件待核對'})
add('dream','計畫','青年百億海外圓夢基金｜築夢工場組','待查證','116 年第 1 梯次。以路線能力比對、登山口交通與山域巡護為研究主題。曾寄信至西班牙及奧地利，當時尚未收到回覆。瑞士 SAC 以最長 90 天研擬接洽，挪威 Trolltunga 與 Preikestolen 列入候選。\n\n已接洽海外單位，計畫申請是否送出仍須查證。',{url:'https://twpathfinder.yda.gov.tw/',ref:'chat6',clips:[[6,2]],evidence:'接洽紀錄 · 非送件證明'})
add('base','計畫','新北青創三重社會創新基地｜第 4 期','準備中','揪山心 ShanMate｜新北登山安全與永續交通試辦\n\n「串聯登山行前、行中與行後，預防山難，推動永續交通。」\n\n10 頁修訂版預留三個圖框，六頁說明能力校準、揪團共乘、行程守護。以新北一條登山走廊串接登山社群及合法接駁業者。追蹤安全、包容性、交通可及性與碳排。\n\n對話記載 1/7 書審、1/8 通知、1/14 線上複審、1/18 公布、1/26 前簽約。虛擬進駐預計 2027/2/1–2028/1/31。',{focus:true,priority:'高',due:'2027-01-03T23:59',url:sources[1].provided[4],extra:[['招募簡章',sources[1].provided[0]],['報名表',sources[1].provided[3]],['工作文件',sources[1].provided[5]]],clips:[[1,1],[1,0]],evidence:'優先投件 · 期限依報名表討論紀錄',check:['確認未立案團隊資格、年齡及進駐互斥規則','確認收件方式，另問是否需要寄送文件','完成十頁版圖框、年度指標與排版，輸出 PDF','備妥附件三至五的簽章與身分文件，僅交指定管道','填表上傳，留存送件版本、收件日期與編號','預留 1/14 複審，準備 5 分鐘簡報與 4 分鐘問答']})
add('young','計畫','116 年 Young 飛全球行動計畫','受阻','規劃以國際山域安全案例連結臺灣在地行動。現有兩人，尚未符合 3–6 人門檻。應先確認指定培訓、校方推薦及外語條件，再投入撰稿。',{due:'2027-03-12T12:00',focus:true,ref:'chat0',priority:'高',url:'https://iyouth.yda.gov.tw/youngfly/Schedule.php',evidence:'優先投件 · 人數與培訓資格待補',check:['補足至少一位隊員並核對年齡、國籍等資格','確認至少 2/3 具指定培訓或校方推薦資格','確認至少 1/3 具外語能力證明','確認海外組織聯結與在地實踐主題','完成行動方案 1.0 與成員資料並留存回執']})
const optionsSM=[
['sport','運動部科技適應運動徵件','先找適應運動組織，驗證無障礙山域需求及是否符合指定題目。',6,'2027-01-15T17:00','競賽'],
['fet','遠傳新創加速器','評估智慧防災或交通 AI 的企業應用，先問公司資格與收件時刻。',7,'2027-01-30'],
['mw','明緯永續創新實踐家','預告 2/1 開放。準備真實試行成果，確認未立案團隊資格與收件時刻。',8,'2027-03-31','競賽'],
['ntu','臺大加速器','前次查核要求公司登記。3–6 月是輔導期，待成立公司再評估。',9,'','計畫','暫緩'],
['gold','金點設計獎','正式啟用後再核對報名費與參賽規範。',10,'','競賽'],
['ifprize','iF Social Impact Prize','需要實際運作證據與英文版影響力指標。5/20 未確認。',11,'','競賽'],
['smart','智慧城市創新應用獎','以智慧交通、防災與觀光切入，先找法人及實證場域。',12,'','競賽'],
['nfa','消防署｜民間登山留守平台','追蹤公開徵求、補助或採購公告，先向民間山域安全協會提合作試辦。11 月期限尚無依據。','https://www.nfa.gov.tw/','','補助'],
['cf','Cloudflare for Startups','常態資源。確認營利新創資格與帳戶條件，屬服務抵用額度。',13],
['sinyi','信義房屋社區一家','先與山村社區協作交通與安全互助，等待新一屆簡章。','https://www.taiwan4718.tw/','','補助'],
['mtk','聯發科智在家鄉','追蹤 2027 年創新種子組。先向主辦單位確認已有原型但未商轉是否符合。','https://impact.mediatek.com/project-info','','競賽'],
['actor','青年社區參與行動 2.0｜Actor','尋找在地夥伴，追蹤青年行動團隊組別。','https://changemaker.yda.gov.tw/'],
['win','贏地創新育成基地','確認進駐條件、地區限制並留意財務與法務培力課程。','https://www.winwin.org.tw/application/apply-for-emplacement/'],
['ncku','成大創新創業資源','查核校友團隊可用的輔導、場域及各期資格。','https://startup.ncku.edu.tw/'],
['homebiz','創業歸故里','追蹤數位地方創生徵件，優先準備山村交通合作場域。','https://moda.gov.tw/'],
['silab','社會創新實驗中心｜下期進駐','第 11 期已截止，下期先查社創組織登錄門檻。','https://startup.sme.gov.tw/sitaiwan/Home/Govproject/296'],
['garage','臺大車庫','與臺大加速器分案檢查，確認原型階段適用梯次。','https://tec.ntu.edu.tw/'],
['aw','AppWorks AW#34','12 月討論已決定不投。','https://appworks.tw/accelerator/','','計畫','不申請'],
['fiti','FITI 創新創業激勵計畫','曾討論學研身分及教授組隊資格，12 月已決定不投。','https://fiti.stpi.niar.org.tw/','','計畫','不申請']
]
optionsSM.forEach(([id,t,b,u,due='',type='計畫',s='待評估'])=>add(id,type,t,s,b,{due,url:typeof u==='number'?sources[0].provided[u]:u,ref:'chat0',evidence:s==='不申請'?'團隊已排除':due?'對話所列期限 · 申請待決定':'追蹤名單 · 未排定'}))
;['boost','siir','ustart'].forEach(id=>modify(id,{priority:'低',evidence:'外部補充 · 非團隊指定',status:id==='ustart'?'待評估':'暫緩'}))
add('audit','里程碑','第三輪 Web App 驗收｜64 項','已完成',sourceInfo[5][0]+' 驗收作業已執行，功能仍有缺口。',{group:streams[2],date:'2026-12-04',clips:[[5,0],[0,1]],url:sources[5].provided[0]})
add('retest','任務','重測第三輪驗收缺口','待處理','比對新版介面與 12/4 紀錄，先決定公開名片規格，再用雙帳號和過期行程驗證。',{group:streams[2],priority:'高',ref:'audit',check:['#55 名片公開範圍',' #51 零評價顯示一致','#60 移除已廢棄的下載文案','#19 地圖與剖面連動','跨帳號入隊、通知與交通回寫','過期行程與第 7、8 天顯示']})
add('t0','任務','Alpha 回測｜10 項優先問題','待處理','先驗證前六項能否完成，再測試資訊簡化與導覽。勾選代表已回測通過，原始觀察見下方收錄內容。',{ref:'chat4',clips:[[4,0],[4,1]],priority:'高',group:streams[2],url:sources[4].provided[0],check:['入隊申請送出與開團者收件','能力篩選結果符合入隊條件','共乘對話顯示與重試','無留守人時可建立留守連結','行程變更後更新山屋待辦','隱私設定可見並保存','說明預設收合，保留風險與下一步','點申請直接開表單','返回保留搜尋結果並修復公告連結','共乘列表合併人找車、車找人']})
;[
['完成路線與建隊工程規格',1,6,'無明甘薯路線頁面、建立隊伍六步驟、登山計劃書、隊伍列表及行前確認。'],
['整理英文介紹與海外合作接洽',0,6,'已寄信至西班牙及奧地利，瑞士與北歐仍屬接洽規劃。'],
['製作品牌圖形與影片分鏡草稿',0,6,'由人形、山形及日出意象發展識別方案，整理介紹腳本及素材清單。'],
['製作 Beta 測試問卷匯入包',2,0,'整理 Google 表單與 Apps Script 修正版，發送與回收狀態待確認。'],
['整理三階段交通工程需求',3,0,'跨路線需求池、集合點推薦、整合媒合，規格摘要列出 15 組測試案例。'],
['製作決選講稿及 18 題評審問答',6,3,'供賽前演練，非現場評審意見。'],
['整理三重營運計劃書十頁修訂版',6,1,'改為現況分析與解方分段，保留三個圖框。'],
['盤點山域設施與資料維護責任',1,0,'盤點救援、通訊、水源、廁所與停車點，建立更新日期和查核責任。'],
['規劃接駁與嚮導認證流程',5,0,'區分法定資格、平台認證及附加服務，檢查金流、聯絡資料與申訴規則。'],
['追蹤海外邀請與見習資格',0,6,'補查西班牙、奧地利回覆與築夢工場送件狀態。確認瑞士及挪威接待可能性。'],
['補登中華電信及衛星競賽收件證明',6,6,'確認送件時間、收件編號、送出版及後續結果，衛星案先核對是否有提交。']
].forEach(([t,g,c,b],i)=>add('work'+i,'任務',t,i<7?'已完成':'待處理',b,{ref:'chat'+c,group:streams[g]}))
modify('todo6',{clips:[[0,2],[2,1]],check:['交通需求池與時段交集','智慧集合點及繞行成本','雙方確認、座位與行程狀態同步','按規格回測 15 組情境']})
modify('todo0',{url:sources[5].provided[0],extra:[['測試環境',sources[6].provided[0]]]})
modify('past6',{url:sources[4].provided[0],clips:[[4,0],[4,1]]})
modify('work7',{clips:[[0,3]]})
modify('work8',{clips:[[0,3]]})
function upgrade(d){
 if(d.sourceRevision===2)return d
 const touched=new Set(d.log.map(x=>x.id)),initial=new Map(seed.map(x=>[x.id,x]))
 const merged=d.rows.map(x=>{const y=initial.get(x.id);if(!y)return x
 if(!touched.has(x.id)&&baseIds.includes(x.id))return y
 return {...(y.clips?{clips:y.clips}:{}),...(y.extra?{extra:y.extra}:{}),...x}})
 const ids=new Set(merged.map(x=>x.id))
 return {...d,sourceRevision:2,rows:[...merged,...seed.filter(x=>!ids.has(x.id)&&!baseIds.includes(x.id)&&!touched.has(x.id))]}
}
const dayOnly=d=>d?.length===10
function refLinks(urls){return urls.map(u=>'<a class="refurl" target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+I('link')+'<span>'+esc(u)+'</span></a>').join('')}
function clipsFor(x){return x.src!=null?sources[x.src].excerpts.map((_,i)=>[x.src,i]):x.clips||[]}
function sourceText(x){
 const src=sources[x.src]
 return [x.evidence,...(src?[...src.links,...src.provided,...src.files]:[]),...clipsFor(x).map(([i,j])=>{const e=sources[i].excerpts[j];return e.title+' '+e.body})].join(' ')
}
function sourceSection(x){
 const src=sources[x.src],clips=clipsFor(x)
 const match=v=>query&&v.toLowerCase().includes(query)?' open':''
 let s=(x.extra?'<div class="tools" style="margin-top:9px">'+x.extra.map(([t,u])=>ext(u,t)).join('')+'</div>':'')
 if(clips.length)s+='<h3>歷史文字 · '+clips.length+'</h3><small>以下是當時討論中的版本，可能包含早期數據和建議。實際送出內容以收件副本為準。</small>'+clips.map(([i,j])=>{let e=sources[i].excerpts[j];return '<details'+match(e.title+e.body)+'><summary>'+esc(e.title)+'</summary><p class="desc">'+esc(e.body)+'</p>'+ext(sources[i].url,'回到對話')+'</details>'}).join('')
 if(src)s+=[['對話中提供的網址',src.provided],['回覆引用的連結',src.links],['附件與交付檔名',src.files]].map(([t,a],j)=>a.length?'<details'+match(a.join(' '))+'><summary>'+t+' · '+a.length+'</summary>'+(j===2?'<small>請回到原對話開啟附件，部分下載可能已過期。</small>'+a.map(f=>'<div class="refurl">'+I('file')+'<span>'+esc(f)+'</span></div>').join(''):refLinks(a))+'</details>':'').join('')
 return s
}
function archivePane(){
 const a=rows.filter(x=>x.type==='工作對話')
 return '<p class="intro">收錄對話摘要、17 段歷史文字及附件索引。可搜尋提案段落、檔名和網址。外部連結可能需要原帳號權限。</p><div class="tools filters">'+btn('搜尋內文','searchBox()','btn','search')+'</div><div class="tiles">'+a.map(x=>{
 let src=sources[x.src]
 return '<article class="panel"><div class="line"><h2>'+I('file')+esc(x.title)+'</h2></div><p class="desc">'+esc(x.body)+'</p>'+(src?'<small>'+src.excerpts.length+' 段文字　'+src.files.length+' 個檔名　'+(src.provided.length+src.links.length)+' 個連結</small>':'')+'<div class="tools" style="margin-top:14px">'+btn('展開紀錄',"show('"+x.id+"')",'primary')+btn('資源 '+assetsFor(x).length,"filterAssets('chat','"+x.id+"')",'btn','folder')+ext(x.url,'原對話')+'</div></article>'
 }).join('')+'</div>'
}
