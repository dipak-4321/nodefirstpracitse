const dotenv = require('dotenv')
dotenv.config()

const mongoose = require('mongoose')
mongoose.connect(process.env.DB)

const express = require('express')
const morgan = require('morgan')
const { fetchProduct, createProduct, updateProduct, deleteProduct } = require('./controller/product.controller')
const app = express()
app.listen(8080,console.log("server is running"))

app.use(express.json())
app.use(express.urlencoded({extended : false}))
app.use(morgan("dev"))


app.get('/product', fetchProduct)
app.post('/product', createProduct)
app.put('/product/:id', updateProduct)
app.delete('/product/:id', deleteProduct)