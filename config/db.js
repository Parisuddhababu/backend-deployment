const Mongoose = require('mongoose');

const connectDb = async ()=>{
    try {
        await Mongoose.connect('mongodb://127.0.0.1:27017/customerDB');
        console.log('mongodb connected successfully')
    }
    catch(error){
        console.log(error.message, 'connection failed')
        process.exit(1);
    }
}

module.exports = connectDb; 