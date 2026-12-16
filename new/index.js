const http = require('http')
const url  = require('url')
const queryString = require('querystring')

const server =http.createServer((req,res)=>{
   res.writeHead(200,{'Content-Type':'application/json'})
   res.end(JSON.stringify({msg:'hi'}))
})
server.listen(8080,()=>console.log("server is running"))