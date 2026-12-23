const mongoose = require('mongoose')
mongoose.connect('mongodb://localhost:27017/newdb')

.then(()=>{
    console.log('Database Connected')
})

.catch((err)=>{
    console.log(err.message)
    process.exit(0)
})

const express = require('express')
const { fetchProduct, createProduct, updateProduct, deleteProduct } = require('./module/product.module')
const app = express()
app.listen(8080,console.log('server is runing'))

app.use(express.json())
app.use(express.urlencoded({extended : false}))

app.get('/product', fetchProduct)

app.post('/product', createProduct )

app.put('/product/:id', updateProduct )

app.delete('/product/:id', deleteProduct)

