const operationsText=''
const operationsURL=''
const fits={
 base:['優先投件','新北山徑的轉乘與留守試辦能回應新北交通與安全需求。列出社群及合法接駁業者的招募進度，附合作意向。以領隊每趟省下的工時驗證付費意願。','核對第四期申請途徑與社會使命、1/14 線上審查出席、簡報與簽章文件。'],
 eco:['優先投件','用跨路線共乘池串接大眾運輸，三張橫式 A2 依序呈現旅程障礙、集合點設計與環境效益。針對可配對的旅次需求，扣除繞行和原本搭乘公共運輸的旅次，再估車公里及 CO₂e 差異。','檢核概念組看板、著作授權與 AI 揭露，保留註冊及實際繳件兩種紀錄。'],
 young:['補足資格再投','以無車山友如何抵達登山口及完成留守交接為題，訪談國際步道與接駁組織，將方法帶回新北實測。第二階段需規劃至少 10 個符合地區規定的國際組織。','若仍為兩人至少增補一人。三人隊需兩人符合培訓或校薦資格、一人備妥合格外語證明，另核對年齡及國籍。'],
 mw:['先備案','能力校準、安心留守與低碳交通可連結 SDGs。以 判讀人數、留守趟數與交通需求筆數作為目標，另列已完成樣本和受益者回饋。','核對當屆組別與實績要求，預測營收和減碳情境不可當作成果。'],
 niia:['累積實績','目前有操作入口，缺跨組織採用與產業效益。先累積領隊節省工時、續用率與實際接駁案例。','查下屆參選主體、組別及實績年限。'],
 fet:['有企業夥伴再投','以接駁業者調度為企業題目，比較人工配對和順路集合點推薦的工時及空駛里程。藍牙接力仍待驗證，避免宣稱已有 AI 服務。','確認公司資格、企業 AI 題目及業者試點意向。'],
 ifprize:['累積實績','設計已涵蓋無車參與者，但原型不足以證明社會影響。累積真實成行、留守回報與改線案例，再製作英文服務旅程圖。','確認專案已實際運作、照片授權及英文成果。'],
 sinyi:['在地合作後投','邀居民與山友共同設計轉乘點、班次缺口紀錄和安全提醒，先確認能否減少聚落停車負擔。','取得社區共同提案意願及當期辦法。'],
 mtk:['先問主辦','以新北山徑交通缺口或災害韌性切入。現有路線、能力檔案與車位刊登入口，可能不符前屆種子組尚無實際產出的要求。','書面確認原型認定與新年度規則。營收試算不代表已有加速組要求的營收。'],
 actor:['有駐點人力再投','與山村青年做登山口交通觀察及居民訪談，讓社區共同決定集合點，避免只安排軟體測試。','確認青年年齡、駐點時數與地方夥伴。'],
 win:['低優先','首年場域在雙北，跨區進駐可能分散測試人力。先找到基地所在地的登山社群與合法接駁業者。','確認在地資格、進駐成本及出席頻率。'],
 ncku:['資格優先','適合用育成資源驗證 GPX 判讀和 BLE 接力相容性。先確認校內合作能否補足技術測試需求。','核對可申請方案、成員身分及校內推薦。'],
 homebiz:['有場域再投','協助在地業者彙整不同登山口的接駁需求，以完成訂單和客服工時檢驗媒合費的可行性。','查續辦公告、在地團隊及登記限制。'],
 silab:['優先評估','免費安全服務與組織付費可支持社會創新。透過基地招募戶外組織，驗證留守設定率及付費意願。','確認組織登錄與三重基地進駐是否互斥。'],
 garage:['資格優先','現有 Web App 適合做成團漏斗及工作區付費驗證，以領隊省時與重複使用判斷市場。','核對臺大成員比例與進駐義務。'],
 bloom:['值得評估','以領隊版和組織版區分付費者，提出管理工時、轉付費率和續訂資料的驗證順序。','查本梯次課程、區域分組與資金使用限制。'],
 ilab:['優先評估','免費安全服務與團體訂閱可兼顧公益和營運。用無車者成行比例、回報完成率與領隊工時做試辦前後比較。','確認孵化組招募、登記和營收門檻。'],
 yunus:['補地方連結','把無車者的交通可及性和組織付費模式放在同一案例。現有雙北路線尚不能證明桃園在地需求。','核對組別及桃園連結要求，必要時找桃園試辦夥伴。'],
 fun:['有青年團隊再投','規劃新手選線與留守演練，讓參與者在模擬封路或逾時時作決策，記錄正確處置率。','核對年齡、人數、公益經費及實作時程。'],
 garageplus:['延後','接力仍在原型規劃，跨國擴張尚缺裝置測試與市場證據。先完成可控演練和英文展示。','確認技術成熟度、公司及國際媒合條件。'],
 forest:['地方組織合作','由社區共同盤點封閉公告及交通熱點，觀察山友是否正確改線，聚焦護山成效。','查分署轄區、社區組織資格與可補助項目。'],
 parks:['合作評估','先洽管理處做封閉情境判讀及負責任登山教育。初階百岳候選路線須取得許可，避免把 BLE 當救援保證。','核對民間團體資格、資料授權及場域許可。'],
 mile:['先查徵件','用團體工作區支撐基礎服務免費的邏輯提案，準備一個組織的價格回饋與真實使用資料。','確認正式名稱、續辦及社創登錄限制。'],
 sbtr:['有企業場域再投','以山村接駁業者為試點，對照人工配車時間、完成單量、變動成本及繞行里程。','查當年度受理、企業所在地、自籌款與核銷項目。']
}
const ruleTags={
 young:['人數限制 3–6 人','需與永續發展目標相關'],eco:['需與環境永續相關'],sat:['人數限制 2–6 人','需與衛星數位應用相關'],cht:['人數限制 1–6 人'],base:['需與 SDGs 或社會創新相關'],mw:['需與永續實踐相關'],ustart:['115 年至少 3 人'],mtk:['2026 年至少 2 人','需與臺灣社會問題相關'],ifprize:['需與 SDGs 及設計相關'],sport:['需與適應運動相關'],sbir:['需企業或商業登記'],siir:['需公司／有限合夥／商業登記'],siti:['需臺北市登記'],tiip:['公司資格待確認'],boost:['公司資格待確認'],ntu:['需成立公司'],hack:['需與智慧農業及安全永續相關']
}
function applyOperations(x){
 if(!opp(x)||x.operationsRev)return x
 const y={...x,operationsRev:1}
 const status={young:'準備中',eco:'準備中',ustart:'暫緩'}[x.id]
 if(status)Object.assign(y,{status,previousState:x.status,focus:x.id!=='ustart',evidence:[x.evidence,'團隊指定調整為'+(status==='暫緩'?status:'投件中')].filter(Boolean).join(' · ')})
 if(x.id==='eco')y.due='2027-01-15T12:00'
 const rules=ruleTags[x.id]
 y.tags=unique([...x.tags.filter(t=>!(rules&&t==='需成立公司')),...(rules||['資格待確認'])])
 return y
}
function fitView(x){
 const f=fits[x.id]
 if(!f)return ''
 return '<section class="prep"><h3>投件評估 · '+f[0]+'</h3><p>'+f[1]+'</p><strong>送件前確認</strong><p>'+f[2]+'</p>'+ext(operationsURL,'營運計畫書')+'</section>'
}

