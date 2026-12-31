// Local review server. The exported pages and the published videos remain untouched.
const send = require('next/dist/compiled/send')
const { extname } = require('node:path')
require('node:http').createServer((req,res)=>{
 let path=req.url.split('?')[0],root='out'
 if(path==='/compare'){root='reels/lenses/editorial';path='/compare.html'}
 if(path==='/previous.mp4')path='/media/claude-lenses/highlight.mp4'
 else if(['/media/claude-lenses/highlight.mp4','/media/claude-lenses/poster.webp'].includes(path)){
  root='build/editorial';path=path.slice(path.lastIndexOf('/'))
 }
 if(path.endsWith('/')) path+='index.html'
 if(!extname(path))path+='.html'
 send(req,path,{root,maxAge:0}).on('error',()=>{res.statusCode=404;res.end()}).pipe(res)
}).listen(4148,'127.0.0.1')
