require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/nexus-bank";
const JWT_SECRET = process.env.JWT_SECRET || "nexus_secret_key";

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Ticket schema and model
const ticketSchema = new mongoose.Schema({
  id: String,
  subject: String,
  category: String,
  priority: String,
  status: String,
  message: String,
  createdAt: Date,
  updatedAt: Date,
});

const Ticket = mongoose.model("Ticket", ticketSchema);

// User schema and model
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const User = mongoose.model("User", userSchema);

// Auth Routes

// POST signup
app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ error: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();
    
    res.status(201).json({ success: true, message: "User created" });
  } catch (err) {
    res.status(500).json({ error: "Failed to signup" });
  }
});

// POST signin
app.post("/api/auth/signin", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ error: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ error: "Invalid credentials" });

    const token = jwt.sign({ id: user._id, email: user.email }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ success: true, token, user: { id: user._id, name: user.name, email: user.email } });
  } catch (err) {
    res.status(500).json({ error: "Failed to signin" });
  }
});

// GET all tickets
app.get("/api/tickets", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    res.json({ data: tickets });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tickets" });
  }
});

// GET single ticket
app.get("/api/tickets/:id", async (req, res) => {
  try {
    const ticket = await Ticket.findOne({ id: req.params.id });
    if (!ticket) return res.status(404).json({ success: false, message: "Ticket not found" });
    res.json({ success: true, data: ticket });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch ticket" });
  }
});

// POST create ticket
app.post("/api/tickets", async (req, res) => {
  try {
    const newTicket = new Ticket({
      ...req.body,
      id: uuidv4(),
      status: "Open",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    });
    await newTicket.save();
    res.status(201).json({ data: newTicket });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create ticket" });
  }
});

// PATCH update ticket status
app.patch("/api/tickets/:id", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    const idx = tickets.findIndex((t) => t.id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: "Ticket not found" });
    tickets[idx] = { ...tickets[idx], ...req.body, updatedAt: new Date().toISOString() };
    await Ticket.updateOne({ id: req.params.id }, { ...req.body, updatedAt: new Date().toISOString() });
    res.json({ success: true, data: tickets[idx] });
  } catch (err) {
    res.status(500).json({ error: "Failed to update ticket" });
  }
});

// DELETE ticket
app.delete("/api/tickets/:id", async (req, res) => {
  try {
    const tickets = await Ticket.find();
    const idx = tickets.findIndex((t) => t.id === req.params.id);
    if (idx === -1) return res.status(404).json({ success: false, message: "Ticket not found" });
    tickets.splice(idx, 1);
    await Ticket.deleteOne({ id: req.params.id });
    res.json({ success: true, message: "Ticket deleted" });
  } catch (err) {
    res.status(500).json({ error: "Failed to delete ticket" });
  }
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Nexus Bank API is running", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🏦 Nexus Bank API running on port ${PORT}`);
});
