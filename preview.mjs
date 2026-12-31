import http from 'node:http'
import worker from './dist/server/index.js'
let mem=new Map()
const BUCKET={get:k=>mem.get(k),put:async(k,body,opts)=>{const cond=opts?.onlyIf;
if(cond?.etagDoesNotMatch==='*'&&mem.has(k))return null;
if(cond?.etagMatches!==undefined&&mem.get(k)?.etag!==cond.etagMatches)return null;
const etag=crypto.randomUUID();const b={body:await new Response(body).arrayBuffer(),etag,httpEtag:'"'+etag+'"'};mem.set(k,b);return b}}
http.createServer(async(req,res)=>{let r=await worker.fetch(new Request('http://localhost'+req.url,{method:req.method,headers:req.headers,body:req.method==='GET'||req.method==='HEAD'?undefined:req,duplex:'half'}),{BUCKET});res.writeHead(r.status,Object.fromEntries(r.headers));res.end(Buffer.from(await r.arrayBuffer()))}).listen(Number(process.argv.includes('--port') ? process.argv[process.argv.indexOf('--port')+1] : process.env.PORT||5173),'127.0.0.1')
