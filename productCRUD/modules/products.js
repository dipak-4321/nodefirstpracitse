const { ObjectId } = require("mongodb")
const { type } = require("./common")
const queryString = require('querystring')
const url = require('url')

const createProduct = (req,res,Product)=>{
    try {
        let payload = ''
        req.on('data',(chunks)=>{
            payload = payload + chunks.toString()
        })
        req.on('end',async ()=>{
            const data = queryString.parse(payload)
             await Product.insertOne(data)
             res.writeHead(200,type)
             res.end(JSON.stringify(data))
             return
        })
    } catch (err) {
        res.writeHead(500,type)
        res.end(JSON.stringify({'message':err.message}))
        return
    }
}

const fetchProduct =async (req,res,Product)=>{
    try {
        const data = await Product.find().toArray()
        res.writeHead(200,type)
        res.end(JSON.stringify(data))
        return
    } catch (err) {
        res.writeHead(500,type)
        res.end(JSON.stringify({'message':err.message})) 
        return   
    }
}

const deleteProduct = async (req,res,Product)=>{
    try {
         const {query} = url.parse(req.url,true)
         console.log(query.id)
         await Product.deleteOne({_id : new ObjectId(query.id)})
         res.writeHead(200,type)
         res.end(JSON.stringify({'message': 'Deleted sucessfully'}))
         return
    } catch (err) {
        res.writeHead(500,type)
        res.end(JSON.stringify({'message':err.message})) 
        return      
    }
}

const updateProduct = (req,res,Product)=>{
    try {
        let payload = ''
        req.on('data',(chunks)=>{
            payload = payload + chunks.toString()
        })
        req.on('end',async ()=>{
            const {name,newname} = queryString.parse(payload)
            const data = await Product.updateOne({name : name},{$set : {name : newname}})
            console.log(data)
            res.end("sucess")
        })
    } catch (err) {
        res.writeHead(500,type)
        res.end(JSON.stringify({'message':err.message})) 
        return       
    }
}

module.exports = {
    createProduct,
    deleteProduct,
    fetchProduct,
    updateProduct
}

