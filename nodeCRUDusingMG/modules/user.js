const { type, setMessage } = require("./common")
const queryString = require("querystring")
const {ObjectId} = require('mongodb')
const url = require('url')

const readUser = async (req,res,Student) =>{
    try{
        const data = await Student.find().sort({createdAt : -1}).toArray()
        console.log(data)
        res.writeHead(200,type)
        res.end(JSON.stringify(data))
        return
    }
    catch(err){
        res.writeHead(500, type)
        res.end(setMessage(err.message))
        return
    }
}
const createUser = (req,res,Student) => {
    try{
        let payload = ''
        req.on('data',(chunks)=>{
          payload = chunks.toString()
        })
        req.on('end',async ()=>{
            const data = queryString.parse(payload)
            data.createdAt = new Date()
            await Student.insertOne(data)
            res.writeHead(200,type)
            res.end(JSON.stringify(data))
        })
        return
    }
    catch(err){
        res.writeHead(500, type)
        res.end(setMessage(err.message)) 
        return   
    }
}
const deleteUser = async (req,res,Student) => {
    try{
        await Student.deleteOne({_id :new ObjectId('6b2564709762b2ea7aa573fa')})
        res.end(setMessage("Deleted Sucessfully"))
    }
    catch(err){
         res.writeHead(500, type)
        res.end(setMessage(err.message))   
    }    
}
const updateUser = (req,res,Student) => {
    try{
        let payload = ''
        req.on('data',(chunks)=>{
            payload = payload + chunks.toString()
        })
        req.on('end',async ()=>{
        const data = await queryString.parse(payload)
        Student.updateOne({name : "don"},{$set :{name: data.name}})
        res.writeHead(200,type)
        res.end("Update sucess")
        })
    }
    catch(err){
        res.writeHead(500, type)
        res.end(setMessage(err.message))  
    }    
}
module.exports = {
    createUser,
    readUser,
    deleteUser,
    updateUser
}