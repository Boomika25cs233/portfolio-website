const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(cors());

app.get('/projects', (req, res) => {
    const data = fs.readFileSync('projects.json');
    res.json(JSON.parse(data));
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});