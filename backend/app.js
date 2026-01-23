const express = require("express");
const cors = require("cors");

const userRoutes = require("./router/user.router");
const quoteRoutes = require("./router/quote.router");
const inquiryRoutes = require("./router/inquiry.router");
const orderRoutes = require("./router/order.router");

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Routes
app.use("/api/login", userRoutes);
app.use("/api/quotes", quoteRoutes);
app.use("/api/inquiries", inquiryRoutes);
app.use("/api/orders", orderRoutes);

module.exports = app;
