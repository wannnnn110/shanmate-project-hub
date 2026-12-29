import fs from 'node:fs'
const read=f=>fs.readFileSync(f,'utf8'),code=read('seed.js').replace('DOCUMENTS',()=>read('docs.json'))+read('archive.js').replace('SOURCES',()=>read('sources.json'))+read('library.js').replace('MASTERDATA',()=>read('master.json'))+read('app.js')+read('timeline.js')+read('forms.js')
new Function(code)
const html=read('index.html').replace('</style>',()=>read('theme.css')+'</style>').replace('ART',()=> 'data:image/webp;base64,'+fs.readFileSync('ridge.webp').toString('base64')).replaceAll('LOGOPNG',()=> 'data:image/png;base64,'+fs.readFileSync('logo.png').toString('base64')).replace('CODE',()=>code.replaceAll('</script','<\\/script'))
fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true})
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json')
fs.writeFileSync('dist/server/index.js','const HTML='+JSON.stringify(html)+';\n'+read('server.mjs'))
fs.writeFileSync('/workspace/ShanMate.html',html)
