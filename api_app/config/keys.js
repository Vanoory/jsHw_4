module.exports = {
    mongoUrl: process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/js_hw_4',
    jwt: process.env.JWT_SECRET || 'js_hw_4_vagin_vova',
    port: Number(process.env.PORT) || 5001
};
