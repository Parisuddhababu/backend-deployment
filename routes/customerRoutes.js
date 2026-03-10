const { protect,authorization } = require("../middleware/authMiddleware");

const express= require('express');
const router = express.Router();

const {
    createCustomer,
    getCustomers,
    updateCustomers,
    deleteCustomer
}=require('../controllers/customerController');

router.post('/create',protect,createCustomer);
router.get('/', getCustomers);
router.put('/:id',protect,authorization('admin'),updateCustomers)
router.delete('/:id',protect,deleteCustomer)

module.exports = router;