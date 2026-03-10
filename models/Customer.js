const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true,'customer name is required'],
        trim :true,
    },
    email:{
        type: String,
        required:[true,'email is required'],
        unique : true,
        lowercase:true
    },
    phoneNumber:{
        type:String,
        required:[true,'phone number required'],
    }
})

customerSchema.virtual('orders', {
    ref: 'Order',
    localField: '_id',
    foreignField: 'customer'
});

customerSchema.set('toObject', { virtuals: true });
customerSchema.set('toJSON', { virtuals: true });

customerSchema.index({name :'text',emailL:'text'})

module.exports = mongoose.model('Customer',customerSchema);