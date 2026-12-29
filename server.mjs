export default {async fetch(req,env){
const url=new URL(req.url),path=url.pathname,store=env.BUCKET
const res=(v,code=200,headers={})=>new Response(v,{status:code,headers:{'Cache-Control':'private,no-store','X-Content-Type-Options':'nosniff',...headers}})
if(req.method==='GET'){
 if(path==='/')return res(HTML,200,{'Content-Type':'text/html; charset=utf-8'})
 if(path==='/api'){let b=await store.get('workspace.json');return res(b?b.body:'null',200,{'Content-Type':'application/json',etag:b?b.httpEtag:'"new"'})}
 if(/^\/file\/[a-f0-9-]{36}$/.test(path)){let b=await store.get(path.slice(1));return b?res(b.body,200,{'Content-Disposition':'attachment','Content-Type':'application/octet-stream'}):res('',404)}
}
if(req.headers.get('sec-fetch-site')==='cross-site')return res('',403)
if(path==='/upload'&&req.method==='POST'&&req.headers.get('x-upload')==='1'){
 if(!req.body||!(Number(req.headers.get('content-length'))<=20971520))return res('',413)
 let key=crypto.randomUUID();await store.put('file/'+key,req.body);return res(key)
}
if(path==='/api'&&req.method==='PUT'&&req.headers.get('content-type')==='application/json'){
 const tag=(req.headers.get('if-match')||'').replaceAll('"','')
 let s=await req.text();if(s.length>5000000)return res('',413)
 let d=JSON.parse(s);if(!tag||!Array.isArray(d.rows)||!d.rows.every(x=>/^[a-zA-Z0-9-]+$/.test(x.id))||!Array.isArray(d.log))return res('',400)
 let obj=await store.put('workspace.json',s,{onlyIf:tag==='new'?{etagDoesNotMatch:'*'}:{etagMatches:tag}})
 return obj?res('ok',200,{etag:obj.httpEtag}):res('',409)
}
return res('',404)
}}
