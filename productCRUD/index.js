
const http = require('http')
const { type } = require('./modules/common')



const server = http.createServer((req,res)=>{
    const url =req.url
    if(!(url.startsWith('/product'))){
        res.writeHead(404,type)
        res.end(JSON.stringify({'message': 'page not available'}))
        return
    }
    const method = req.method
    if(method !== "GET" && method !== "POST" && method !== "PUT" && method !== "DELETE" ){
        res.writeHead(405,type)
        res.end(JSON.stringify({'message' : 'Method not allowed'}))
        return
    }

})

server.listen(8080,()=>{
    console.log("server started")
    console.log("server is running")}
)