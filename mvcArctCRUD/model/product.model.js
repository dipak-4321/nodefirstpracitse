const {Schema , model} = require('mongoose')
const productSchema = new Schema({
    title : String,
    price : Number,
    discount : Number,
    catergory : String
})

const ProductModel = model("Product",productSchema)
module.exports = ProductModel