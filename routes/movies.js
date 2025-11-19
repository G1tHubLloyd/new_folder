const express = require('express');
const router = express.Router();
// JWT auth removed from this endpoint per request (public movies list)
router.get('/', (req, res) => {
    const movies = [
        { id: 1, title: 'The Shawshank Redemption' },
        { id: 2, title: 'The Godfather' }
    ];
    res.json(movies);
});

module.exports = router;
