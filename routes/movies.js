const express = require('express');
const router = express.Router();
const passport = require('passport');

// Initially protected with JWT; we'll remove this in the feature branch.
router.get('/', passport.authenticate('jwt', { session: false }), (req, res) => {
    const movies = [
        { id: 1, title: 'The Shawshank Redemption' },
        { id: 2, title: 'The Godfather' }
    ];
    res.json(movies);
});

module.exports = router;
