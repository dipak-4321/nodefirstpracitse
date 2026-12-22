let db = null
const {MongoClient, ObjectId} = require('mongodb')
MongoClient.connect('mongodb://localhost:27017')

.then((client)=>{
    console.log("connected")
    db = client.db('kist')
})

.catch((err)=>{
    console.log(err.message)
    process.exit(0)
})

const createProduct = async (req,res)=>{

}

const fetchProduct = async (req,res)=>{

}

const deleteProduct = async (req,res)=>{
    
}

const updateProduct = async (req,res)=>{
   
}

module.exports = {
    createProduct,
    fetchProduct,
    deleteProduct,
    updateProduct
}