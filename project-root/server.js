const express = require('express');
const app = express();

// Serve static files (HTML, CSS, images)
app.use(express.static(__dirname + '/static'));

// Set EJS as the templating engine
app.set('views', __dirname + '/views');
app.set('view engine', 'ejs');

// ----- ROUTES -----

// Movies route
app.get('/movies', (req, res) => {
    const movies_array = [
        { title: 'Wednesday', image: '/images/movie1.jpg' },
        { title: 'Mallari', image: '/images/movie2.jpg' },
        { title: 'Mean Girls', image: '/images/movie3.jpg' }
    ];
    res.render('movies', { movies: movies_array });
});

// Theaters route
app.get('/theaters', (req, res) => {
    const theaters_array = [
        { image: '/images/theater1.jpg' },
        { image: '/images/theater2.jpg' }
    ];
    res.render('theaters', { theaters: theaters_array });
});

// Form route
app.get('/movies/new', (req, res) => {
    res.render('movies_new');
});

// Start server
app.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});
