const express = require('express');
const aiRoutes = require('./routes/ai.routes')
const app = express(); //it creates a server
app.use(express.json()); // Middleware to parse JSON request bodies
const cors = require('cors');
app.use(cors()); // Enable CORS for all routes


app.get('/', (req, res) => {  //this is a route handler for the root URL ('/'). It listens for GET requests and sends a response with the text 'Hello, World!'.
  res.send('Hello, World!');
});

app.use('/ai', aiRoutes)

module.exports = app;