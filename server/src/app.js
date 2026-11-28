const express = require('express');
const app = express();
const PORT = 5000;

//Middleware: lets the server read json data from the request body
app.use(express.json());

//A route to check if the server is running (when someone sends GET request to /api/health)
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', app: 'CampusConnect API' });
});

    //start the server and listen on the specified port
    app.listen(PORT, () => {
        console.log('Server running on http://localhost:${PORT}');
    });