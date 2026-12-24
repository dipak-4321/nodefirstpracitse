const {Schema , model} = require('mongoose')
const productSchema = new Schema({
    title : String,
    price : Number,
    discount : Number,
    category : String,
    quantity : Number
},{timestamps : true})

const ProductModel = model("Product",productSchema)
module.exports = ProductModel