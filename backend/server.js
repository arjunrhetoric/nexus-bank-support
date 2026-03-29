const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();
const PORT = process.env.PORT || 5000;
const DATA_FILE = path.join(__dirname, "data", "tickets.json");

app.use(cors());
app.use(express.json());

// Ensure data directory and file exist
if (!fs.existsSync(path.join(__dirname, "data"))) {
  fs.mkdirSync(path.join(__dirname, "data"));
}
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(
    DATA_FILE,
    JSON.stringify([
      {
        id: "TKT-001",
        subject: "Unable to access online banking portal",
        category: "Technical",
        priority: "High",
        status: "In Progress",
        message:
          "I have been unable to log into my online banking account for the past 2 days. The page keeps showing an error.",
        createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "TKT-002",
        subject: "Dispute on transaction dated Dec 15",
        category: "Transaction",
        priority: "Medium",
        status: "Open",
        message:
          "There is an unauthorized charge of $245.00 on my account from Dec 15. I did not make this purchase.",
        createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
      },
      {
        id: "TKT-003",
        subject: "Request for account statement",
        category: "Account",
        priority: "Low",
        status: "Resolved",
        message: "I need a detailed account statement for the last 6 months for visa application purposes.",
        createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        updatedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
      },
    ])
  );
}

const readTickets = () => {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf-8"));
  } catch {
    return [];
  }
};

const writeTickets = (tickets) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tickets, null, 2));
};

// GET all tickets
app.get("/api/tickets", (req, res) => {
  const tickets = readTickets();
  res.json({ success: true, data: tickets });
});

// GET single ticket
app.get("/api/tickets/:id", (req, res) => {
  const tickets = readTickets();
  const ticket = tickets.find((t) => t.id === req.params.id);
  if (!ticket) return res.status(404).json({ success: false, message: "Ticket not found" });
  res.json({ success: true, data: ticket });
});

// POST create ticket
app.post("/api/tickets", (req, res) => {
  const { subject, category, priority, message } = req.body;
  if (!subject || !message) {
    return res.status(400).json({ success: false, message: "Subject and message are required" });
  }
  const tickets = readTickets();
  const newTicket = {
    id: `TKT-${String(tickets.length + 1).padStart(3, "0")}`,
    subject,
    category: category || "General",
    priority: priority || "Medium",
    status: "Open",
    message,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  tickets.unshift(newTicket);
  writeTickets(tickets);
  res.status(201).json({ success: true, data: newTicket });
});

// PATCH update ticket status
app.patch("/api/tickets/:id", (req, res) => {
  const tickets = readTickets();
  const idx = tickets.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Ticket not found" });
  tickets[idx] = { ...tickets[idx], ...req.body, updatedAt: new Date().toISOString() };
  writeTickets(tickets);
  res.json({ success: true, data: tickets[idx] });
});

// DELETE ticket
app.delete("/api/tickets/:id", (req, res) => {
  let tickets = readTickets();
  const idx = tickets.findIndex((t) => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ success: false, message: "Ticket not found" });
  tickets.splice(idx, 1);
  writeTickets(tickets);
  res.json({ success: true, message: "Ticket deleted" });
});

// Health check
app.get("/api/health", (req, res) => {
  res.json({ success: true, message: "Nexus Bank API is running", timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🏦 Nexus Bank API running on port ${PORT}`);
});
