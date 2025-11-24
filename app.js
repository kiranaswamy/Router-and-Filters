const express = require('express');
const app = express();

const orderRoutes = require('./routes/orders')
const userRoutes = require('./routes/users')


app.use('/orders',orderRoutes)
app.use('/users',userRoutes)

app.listen(3000,()=>{
    console.log('server is running in 3000 port')
})