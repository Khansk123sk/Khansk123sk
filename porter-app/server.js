const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

// This middleware serves the static files (HTML, CSS, JS) from the 'public' directory.
app.use(express.static(path.join(__dirname, 'public')));

// A simple catch-all route that sends the main HTML file.
// This is helpful for single-page applications where the routing is handled on the client-side.
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server and listen for incoming requests on the specified port.
app.listen(port, () => {
    console.log(`Server is running and ready at http://localhost:${port}`);
});
