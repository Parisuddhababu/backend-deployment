const Order = require('../models/Order');

exports.createOrder = async (req, res, next) => {
    
    try {

        const order = await Order.create({
            productName: req.body.productName,
            price: req.body.price,
            quantity: req.body.quantity,
            status: req.body.status,
            customer: req.body.customerId
        });

        res.status(201).json(order);

    } catch (error) {
        next(error);
    }
};

exports.getOrders = async (req,res,next)=>{
try{
    const page = parseInt(req.query.page) || 1;
    const limit= parseInt(req.query.limit) || 10;
    const skip = parseInt(page-1)*limit;

    const filter = {}

    if(req.query.productName){
        const search = req.query.productName;

        filter.productName = new RegExp(`^${search}`, "i")
    }
    if(req.query.price){
        filter.price = req.query.price
    }
    if(req.query.quantity){
        filter.quantity =  req.query.quantity
    }
        if(req.query.customer){
        filter.customer = req.query.customer
    }

    const customers =await Order.find(filter).skip(skip).limit(limit);
    const total = await Order.countDocuments(filter);
    res.json({
        page:page,
        limit:limit,
        totalPages:Math.ceil(total/limit),
        data : customers
    }) 
}
catch(error){
next(error)
}
}

exports.updateOrders = async (req,res,next)=>{
    try {
        const order = await Order.findByIdAndUpdate(req.params.id, req.body,
        {
        new: true,       
        runValidators: true
        });
        if(!order){
            return res.status(404).json({
                message : 'order not found'
            })
        }
        res.json(order)
    }
    catch(err){
        next(err)
    }
}

exports.deleteOrder = async (req,res,next)=>{
    try{
        const order = await Customer.findByIdAndDelete(req.params.id);
        if(!order){
            return res.status(404).json({
                message: 'order not found'
            })
        }
        res.json({
            message : 'order deleted successfully'
        })
    }
    catch(err){
        next(err)
    }
}