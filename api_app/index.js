const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const morgan = require('morgan');
const passport = require('passport');

const keys = require('./config/keys');
const authRouter = require('./routes/auth');
const categoryRouter = require('./routes/category');
const productRouter = require('./routes/product');

const app = express();

app.use(passport.initialize());
require('./middleware/passport')(passport);
app.use(morgan('dev'));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/auth', authRouter);
app.use('/categories', categoryRouter);
app.use('/products', productRouter);

const startServer = async () => {
    try {
        await mongoose.connect(keys.mongoUrl, { serverSelectionTimeoutMS: 5000 });
        console.log('MongoDB connected');
        app.listen(keys.port, () => console.log(`Port ${keys.port}`));
    } catch (error) {
        console.error(`MongoDB connection error: ${error.message}`);
        process.exit(1);
    }
};

startServer();
