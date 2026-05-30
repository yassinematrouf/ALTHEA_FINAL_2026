const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');
const jwt = require('jsonwebtoken');

const optionalAuth = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
        jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
            if (!err) req.user = user;
            next();
        });
    } else {
        next();
    }
};

router.get('/mine', authMiddleware, orderController.listMyOrders);
router.get('/:id', authMiddleware, orderController.getOrderById);
router.post('/checkout', optionalAuth, orderController.checkout);
router.post('/pay', optionalAuth, orderController.confirmPayment);

module.exports = router;
