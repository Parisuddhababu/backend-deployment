const { protect,authorization } = require("../middleware/authMiddleware");
const express = require("express");
const router = express.Router();
const {getTotalRevenue,getOrdersPerCustomer, getTopCustomers,getCustomerSpending } = require("../controllers/analyticsController");

router.get("/total-revenue",protect,authorization('admin'), getTotalRevenue);
router.get("/orders-per-customer",protect,authorization('admin'), getOrdersPerCustomer);
router.get("/top-customers",protect,authorization('admin'), getTopCustomers);
router.get('/customer-spending',protect, getCustomerSpending);

module.exports = router;