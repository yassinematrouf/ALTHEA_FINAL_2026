// dotenv doit être chargé avant les autres imports
require('dotenv').config();
const userRoutes = require('./routes/userRoutes.js');

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { createCorsOptions } = require('./config/cors');
const authRoutes = require('./routes/authRoutes');
const cartRoutes = require('./routes/cartRoutes');

const app = express();
app.use(express.json());
app.use(helmet());
app.use(cors(createCorsOptions()));


app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/cart', cartRoutes);

app.use('/api/orders', require('./routes/orderRoutes'));

app.use('/api/addresses', require('./routes/addressRoutes'));

const PORT = Number(process.env.PORT) || 8080;
app.listen(PORT, () => {
    console.log(`Serveur auth-cart demarre sur le port ${PORT}`);
});
