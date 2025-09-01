const express = require('express')
const { products } = require('./data')
const app = express()

// This code is used to access all the products

app.get('/api/products',(req,res)=>{
    const newProducts = products.map((product)=>{
        const { id, name } = product
        return {id,name}
    })
    res.json(newProducts)
})
 
// This code is used to access only one product 

app.get('/api/products/:productID',(req,res)=>{
    // console.log(req)
    // console.log(req.params)
    const {productID} = req.params
    const singleProduct = products.find((product)=> product.id === Number(productID) )
    if(!singleProduct){
        return res.status(404).send('Product does not Exsit')
    }
   return res.json(singleProduct)
})
app.get('/api/v1/query',(req,res)=>{
            const { search , limit } = req.query
            let sortedProducts = [...products]      //? //SSR? 
            if(search){
                sortedProducts = sortedProducts.filter((product)=>{
                      return product.name.startsWith(search)
                })   
            }
            if (limit){
                sortedProducts = sortedProducts.slice(0,Number(limit))
            }
             res.status(200).json(sortedProducts)
})


app.listen(5000,()=>{
    console.log('Server is listening on port 5000....')
})