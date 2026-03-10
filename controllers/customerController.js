const Customer = require('../models/Customer');
const Order = require('../models/Order');
const redisClient = require('../config/redisClient');

exports.createCustomer =async (req,res,next)=>{
try{
    const customer = await Customer.create(req.body);
    res.status(201).json(customer);
}
catch(error){
    next(error);
}
}

exports.getCustomers = async (req,res,next)=>{
try{
    const limit= parseInt(req.query.limit) || 10;
    const lastId = req.query.lastId;

    // Create a unique cache key
    const cacheKey = `customers:${limit}:lastId:${lastId || '0'}:name:${req.query.name || ''}:email:${req.query.email || ''}:phone:${req.query.phoneNumber || ''}`;

    // Check if data exists in Redis
    const cachedData = await redisClient.get(cacheKey);
    if (cachedData) {
      return res.json(JSON.parse(cachedData));
    }

    //If not cached → fetch from MongoDB
    const filter = {}

    if(req.query.name){
        filter.name = {$regex:req.query.name,$options:'i'}
    }
    if(req.query.email){
        filter.email = {$regex : req.query.email , $options :'i'}
    }
    if(req.query.phoneNumber){
        filter.phoneNumber = {$regex : req.query.phoneNumber , $options: 'i'}
    }
    if(lastId) filter._id = { $gt: mongoose.Types.ObjectId(lastId) };

    const customers = await Customer.aggregate([
        { $match: filter },
        {
            $lookup: {
            from: "orders",
            localField: "_id",
            foreignField: "customer",
            as: "orders"
            }
        },
        {
            $addFields: {
            ordersCount: { $size: "$orders" } 
            }
        },
        { $sort: { _id: 1 } },
        { $limit: limit },
        {
            $project: {
            name: 1,
            email: 1,
            phoneNumber: 1,
            ordersCount: 1,
            orders: 1 }  
        }
        ]);

     const nextCursor = customers.length ? customers[customers.length - 1]._id : null;
     const response = { limit, nextCursor, data: customers };
    await redisClient.setEx(cacheKey, 60, JSON.stringify(response));
    res.json({
        limit:limit,
        nextCursor,
        data : customers
    }) 
}
catch(error){
next(error)
}
}

exports.updateCustomers = async (req,res,next)=>{
    try {
        const customer = await Customer.findByIdAndUpdate(req.params.id, req.body,
        {
        new: true,       
        runValidators: true
        });
        if(!customer){
            return res.status(404).json({
                message : 'customer not found'
            })
        }
        res.json(customer)
    }
    catch(err){
        next(err)
    }
}

exports.deleteCustomer = async (req,res,next)=>{

    try{
        const customerId = req.params.id;
        const existingOrders= await Order.exists({customer:customerId});

        if(existingOrders){
            return res.status(400).json({
                message:'Cannot delete customer. Customer has associated orders.'
            })
        }
        const customer = await Customer.findByIdAndDelete(customerId);
        if(!customer){
            return res.status(404).json({
                message: 'customer not found'
            })
        }
        res.json({
            message : 'customer deleted successfully'
        })
    }
    catch(err){
        next(err)
    }
}




