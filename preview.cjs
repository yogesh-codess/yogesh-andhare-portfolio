const http=require('node:http'),fs=require('node:fs'),path=require('node:path')
const root=path.join(__dirname,'dist')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.mp4':'video/mp4','.webm':'video/webm','.wasm':'application/wasm','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.pdf':'application/pdf','.json':'application/json','.woff2':'font/woff2'}
http.createServer((req,res)=>{
 const stop=code=>{res.writeHead(code);res.end()}
 try{
  const u=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
  const file=path.resolve(root,'.'+(['/','/myworks','/myworks/'].includes(u)?'/index.html':u))
  if(!file.startsWith(root+path.sep)||!fs.statSync(file).isFile())return stop(404)
  const size=fs.statSync(file).size
  let start=0,end=size-1
  const m=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
  if(m){start=Number(m[1]);if(m[2])end=Math.min(end,Number(m[2]));if(start>end)return stop(416);res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size)}
  res.writeHead(m?206:200,{'Accept-Ranges':'bytes','Content-Length':end-start+1,'Content-Type':types[path.extname(file)]||'application/octet-stream'})
  if(req.method==='HEAD')return res.end()
  fs.createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res)
 }catch{return stop(404)}
}).listen(4173,'127.0.0.1',()=>console.log('Open http://127.0.0.1:4173 in your browser. Press Ctrl+C to stop.'))
