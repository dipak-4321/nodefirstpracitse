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

}

const deleteProduct = async (req,res)=>{
   
}
module.exports = {
    createProduct,
    fetchProduct,
    deleteProduct,
    updateProduct

}