function criteriaTag(t){
 return /^(需成立公司$|需公司或商業登記$|資格待確認$|人數限制 |至少 \d+ 人$|至多 \d+ 人$|需與.+相關$)/.test(t)
}
function criteriaFields(x){
 const tags=x.tags||[]
 const team=tags.find(t=>/^(人數限制 |至少 |至多 )/.test(t))||''
 const nums=team.match(/\d+/g)||[]
 const topic=tags.find(t=>/^需與.+相關$/.test(t))||''
 const legal=['','需成立公司','需公司或商業登記','資格待確認']
 const input=(name,title,v)=>'<label class="field">'+title+'<input name="'+name+'" type="number" min="1" step="1" value="'+(v||'')+'"></label>'
 return '<div class="pair"><label class="field">登記條件<select name="registration">'+legal.map(t=>'<option value="'+t+'" '+(tags.includes(t)?'selected':'')+'>'+(t||'不另標示')+'</option>').join('')+'</select></label><label class="field">指定主題<input name="subject" placeholder="選填，例如永續交通" value="'+esc(topic.slice(2,-2))+'"></label></div><div class="pair">'+input('minTeam','最少人數',team.startsWith('至多')?'':nums[0])+input('maxTeam','最多人數',team.startsWith('至少')?'':nums.at(-1))+'</div>'
}
function saveCriteria(y){
 const {registration,minTeam:a,maxTeam:b,subject}=y
 const limit=a&&b?'人數限制 '+a+(a===b?'':'–'+b)+' 人':a?'至少 '+a+' 人':b?'至多 '+b+' 人':''
 y.tags=unique([...y.tags.filter(t=>!criteriaTag(t)),registration,limit,subject?.trim()?'需與'+subject.trim()+'相關':''])
 for(const k of ['registration','minTeam','maxTeam','subject'])delete y[k]
}
