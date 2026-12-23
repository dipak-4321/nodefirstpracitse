const ProductModel = require('../schema/product.schema')

const createProduct = async (req,res)=>{
    try{
      const data = await ProductModel.create(req.body)
      res.status(200).json(data)
    }
    catch(err){
        res.json({message : err.message})
    }
}

const fetchProduct = async (req,res)=>{
    try{
      const data = await ProductModel.find()
      res.status(200).json(data)
    }
    catch(err){
        res.json({message : err.message})
    }    
}

const updateProduct = async (req,res)=>{
    try{
        const {id} = req.params
        const data = await ProductModel.findByIdAndUpdate(id,req.body,{new : true})
        res.status(200).json(data)
    }
    catch(err){
        res.json({message : err.message})
    }   
}

const deleteProduct = async (req,res)=>{
    try{
        const {id} = req.params
        console.log(id)
        const data = await ProductModel.findByIdAndDelete(id)
        res.status(200).send(data)
    }
    catch(err){
        res.json({message : err.message})
    }    
}
module.exports = {
    createProduct,
    fetchProduct,
    deleteProduct,
    updateProduct

}