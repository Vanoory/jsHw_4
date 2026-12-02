const express = require('express');
const passport = require('passport');
const controllers = require('../controllers/category');

const router = express.Router();
const secured = passport.authenticate('jwt', { session: false });

router.get('/', controllers.getAll);
router.get('/:id', controllers.getById);
router.post('/', secured, controllers.create);
router.patch('/:id', secured, controllers.update);
router.delete('/:id', secured, controllers.remove);

module.exports = router;
