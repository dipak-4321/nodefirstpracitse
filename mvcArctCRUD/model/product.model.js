const {Schema , model} = require('mongoose')

const validateEmail = (email)=>{
    const pattern = /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9._%+-]+@gmail\.com$/;
    return pattern.test(email)
}
const productSchema = new Schema({
    title : {
        type : String,
        required : true,
        trim : true,
        maxlength : 15,
        lowercase : true
    },
    price : {
        type : Number,
        required : true
    },
    discount : {
        type : Number,
        enum : [0,10,15,20,25,30],
        default : 0
    },
    email : {
        type : String,
        required : true,
        match : [
            /^(?=.*[a-zA-Z])(?=.*[0-9])[a-zA-Z0-9._%+-]+@gmail\.com$/,
            'Invalid email'
        ]
        // validate : {
        //     validator : validateEmail,
        //     message : 'invalid email'
        // }
    },
    category : {
        type : String,
        lowercase : true,
        required : true  
    },
    quantity : {
        type : Number,
        required : true
    }
},{timestamps : true})

const ProductModel = model("Product",productSchema)
module.exports = ProductModel