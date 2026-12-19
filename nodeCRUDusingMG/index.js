const http = require("http")
const {MongoClient} = require("mongodb")
const { type, setMessage } = require("./modules/common")
const { createUser, readUser, deleteUser, updateUser } = require("./modules/user")
let db = null //it's value will change

MongoClient.connect("mongodb://localhost:27017")

.then((client)=>{
    console.log("Database has been connected")
    db = client.db('kist')
})

.catch((err)=>{
    console.log(err.message)
    process.exit(0)
})

const server = http.createServer(async( req , res)=>{
    const method = req.method
    const url = req.url

    if(!(url === '/user')){
        res.writeHead(404,type)
        res.end(setMessage("Endpoint not found"))
        return
    }

    if(!(method === "GET" || method === "POST" || method === "PUT" || method === "DELETE") ){
        res.writeHead(500,type)
        res.end(setMessage("Methods not allowed"))
        return
    }

    if(!db){
        res.writeHead(500,type)
        res.end(setMessage("DataBase initilization failed"))
        return
    }

    let Student = db.collection("students")
    
    if(method === 'GET') readUser(req,res,Student)

    if(method === 'POST') createUser(req,res,Student)

    if(method === 'DELETE') deleteUser(req,res,Student)

    if(method === 'PUT') updateUser(req, res , Student)
  
})

server.listen(8080,console.log('server is running'))