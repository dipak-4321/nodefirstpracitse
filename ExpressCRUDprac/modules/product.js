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
    try{      
       const id = req.params
       console.log(req.query)
       const query = req.query
        // const {id} = req.query //trying by using query
        const Student = db.collection('students')
        const data = await Student.deleteOne({_id : new ObjectId(query.id)})//passing directly id params is working
        res.status(200).json({'message' : 'Deleted Sucessfully'})
    }
    catch(err){
        res.status(200).json({'message' : err.message})
    }     
}

const updateProduct = async (req,res)=>{
    try{      
        console.log(req.params)
        const payload = req.params
        const Student = db.collection('students')
        const data = await Student.updateOne({_id : new ObjectId(payload)},{$set : req.body})
        res.status(200).json({'message' : 'updated sucessfully'})
    }
    catch(err){
        res.status(200).json({'message' : err.message})
    }    
}

module.exports = {
    createProduct,
    fetchProduct,
    deleteProduct,
    updateProduct
}