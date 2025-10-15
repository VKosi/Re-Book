const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 3000;
const JWT_SECRET = '4f1a2e3b5d8c7e9a0f1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f';
let books = [];
let users = [];

const Author = {

    authorName: (pseudonym) => {
        return users.find(u => u.author === pseudonym);
    },


    create: async (pseudonym, password) => {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = {
            author: pseudonym,
            password: hashedPassword
        };
        users.push(newUser);
        return newUser;
    },

    comparePassword: async (candidatePassword, hash) => {
        return await bcrypt.compare(candidatePassword, hash);
    }
};


app.use(cors());

app.use(express.json());

app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

app.get('/api/books', (req, res) => {
    res.json(books);
});

const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (token == null) {
        return res.status(401).json({ message: "Access denied. Token missing." });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ message: "Forbidden. Invalid token." });
        }
        req.user = user;
        next();
    });
};

app.post('/auth/register', async (req, res) => {
    const { pseudonym, pass } = req.body;

    if (!pseudonym || !pass) {
        return res.status(400).json({ message: 'Name and password are required.' });
    }

    if (Author.authorName(pseudonym)) {
        return res.status(409).json({ message: 'User already exists.' });
    }

    try {
        await Author.create(pseudonym, pass);
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) {
        res.status(500).json({ message: 'Server error during registration.' });
    }
});

app.post('/auth/login', async (req, res) => {
    const { pseudonym, pass } = req.body;

    const user = Author.authorName(pseudonym);
    if (!user) {
        return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await Author.comparePassword(pass, user.password);
    if (!isMatch) {
        return res.status(400).json({ message: 'Invalid credentials.' });
    }

    const payload = { pseudonym: user.pseudonym };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });

    res.json({ token: token, message: 'Login successful' });
});

app.post('/api/books', (req, res) => {
    const { title } = req.body;
    const { description } = req.body;
    const { author } = req.body;
    const { price } = req.body;

    if (!author || !title || !description || !price) {
        return res.status(400).json({ error: 'Book details are required.' });
    }

    const newTask = {
        title: title,
        description: description,
        author: author,
        price: price,
        SKU: "SKU-" + Math.floor(10000 + Math.random() * 90000)
    };

    books.push(newTask);
    console.log('Books after addition:', books);

    res.status(201).json(newTask);
});

app.put('/api/books/:SKU', authenticateToken, (req, res) => {
    const id = parseInt(req.params.id);
    const index = books.findIndex(t => t.id === id);

    if (index !== -1) {
        tasks[index] = { ...books[index], ...req.body, id: id };
        res.json(books[index]);
    } else {
        res.status(404).json({ message: 'Task not found' });
    }
});

app.delete('/api/books/:SKU', (req, res) => {
    const SKU = req.params.SKU;
    const initialLength = books.length;
    books = books.filter(book => book.SKU !== SKU);
    console.log('Books after deletion:', books);

    if (books.length < initialLength) {
        res.status(200).json({ message: 'Book deleted successfully.' });
    } else {
        res.status(404).json({ message: 'Book not found' });
    }
});


app.listen(PORT, () => {
    console.log(`API Server running at http://localhost:${PORT}`);
});
