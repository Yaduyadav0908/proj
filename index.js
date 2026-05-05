const express = require("express");
const app = express();

const PORT = 3000;

// Middleware to parse JSON
app.use(express.json());

// Custom Middleware (runs on every request)
app.use((req, res, next) => {
    const currentTime = new Date().toLocaleString();
    console.log(`Request received at: ${currentTime}`);
    console.log(`${req.method} ${req.url}`);
    next();
});

// Dummy database
let users = [];

// Helper function for response
const responseFormat = (message, data = null) => {
    return {
        message,
        data,
        time: new Date().toLocaleString()
    };
};


// ==========================
// 1. SERVER ROUTE
// ==========================
app.get("/", (req, res) => {
    res.json(responseFormat("Server Running"));
});


// ==========================
// 2. USER ROUTES
// ==========================

// GET all users
app.get("/users", (req, res) => {
    res.json(responseFormat("Users fetched", users));
});


// POST add user
app.post("/users", (req, res) => {
    const { name, email } = req.body;

    // Validation
    if (!name || !email) {
        return res.json(responseFormat("Name and email are required"));
    }

    // Check duplicate email
    const exists = users.find(user => user.email === email);
    if (exists) {
        return res.json(responseFormat("Email already exists"));
    }

    // Add user
    const newUser = {
        id: users.length + 1,
        name,
        email
    };

    users.push(newUser);

    res.json(responseFormat("User added successfully", newUser));
});


// DELETE user
app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.json(responseFormat("User not found"));
    }

    users.splice(index, 1);

    res.json(responseFormat("User deleted successfully"));
});


// ==========================
// BONUS: GET user by ID
// ==========================
app.get("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.json(responseFormat("User not found"));
    }

    res.json(responseFormat("User fetched", user));
});


// ==========================
// 4. LOGIN ROUTE
// ==========================
app.post("/login", (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.json(responseFormat("All fields required"));
    }

    if (email === "admin@gmail.com" && password === "1234") {
        return res.json(responseFormat("Login Success"));
    }

    res.json(responseFormat("Invalid Credentials"));
});


// ==========================
// START SERVER
// ==========================
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});