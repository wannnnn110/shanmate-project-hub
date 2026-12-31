let onlyStrategy=false
const strategyUrl='https://chatgpt.com/s/t_6b338fa0c1d081918612ee320aa042d2'
// Status recommendations, eligibility and next steps from the 2026-12-28 comparison.
const strategy={
 base:['準備中','優先準備','依盤點，兩人、未立案團隊可評估虛擬進駐。送件前核對成員資格與其他基地的進駐限制。','完成營運計畫、簡報及簽章附件。'],
 eco:['已投稿','已確認報名','團隊已確認報名概念設計組。','保存送出版本與回執，追蹤入圍公告。'],
 mw:['準備中','優先準備','預告 2027/02/01 開放、03/31 截止。正式組別及未立案團隊資格仍待簡章確認。','整理山域試行、實際使用者和 SDG 影響力證據。'],
 young:['待評估','組隊門檻','需 3–6 人。現有 2 人，至少還要 1 人。先核對指定培訓或校方推薦資格與外語證明。','資格確認後再投入海外組織聯繫和行動方案。',[
 '補足 3–6 人，逐一確認國籍、年齡與組隊資格',
 '至少 2/3 成員符合指定培訓或校方推薦條件（3 人隊至少 2 人）',
 '核對至少 1/3 成員的外語能力證明（3 人隊至少 1 人）',
 '確認國際組織聯結、在地實踐主題及行動方案附件']],
 fet:['待評估','公司資格待確認','先向遠傳確認是否接受未成立公司的兩人團隊。本梯次聚焦企業 AI，須找出具體合作題目。','以交通或山域防災提出企業試點。',[
 '確認是否要求公司登記、營收、募資或既有企業客戶',
 '核對智慧交通或防災案例是否回應本梯次企業 AI 題目',
 '確認企業合作對象、驗證場域與 1/30 收件時刻']],
 ifprize:['待評估','實績門檻','接受創業者及不同類型組織，重點是 SDG 專案已實際運作。須以英文送件，只有構想或原型仍不足。','先準備英文社會影響力案例。',[
 '確認可用團隊身分申請，並核對當年參賽辦法',
 '整理實際使用者、完整服務流程、成效數據及影像授權',
 '完成英文案例並查正式收件日，5/20 尚未證實']],
 mtk:['待評估','原型資格待確認','2026 創新種子組接受至少 2 人、兼職及未成立公司，但要求尚無實際產出。ShanMate 已有 Web App，須先釐清。2027 規則待公告。','取得主辦單位對原型的書面答覆後再選組。',[
 '詢問未商轉、無營收的 Web App 原型是否算「實際產出」',
 '查 2027 種子組是否沿用 2 人以上、可兼職及免公司登記的規定',
 '加速組前屆要求登記滿 1 年、年營收或捐款達 100 萬元及至少 2 位全職成員，確認新規是否改變',
 '核對災害韌性或風險預防題目、在地夥伴及收件日']],
 sinyi:['待評估','在地合作','前屆接受未立案個人與團體，不限年齡。2027 資格與日期待公布，優先找願意共同執行的山村社區。','以接駁協作和社區安全互助為主題。',[
 '查本屆是否仍接受未立案團隊及有無年齡、區域限制',
 '確認合作社區、居民共同決策方式及在地參與證明',
 '整理山村接駁或安全互助試行預算，查核 2027 截止日']],
 sport:['暫緩','合作機會','115–116 年科技適應運動輔具活動須回應官方題目及身心障礙者的運動需求。現有一般登山服務仍缺需求驗證。','有適應運動專業夥伴與實際場域後再評估。'],
 ntu:['暫緩','需成立公司','申請前須完成公司登記，偏好有外部驗證、應用場域或營收的團隊。3–6 月是輔導期。','團隊尚未成立公司，先評估獨立的臺大車庫方案。'],
 gold:['暫緩','產品成熟度','作品須符合該組正式完成、商品化或啟用條件。2027 報名費與截止日未確認。','待正式上線並確認設計類別和費用後再評估。'],
 smart:['暫緩','場域實績','須先確認企業或法人資格與實際導入案例。往年 8–10 月不能視為本屆收件期限。','先累積交通或防災實證及法人合作關係。'],
 nfa:['暫緩','合作機會','民間留守平台可能透過公開徵求、補助或政府採購辦理。2027 年 11 月尚無確定依據。','先找山域安全協會試行，待公告確認申請主體。'],
 cf:['暫緩','技術資源','常態受理的服務抵用額度，面向有自有技術產品的營利新創。未成立公司能否申請仍待確認。','先盤點 Workers、儲存和資料庫用量，保留為開發資源。']
}
const eligibility={
 ustart:'以青年團隊與學校育成單位合作申請。優先查在學或畢業年限、成員比例及學校是否願意推薦。',
 niia:'2026 收件期已過，先查歷史送件紀錄。下屆是否能以個人或團隊參選，須依獎項類別確認。',
 dream:'先確認前一梯次是否已送件，再核對年齡、國籍、重複申請限制及海外接待證明。',
 actor:'查當期青年行動團隊的人數、年齡、地方夥伴及最低參與時數要求。',
 win:'向基地確認是否接受未立案團隊、是否限在地身分，及實體進駐與出席規定。',
 ncku:'校內各方案資格不同。先確認校友、校外共同創辦人及校內推薦人的限制。',
 homebiz:'確認新梯次是否受理團隊申請，或須具企業登記、地方據點及合作場域。',
 silab:'先查社會創新組織登錄資格與未設立公司能否進駐，再核對與其他基地的互斥條款。',
 garage:'與臺大加速器分開評估。先查團隊校內成員比例、畢業生年限和早期原型門檻。',
 bloom:'查本期接受團隊或公司、設立時間與區域分組要求，再確認線上培訓是否為報名資格。',
 ilab:'優先看早期孵化組。查未立案團隊可否申請、是否需有營收及可配合的培力時數。',
 yunus:'查社會企業組與影響力組各自的組織登記、桃園在地連結及成果證明要求。',
 fun:'確認發起人與成員年齡、人數、提案身分及在地執行資格。',
 garageplus:'先核對能否由未登記團隊申請，以及產品技術成熟度、海外市場和英文展示要求。',
 forest:'依試行地點向所屬分署確認是否須由社區組織或協會提出，ShanMate 可否擔任合作方。',
 parks:'查各管理處是否只受理立案民間團體，並確認試行地點及研究許可。',
 mile:'先查正式計畫名稱與是否續辦，再確認申請主體、社創登錄與成立年限。',
 sbtr:'查計畫是否仍受理、是否限登記企業或指定地區，以及場域合作和自籌款要求。'
}
const sharedMaterials={base:'社會創新與影響力',mw:'社會創新與影響力',ifprize:'社會創新與影響力',mtk:'社會創新與影響力',eco:'永續交通與服務設計',sinyi:'永續交通與服務設計',nfa:'山域安全科技與場域實證',smart:'山域安全科技與場域實證',fet:'山域安全科技與場域實證'}
function applyStrategy(x,history){
 if(!opp(x)||x.strategyRevision===1)return x
 const rec=strategy[x.id],y={...x,strategyRevision:1}
 if(!rec)return y
 const [state,tag,,,list]=rec
 const orig=seed.find(t=>t.id===x.id)
 const moved=history.some(h=>h.id===x.id&&h.old&&h.old.status!==x.status)
 if(!applied(x)&&!moved&&x.status===orig?.status){
  y.status=state
  y.focus=state==='準備中'
  if(x.priority===orig.priority)y.priority=y.focus?'高':state==='暫緩'?'低':'中'
  if(x.evidence===orig.evidence)y.evidence='2026/12/28 投件盤點 · '+tag
 }
 y.tags=unique([...(x.tags||[]),tag])
 if(list&&(!x.review||planInfo[x.id].review.every(t=>x.review.includes(t)))){
  const original=planInfo[x.id].review
  const previous=x.review||[],done=(x.reviewDone||[]).map(i=>previous[i])
  const custom=previous.filter(t=>!original.includes(t)||done.includes(t))
  y.review=unique([...list,...custom])
  y.reviewDone=y.review.map((t,i)=>done.includes(t)?i:-1).filter(i=>i>=0)
 }
 if(x.id==='mw'&&!x.check?.length)y.check=['2/1 取得簡章，確認未立案團隊與適用組別','彙整山域試行、使用者及永續成效證據','完成報名並保存送出版本和回執']
 if(x.id==='ntu'&&x.official===planInfo.ntu.url)y.official='https://tec.ntu.edu.tw/accelerator/rules'
 if(x.id==='smart'&&x.official===planInfo.smart.url)y.official='https://smartcity.org.tw/'
 return y
}
function conditionText(x){
 return x.qualification?.trim()||({base:"第四期須符合 SDGs 或以創新服務改善社會問題，另滿足四種途徑之一。未設公司者可用一名 18–40 歲成員的資格申請；亦可查核新北設籍、居住、就業或就學等途徑。",young:"116 年須為具中華民國國籍的 18–35 歲青年，3–6 人組隊，至少 2/3 符合指定培訓或校薦，至少 1/3 具合格外語證明，人數均向上取整。",hack:"待核對當屆參賽身分、團隊人數與公私協作要求。",sat:"待核對參賽組別、成員身分及衛星技術使用門檻。",soc:"待核對社會企業組別的組織登記及營運年限。",cht:"待核對智慧創新應用組的團隊資格與指定通訊技術。",eco:"概念組接受具中華民國國籍者以個人或團體等身分參賽，須為 2025 年 1 月 1 日後提出的原創作品，同一作品限投一組。"})[x.id]||eligibility[x.id]||strategy[x.id]?.[2]||(planInfo[x.id]?"待核對："+planInfo[x.id].review.join("；"):"")||'核對本屆簡章中的申請主體、公司登記、團隊人數及必要證明。'
}
function conditionsHTML(x,inline=false){
 const list=(x.review||[]).map((t,i)=>`<label class="reviewLine"><input type="checkbox" ${x.reviewDone?.includes(i)?'checked':''} onchange="toggleReview('${x.id}',${i},${inline})"><span>${esc(t)}</span></label>`).join('')
 return `<div class="conditions ${inline?'onList':''}"><div class="rule"><b>${inline?"投件條件":"投件資格"}</b><p>${esc(conditionText(x))}</p></div><div class="checkItems"><b>待確認項目</b>${list||btn('新增待確認項目',"edit('"+x.id+"')",'link','plus')}</div></div>`
}
function strategyNote(x){
 const s=strategy[x.id]
 if(!s)return ''
 return `<div class="decision">${(stateOf(x)===4||conditionText(x)===s[2])?'':'<p>'+esc(s[2])+'</p>'}<p>${esc(s[3])}</p>${sharedMaterials[x.id]?'<p>共用提案素材 · '+esc(sharedMaterials[x.id])+'</p>':''}<a target="_blank" rel="noopener noreferrer" href="${strategyUrl}">2026/12/28 投件盤點 ${I('arrow')}</a></div>`
}
