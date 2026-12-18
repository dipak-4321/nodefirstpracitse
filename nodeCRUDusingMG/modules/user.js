const { type, setMessage } = require("./common")

const readUser = async (req,res,Student) =>{
    try{
        const data = await Student.find().toArray()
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
const createUser = async (req,res,Student) => {
    try{
            const payload = {
            name : 'dipika',
            gpa : 'A',
            age : 25,
            city : 'ktm'
        }
        const data = await Student.insertOne(payload)
        console.log(data)
        res.writeHead(200,type)
        res.end(JSON.stringify(payload))
        return
    }
    catch(err){
        res.writeHead(500, type)
        res.end(setMessage(err.message)) 
        return   
    }
}
const deleteUser = () => {
    try{

    }
    catch(err){
         res.writeHead(500, type)
        res.end(setMessage(err.message))   
    }    
}
const updateUser = () => {
    try{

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