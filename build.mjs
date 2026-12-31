import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8'),code=read('seed.js').replace('DOCUMENTS',()=>read('docs.json'))+read('archive.js').replace('SOURCES',()=>read('sources.json'))+read('library.js').replace('MASTERDATA',()=>read('master.json'))+read('app.js')+read('catalog.js')+read('timeline.js')+read('hub.js')+read('assets.js')+read('planView.js').replace('PLANRECORDS',()=>JSON.stringify(read('opportunities.txt')))+read('strategy.js')+read('assessment.js')+read('forms.js')
new Function(code)
const logo='data:image/png;base64,'+fs.readFileSync('logo.png').toString('base64')
const html=read('index.html').replaceAll('LOGOPNG',()=>logo).replace('</style>',()=>read('theme.css')+read('hub.css')+read('planView.css')+'</style>').replace('ART',()=> 'data:image/webp;base64,'+fs.readFileSync('ridge.webp').toString('base64')).replace('CODE',()=>code.replaceAll('LOGOPNG',()=>logo).replaceAll('</script','<\\/script'))
fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true})
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
fs.writeFileSync('dist/server/index.js','const HTML='+JSON.stringify(html)+';\n'+read('server.mjs'))
fs.writeFileSync('dist/ShanMate.html',html)
// 靜態版（GitHub Pages 用）：不連伺服器、不用儲存空間，編輯只保存在各自瀏覽器的 localStorage，不支援上傳檔案。
const online="const local=location.protocol==='file:'"
if(!html.includes(online))throw Error('static build: local switch not found')
fs.mkdirSync('docs',{recursive:true})
// 版本戳記只到日期，方便確認 Pages 是否已更新，同一天重建不會產生多餘差異。
const stamp='<meta name="static-build" content="'+new Date(Date.now()+28800000).toISOString().slice(0,10)+'">'
fs.writeFileSync('docs/index.html',html.replace(online,()=>'const local=true').replace('<meta charset=utf-8>',m=>m+stamp))
fs.writeFileSync('docs/.nojekyll','')
