const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const jwt = require('jsonwebtoken');

// pas de token = invité (x-session-id), sinon on remplit req.user
const optionalAuth = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token) {
        jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
            if (!err) {
                req.user = user;
            }
            next();
        });
    } else {
        next();
    }
};

router.get('/', optionalAuth, cartController.getCart);
router.post('/add', optionalAuth, cartController.addItem);
router.put('/update/:productId', optionalAuth, cartController.updateQuantity);
router.delete('/remove/:productId', optionalAuth, cartController.removeItem);

module.exports = router;
