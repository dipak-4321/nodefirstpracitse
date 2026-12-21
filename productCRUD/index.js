const {MongoClient} = require('mongodb')
const http = require('http')
const { type } = require('./modules/common')
const { fetchProduct, createProduct, updateProduct, deleteProduct } = require('./modules/products')
let db = null

MongoClient.connect("mongodb://localhost:27017")

.then((client)=>{
    console.log("connected")
    db = client.db('kist')
})

.catch((err)=>{
    console.log(err.message)
    process.exit(0)
})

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
    if(!db){
        res.writeHead(500,type)
        res.end(JSON.stringify({'message': 'Database initilization failed'}))
        return
    }
    let Product = db.collection('products')

    if(method === 'GET') fetchProduct(req,res,Product)
    
    if(method === 'POST') createProduct(req,res,Product)
    
    if(method === 'PUT') updateProduct(req,res,Product)
    
    if(method === 'DELETE') deleteProduct(req,res,Product)
    
})

server.listen(8080,()=>{
    console.log("server started")
    console.log("server is running")}
)