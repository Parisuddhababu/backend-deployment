const express = require('express');
const connectDb = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');
const customerRoutes= require('./routes/customerRoutes');
const authRoutes = require("./routes/authRoutes");
const orderRoutes = require('./routes/orderRoutes');
const analyticsRoutes = require("./routes/analyticsRoutes");


const app = express();
const port = 5000;

//db connection
connectDb();

//middleware
app.use(express.json());

//route handler
app.use("/api/auth", authRoutes);
app.use('/api/customers',customerRoutes);
app.use('/api/orders',orderRoutes)
app.use("/api/analytics", analyticsRoutes);

//error hanlder
app.use(errorHandler);

app.listen(port,()=>{
    console.log(`server started on ${port}`)
})

