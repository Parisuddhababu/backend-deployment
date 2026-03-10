const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    productName: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true
    },

    quantity: {
        type: Number,
        default: 1
    },
     status: {
        type: String,
        enum: ['pending', 'completed', 'cancelled'],
        default: 'pending'
    },

    customer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Customer',
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);