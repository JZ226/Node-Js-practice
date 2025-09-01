const express = require('express')
const app = express()
const morgan = require('morgan')
const authorize = require('./authorize')
const logger = require('./logger')
// Function which we passed in get If we made a function like this then we add it any get middleware

// const logger = (req,res,next)=>{
//      const method = req.method
//     const url = req.url
//     const time = new Date().getFullYear()
//     console.log(method,url,time)
//     next();
// }
 
// If we want to add logger function to all middleware manually then we used 

// app.use([logger,authorize])   // we made both function in different files
 
app.use(morgan('tiny'))

app.get('/',(req,res)=>{
                
    //This we do middleware requests inside the get 

    // const method = req.method
    // const url = req.url
    // const time = new Date().getFullYear()
    // console.log(method,url,time)
    res.send('HOME PAGE')
})

app.get('/api/products',(req,res)=>{
    res.send('Products')
})

app.listen(4000, () => {
    console.log('Server running on http://localhost:4000');
});