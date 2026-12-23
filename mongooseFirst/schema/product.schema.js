const {Schema, model} = require('mongoose')
const productSchema = new Schema({
    title : String,
    price : Number,
    quantity : Number,
    category : String
},{timestamps : true})
const ProductModel = model("Product", productSchema)
module.exports = ProductModel