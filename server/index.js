
const cors = require("cors");
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();


const issueRoutes = require("./routes/issueRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 5000;


// Middleware
app.use(express.json());

app.use("/api/issues", issueRoutes);
app.use("/api/auth", authRoutes);

// Test route
app.get("/", (req, res) => {
    res.send("Welcome to ResolveX Backend!");
});

// Connect to MongoDB and start server
async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
}

startServer();
