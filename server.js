const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Helper function to parse numbers
const parseArgs = (req) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);
    return { a, b };
};

app.get('/api/add', (req, res) => {
    const { a, b } = parseArgs(req);
    if (isNaN(a) || isNaN(b)) {
        return res.status(400).json({ error: 'Invalid numbers provided' });
    }
    res.json({ result: a + b });
});

app.get('/api/subtract', (req, res) => {
    const { a, b } = parseArgs(req);
    if (isNaN(a) || isNaN(b)) {
        return res.status(400).json({ error: 'Invalid numbers provided' });
    }
    res.json({ result: a - b });
});

app.get('/api/multiply', (req, res) => {
    const { a, b } = parseArgs(req);
    if (isNaN(a) || isNaN(b)) {
        return res.status(400).json({ error: 'Invalid numbers provided' });
    }
    res.json({ result: a * b });
});

app.get('/api/divide', (req, res) => {
    const { a, b } = parseArgs(req);
    if (isNaN(a) || isNaN(b)) {
        return res.status(400).json({ error: 'Invalid numbers provided' });
    }
    if (b === 0) {
        return res.status(400).json({ error: 'Division by zero is not allowed' });
    }
    res.json({ result: a / b });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
