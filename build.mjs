import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8'),code=read('seed.js').replace('DOCUMENTS',()=>read('docs.json'))+read('archive.js').replace('SOURCES',()=>read('sources.json'))+read('library.js').replace('MASTERDATA',()=>read('master.json'))+read('app.js')+read('catalog.js')+read('timeline.js')+read('hub.js')+read('assets.js')+read('planView.js').replace('PLANRECORDS',()=>JSON.stringify(read('opportunities.txt')))+read('strategy.js')+read('assessment.js')+read('forms.js')
new Function(code)
const logo='data:image/png;base64,'+fs.readFileSync('logo.png').toString('base64')
const html=read('index.html').replaceAll('LOGOPNG',()=>logo).replace('</style>',()=>read('theme.css')+read('hub.css')+read('planView.css')+'</style>').replace('ART',()=> 'data:image/webp;base64,'+fs.readFileSync('ridge.webp').toString('base64')).replace('CODE',()=>code.replaceAll('LOGOPNG',()=>logo).replaceAll('</script','<\\/script'))
fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true})
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
fs.writeFileSync('dist/server/index.js','const HTML='+JSON.stringify(html)+';\n'+read('server.mjs'))
fs.writeFileSync('dist/ShanMate.html',html)
