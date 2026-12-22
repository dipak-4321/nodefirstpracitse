let db = null
const {MongoClient} = require('mongodb')
MongoClient.connect('mongodb://localhost:27017')

.then((client)=>{
    console.log("connected")
    db = client.db('kist')
})

.catch((err)=>{
    console.log(err.message)
    process.exit(0)
})

const express = require("express")
const app = express()
app.listen(8080,console.log('server is running'))

app.use(express.json())
app.use(express.urlencoded({extended : false}))

app.get('/',(req,res)=>{
    // res.status(200).send('sucess') //for string
    res.status(200).json({'message':'get request sucess'})
})



app.post('/',async(req,res)=>{
    let Student = db.collection('students')
    console.log(req.body)
    let payload = req.body
    await Student.insertOne(payload)
    res.status(200).json(payload)
})

app.put('/',(req,res)=>{
    res.status(200).json({'message' : 'put request sucess'})
})

app.delete('/',(req,res)=>{
    res.status(200).json({'message' : 'delete request sucess'})
})