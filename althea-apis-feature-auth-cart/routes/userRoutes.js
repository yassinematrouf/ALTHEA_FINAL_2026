const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');
const paymentController = require('../controllers/paymentController');

router.put('/profile', authMiddleware, userController.updateProfile);
router.post('/addresses', authMiddleware, userController.addAddress);

router.get('/payments', authMiddleware, paymentController.listPaymentMethods);
router.post('/payments', authMiddleware, paymentController.addPaymentMethod);
router.delete('/payments/:id', authMiddleware, paymentController.deletePaymentMethod);

module.exports = router;
