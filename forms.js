function pop(t,content,actions=''){dlg.className='';dlg.setAttribute?.('aria-label',t);dlg.innerHTML='<div class="dh line"><h2>'+esc(t)+'</h2>'+ico('close','關閉','dlg.close()')+'</div><div class="inside">'+content+'</div>'+(actions?'<div class="actions">'+actions+'</div>':'');if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
function show(id){
 let x=by(id);if(!x)return;if(opp(x))return planDetail(x)
 let children=rows.filter(y=>y.ref===id&&!docType(y)&&!chatType(y)),pages=docs[x.doc]?.pages
 let s='<div class="tools">'+st(x)+(x.tags||[]).map(t=>pill(t,'gray')).join('')+(x.evidence?pill(x.evidence,'blue'):'')+pill(x.group,'gray')+pill(x.priority+'優先',x.priority==='高'?'red':'gray')+'</div><h2 class="wrap">'+esc(x.title)+'</h2><div class="muted">'+esc(x.owner||'尚未指派')+(x.due?' · 截止 '+fmt(x.due)+'（台灣時間）':'')+timingSM(x)+(x.date?' · 紀錄 '+fmt(x.date):'')+'</div><p class="desc">'+esc(x.body)+'</p><div class="tools">'+ext(x.url,x.type==='文件'?'開啟原始文件':'開啟來源')+(x.file?'<a class="btn" download href="/file/'+x.file.key+'">'+I('file')+esc(x.file.name)+'</a>':'')+'</div>'
 if(docType(x))s=assetDetails(x)
 s+=connectionsView(x)+'<div class="tools" style="margin-top:10px">'+relatedTab(x)+'</div>'+sourceSection(x)
 if(x.note)s+='<div class="note">'+esc(x.note).replace(/https?:\/\/[^\s]+/g,u=>'<a target="_blank" rel="noopener" href="'+u+'">'+u+'</a>').replaceAll('\n','<br>')+'</div>'
 if(x.check?.length)s+='<h3>檢核清單</h3>'+x.check.map((t,i)=>'<label class="check"><input type="checkbox" '+(x.done?.includes(i)?'checked':'')+' onchange="tick(\''+id+'\','+i+')">'+esc(t)+'</label>').join('')
 if(pages)s+='<h3>逐頁文字 · '+pages.length+' 頁</h3>'+pages.map((p,i)=>'<details '+(i===0||query&&p.toLowerCase().includes(query)?'open':'')+'><summary>第 '+(i+1)+' 頁　'+esc(p.slice(0,24))+'</summary><p class="desc">'+esc(p)+'</p></details>').join('')
 if(by(x.ref)&&!docType(x)&&!chatType(x))s+='<h3>關聯項目</h3>'+item(by(x.ref))
 if(children.length)s+='<h3>相關文件與工作</h3>'+items(children)
 s+='<h3>進度筆記</h3>'+(x.comments||[]).map(c=>'<small>'+esc(c.date)+'</small><p class="desc">'+esc(c.text)+'</p>').join('')+'<form class="row" onsubmit="comment(event,\''+id+'\')"><input name="comment" style="flex:1" required placeholder="新增討論、決議或追蹤事項"><button class="btn">記錄</button></form>'
 pop(x.type,s,btn('編輯項目',"edit('"+id+"')",'primary')+btn('新增關聯工作',"edit('','','"+id+"','任務')"))
}
function tick(id,i){const x=by(id),a=new Set(x.done||[]);a.has(i)?a.delete(i):a.add(i);change({...x,done:[...a]},false,true)}
function comment(e,id){e.preventDefault();let x=by(id);change({...x,comments:[...(x.comments||[]),{date:today(),text:e.target.comment.value}]},false,true)}
function addChat(){edit();let f=$('#editor').elements;f.type.value='工作對話';f.status.value='已完成';f.body.placeholder='貼入原文或摘要';f.url.placeholder='對話網址（選填）'}
function edit(id='',day='',ref='',preset=''){
 let x=by(id)||{type:['任務','專案架構','競賽','任務','任務','文件','收支','任務','工作對話'][page],group:by(ref)?.group||streams[[1,0,6,1,1,6,5,1,0][page]],status:['待處理','進行中','準備中','待處理','待處理','已完成','已完成','待處理','已完成'][page],ref,priority:'中',due:day,date:[5,6].includes(page)?today():''}
 if(!id&&preset)x={...x,type:preset,status:preset==='文件'?'已完成':preset==='任務'?'待處理':'準備中',group:preset==='競賽'?streams[6]:x.group}
 if(docType(x)){
  if(!id){
   x.date=today()
   if(!ref&&by(assetFilters.plan))x.planIds=[assetFilters.plan]
   if(!ref&&by(assetFilters.chat))x.chatIds=[assetFilters.chat]
  }
  return pop(id?'編輯資源':'新增資源',assetEditor(x),(id?btn('移至回收區',"removeRow('"+id+"')",'link'):'')+btn('取消','dlg.close()','btn push')+'<button class="primary" form="editor">儲存資源</button>')
 }
 x={...x,dueDay:x.due?.slice(0,10),dueTime:x.due?.slice(11)}
 const field=(k,t,a,attrs='')=>'<label class="field">'+t+(Array.isArray(a)?'<select name="'+k+'" '+attrs+'>'+opts(a,x[k])+'</select>':typeof a==='number'?'<textarea name="'+k+'" rows="'+a+'">'+esc(k==='check'?(x.check||[]).join('\n'):x[k])+'</textarea>':'<input name="'+k+'" type="'+(a||'text')+'" value="'+esc(x[k])+'" '+attrs+'>')+'</label>',pair=(...s)=>'<div class="pair">'+s.join('')+'</div>'
 let s='<form id="editor" onsubmit="save(event,\''+id+'\')">'+field('title','項目名稱','text','required maxlength=600')+assetFields(x)+(opp(x)?planFields(x,field):'')+pair(field('type','項目類型',opp(x)?topics.slice(1,4):topics,'onchange="typeSwitch(this.value)"'),field('status','狀態',opp(x)?['準備中','進行中','受阻','已投稿','入圍決選','獲選','未獲選','暫緩','不申請','待評估','待查證',...(['已完成','待處理'].includes(x.status)?[x.status]:[])]:status),field('priority','優先度',['高','中','低']))+pair(field('group','工作類別',streams),field('owner','負責人'))+pair(field('start','開始日期','date'),field('dueDay','截止日期','date'),field('dueTime','截止時刻（台灣）','time'))+pair(field('date','紀錄／送件日期','date'),field('percent','進度 %（留白依檢核清單）','number','min=0 max=100 step=1 placeholder="自動"'))+'<div id="amount">'+field('amount','金額（收入為正，支出為負）','number','step="0.01"')+'</div>'+'<label class="check"><input type="checkbox" name="focus" '+(x.focus?'checked':'')+'>列入優先投件</label>'+field('evidence','狀態依據或資料來源')+field('body','提案原文或工作說明',6)+field('url','原檔、對話或官方網址','url','placeholder="https://"')+field('note','備註、其他連結與回執編號',3)+field('check','檢核清單（每行一項）',3)+'<label class="field">關聯案件、前置工作或來源<select name="ref"><option value="">無</option>'+rows.filter(y=>y.id!==id&&(!docType(y)||y.id===x.ref||!y.id.match(/^(part|url|attachment|source)-/))).map(y=>'<option value="'+y.id+'" '+(x.ref===y.id?'selected':'')+'>'+esc(y.title)+'</option>').join('')+'</select></label>'+(local?'':'<label class="field">附件（單檔 20 MB 以內，' + (x.file?'上傳會取代 '+esc(x.file.name):'多個附件可另建關聯文件')+'）<input type="file" name="file"></label>')+'</form>'
 pop(opp(x)?(id?'編輯投件':'新增投件'):(id?'編輯項目':'新增項目'),s,(id?btn('移至回收區',"removeRow('"+id+"')",'link'):'')+btn('取消','dlg.close()','btn push')+'<button class="primary" form="editor">儲存項目</button>');typeSwitch(x.type,true)
}
function typeSwitch(t,keep){$('#relations').hidden=t!=='文件';$('#amount').hidden=t!=='收支';$('#amount input').required=t==='收支';if(!keep){let f=$('#editor').elements;f.status.value=['收支','文件','工作對話'].includes(t)?'已完成':topics.slice(1,4).includes(t)?'準備中':'待處理';if(t==='收支'||t==='文件'||t==='工作對話')f.date.value=today();if(topics.slice(1,4).includes(t))f.group.value=streams[6]}}
async function save(e,id){
 e.preventDefault();let f=e.target,fields=new FormData(f),y=Object.fromEntries(fields),o=by(id)||{},file=y.file;delete y.file;y.focus=!!y.focus;if(y.start&&y.dueDay&&y.start>y.dueDay)return alert('開始日期不能晚於截止日期');if(y.dueTime&&!y.dueDay)return alert('請填寫截止日期');y.due=y.dueDay+(y.dueTime?'T'+y.dueTime:'');delete y.dueDay;delete y.dueTime
 y.tags=tagsFrom(y.tags);if(y.type==='文件'){y.chatIds=fields.getAll('chatIds');y.planIds=fields.getAll('planIds');if(by(y.ref)&&(chatType(by(y.ref))||opp(by(y.ref))))y.ref=''}
 if(!y.title.trim())return alert('請輸入項目名稱')
 if(opp(y)){
  if(y.official&&!/^https?:\/\//i.test(y.official))return alert('官網請使用 http 或 https 網址')
  y.profiled=true
  if(fields.has('registration')){
   if(y.maxTeam&&Number(y.minTeam)>Number(y.maxTeam))return alert('人數下限不可高於上限')
   saveCriteria(y)
  }
  if(!id&&!y.tags.length)y.tags=['資格待確認']
  y.operationsRev=1
  y.review=(y.review||'').split('\n').map(v=>v.trim()).filter(Boolean)
  y.reviewDone=y.review.map((t,i)=>o.reviewDone?.includes((o.review||[]).indexOf(t))?i:-1).filter(i=>i>=0)
  if(!id&&!y.review.length)y.review=['確認本期收件期限與主辦方簡章','確認申請主體及公司登記要求','盤點交付內容與可用人力']
 }
 if(y.url&&!/^https?:\/\//i.test(y.url))return alert('請使用 http 或 https 網址')
 y.check=(y.check||"").split('\n').filter(x=>x.trim());y.done=y.check.map((t,i)=>o.done?.includes(o.check.indexOf(t))?i:-1).filter(i=>i>=0)
 if(file?.size){const upload=await uploadAttachment(file);if(!upload)return;y.file=upload}
 if(page===4||page===0)focusPeriod(y)
 if(page===2&&!id){mode=0;planSearch=planKind=tagChoice='';onlyStrategy=false}
 await change({...o,...y,id:id||crypto.randomUUID()})
}
function removeRow(id){if(confirm('移至回收區？可從執行歷程還原。'))change(by(id),true)}
function alerts(){pop('截止提醒','<p class="intro">顯示逾期及未來 30 天內的投件計畫。可匯出日曆，匯入個人行事曆後設定通知。</p>'+items(activePlans().filter(x=>x.due&&days(x)<=30),true),btn('匯出待辦日曆','ics()'))}
function searchBox(){pop('搜尋專案','<input autofocus type="search" placeholder="搜尋任務、提案、簡報內文、負責人…" style="width:100%" oninput="results(this.value)"><div id="results"></div>');results('');dlg.querySelector('input').focus()}
function results(q){query=q.trim().toLowerCase();const hits=master.map((t,i)=>query&&inTab(t,query)?tabCard(i,query):'').join('');$('#results').innerHTML=(hits?'<h3>文件總彙整</h3><div class="manualGrid">'+hits+'</div><h3>專案項目</h3>':'')+items(rows.filter(x=>[x.title,x.group,x.body,x.brief,x.official,...(fits[x.id]||[]),x.id==="base"?operationsText:"",...(x.review||[]),x.owner,x.type,x.status,x.url,x.note,sourceText(x),...(x.tags||[]),...(x.check||[]),...(x.comments||[]).map(y=>y.text),...(docs[x.doc]?.pages||[])].join(' ').toLowerCase().includes(query)))}
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&!dlg.open){e.preventDefault();searchBox()}if(e.key==='Escape')document.body.classList.remove('menu')})
function download(ext,text,type){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type}));a.download='ShanMate-'+today()+'.'+ext;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function backup(){pop('匯出與備份','<p class="desc">JSON 包含所有項目、逐頁文字與修改紀錄。附件保留參照，檔案本身需從項目中下載。日曆包含投件中的計畫截止日。</p><div class="tools">'+btn('完整 JSON','downloadJSON()')+btn('項目表 CSV','csv()')+btn('日曆 ICS','ics()')+'</div><div class="note">'+(local?'目前為離線副本，修改保存在此瀏覽器。':'資料儲存於私人網站。每次修改都能從「執行歷程」還原。')+'<br>資料依據總彙整、五份文件、七則專案對話的可讀內容及歷史公告，未收錄全部對話逐字稿與附件本體。截止日如有異動，請依主辦方最新公告更新。</div>')}
function downloadJSON(){download('json',JSON.stringify({...data,docs,sources,master},null,2),'application/json')}
function csv(){download('csv','\uFEFF'+[['項目','類型','狀態','類別','優先度','負責人','開始日','自訂進度 %','截止','紀錄日期','說明','連結','備註','金額'],...rows.map(x=>['title','type','status','group','priority','owner','start','percent','due','date','body','url','note','amount'].map(k=>x[k]))].map(a=>a.map(v=>'"'+String(v??'').replace(/^[=+@\-\t\r]/,"'$&").replaceAll('"','""')+'"').join(',')).join('\r\n'),'text/csv;charset=utf-8')}
function ics(){const upcoming=activePlans().filter(x=>x.due);if(!upcoming.length)return alert('尚無排期待辦');const utc=d=>d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';download('ics',['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//ShanMate//TW',...upcoming.flatMap(x=>['BEGIN:VEVENT','UID:'+x.id+'@shanmate','DTSTAMP:'+utc(new Date()),dayOnly(x.due)?'DTSTART;VALUE=DATE:'+x.due.replaceAll('-',''):'DTSTART:'+utc(new Date(x.due+'+08:00')),'SUMMARY:截止｜'+x.title.replace(/[\\,;]/g,'\\$&'),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:ShanMate','TRIGGER:-P1D','END:VALARM','END:VEVENT']),'END:VCALENDAR',''].join('\r\n'),'text/calendar')}
init()

