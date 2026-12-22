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
    try{      
        const Student = db.collection('students')
        const payload = req.body
        await Student.insertOne(payload)
        res.status(200).json(payload)
    }
    catch(err){
        res.status(200).json({'message' : err.message})
    }
}

const fetchProduct = async (req,res)=>{
    try{  
        console.log(req.query)    
        const Student = db.collection('students')
        const data = await Student.find().toArray()
        res.status(200).json(data)
    }
    catch(err){
        res.status(200).json({'message' : err.message})
    }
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