const {Mongoclient} = require('mongoose')
Mongoclient.connect('mongodb://localhost:27017/newdb')

const express = require('express')
const { fetchProduct, createProduct, updateProduct, deleteProduct } = require('./controller/product.controller')
const app = express()
app.listen(8080,console.log("server is running"))

app.get('/product', fetchProduct)
app.post('/product', createProduct)
app.post('/product/:id', updateProduct)
app.post('/product/:id', deleteProduct)