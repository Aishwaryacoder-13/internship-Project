const express = require('express');
const app = express();
const port = 3000;

// Serve static files
app.use(express.static('public'));

// API route
app.get('/api/message', (req, res) => {
    res.json({ message: "Hello from the server!" });
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});