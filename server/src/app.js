const express = require('express');
const { port } = require('./config/env');
const healthRoutes = require('./routes/health.routes');
const universitiesRoutes = require('./routes/universities.routes');

const app = express();

// Middleware to parse JSON requests
app.use(express.json());

// Define a simple route to check if the server is running
app.get('/',(req, res) =>{
    res.send('CampusConnect API is running');
});

// Use the health routes
app.use('/api', healthRoutes);
app.use('/api/universities', universitiesRoutes);

// Start the server
app.listen(port, ()=> {
    console.log('Server running on hettp://localhost:5000');
});



