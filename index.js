const express = require('express');
const passport = require('passport');
const moviesRoutes = require('./routes/movies');

const app = express();
app.use(express.json());
app.use(passport.initialize());

app.use('/movies', moviesRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`myFlix API listening on ${PORT}`));
