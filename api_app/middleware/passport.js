const { Strategy: JwtStrategy, ExtractJwt } = require('passport-jwt');
const User = require('../models/User');
const keys = require('../config/keys');

module.exports = passport => {
    passport.use(new JwtStrategy(
        {
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            secretOrKey: keys.jwt
        },
        async (payload, done) => {
            try {
                const user = await User.findById(payload.userId).select('email');
                done(null, user || false);
            } catch (error) {
                done(error, false);
            }
        }
    ));
};
