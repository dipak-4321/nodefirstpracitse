const http = require("http")
const {MongoClient} = require("mongodb")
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
        res.writeHead(404,{"Content-Type" : "application/json"})
        res.end(JSON.stringify({"message" : "failed"}))
        return
    }
    
    if(method === 'GET')
    {
        try{
            const Student = db.collection('students')
            const data = await Student.find().toArray()
            console.log(data)
            res.writeHead(200,{"Content-Type" : "application/json"})
            res.end(JSON.stringify(data))
            return
        }

        catch(err){
            res.writeHead(500,{'Content-Type' : 'application/json'})
            res.end(JSON.stringify({message : err.message  }))
            return
        }
    }

    if(method === 'POST')
    {
        try{
          const payload = {
            name : "don",
            city : 'kathmandu',
            age : 69,
            passion : "dakaiti"
          }
          const Student = db.collection("students")
          const data = await Student.insertOne(payload)
          console.log(data) 

          res.writeHead(200,{'Content-Type' : 'application/json'})
          res.end(JSON.stringify(payload))
          return
        }
        
        catch(err){
            res.writeHead(500,{"Content-Type" : "application/json"})
            res.end(JSON.stringify({message : err.message}))
            return
        }
        
    }

    res.writeHead(200,{"Content-Type" : "application/json"})
    res.end(JSON.stringify({"message" : "sucess"}))

})

server.listen(8080,console.log('server is running'))