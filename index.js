const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const axios = require("axios");
const { Parser } = require("json2csv");
require("dotenv").config();

const Prediction = require("./models/Prediction");
const Chat = require("./models/Chat");
const { authMiddleware, generateToken } = require("./middleware/auth");



const app = express();

app.use(cors());
app.use(express.json());

// ================= MongoDB =================

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log(err));

// ================= login and register=================

const User = require("./models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashed
  });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

  res.json({
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email
    }
  });
});

app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });

  if (!user) return res.status(400).json("User not found");

  const ok = await bcrypt.compare(password, user.password);

  if (!ok) return res.status(400).json("Wrong password");

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

  res.json({
    token,
    user: {
      _id: user._id,
      name: user.name,
      email: user.email
    }
  });
});


// ================= PREDICT =================



app.post("/api/predict", authMiddleware, async (req, res) => {

  try {
    const { symbol } = req.body;

    if (!symbol) {
      return res.status(400).json({ error: "Symbol missing" });
    }

    const response = await axios.post("http://localhost:8001/predict", {
      symbol
    });

    const data = response.data;

    console.log("ML RESPONSE:", data);

    const saved = await Prediction.create({
      userId: req.userId,
      symbol: symbol, // ✅ FROM FRONTEND
      trend: data.trend,
      signal: data.signal,
      confidence: data.confidence,
      atr: data.atr,
      priceLow: data.priceRange.low,
      priceHigh: data.priceRange.high,
      date: new Date()
    });

    res.json(saved);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Prediction failed" });
  }
});


// ================= PREDICTION HISTORY =================

app.get("/api/predict/history", authMiddleware, async (req,res)=>{
   const data = await Prediction.find({ userId: req.userId }).sort({date:-1});
   res.json(data);
});


// ================= CHAT =================

app.post("/api/chat", authMiddleware, async (req, res) => {
  try {
    const response = await axios.post(
      "http://localhost:8001/chat",
      req.body
    );

    const answer = response.data.answer;

    await Chat.create({
      userId: req.userId,
      question: req.body.message,
      answer
    });

    res.json({ answer });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Chat failed" });
  }
});


// ================= CHAT HISTORY =================

app.get("/api/chat/history", authMiddleware, async (req, res) => {
  const chats = await Chat.find({ userId: req.userId }).sort({ timestamp: -1 });
  res.json(chats);
});


// ================= DASHBOARD =================

app.get("/api/dashboard/stats", authMiddleware, async (req, res) => {
  try {
    const predictions = await Prediction.find({ userId: req.userId });

    res.json({
      totalPredictions: predictions.length,
      buySignals: predictions.filter(p => p.signal === "BUY").length,
      sellSignals: predictions.filter(p => p.signal === "SELL").length,
      holdSignals: predictions.filter(p => p.signal === "HOLD").length,
    });
  } catch (e) {
    res.status(500).json({ error: "Dashboard failed" });
  }
});


// ================= CSV EXPORT =================

app.get("/api/dashboard/export", authMiddleware, async (req, res) => {
  const data = await Prediction.find({ userId: req.userId });
  const parser = new Parser();
  const csv = parser.parse(data);

  res.header("Content-Type", "text/csv");
  res.attachment("predictions.csv");
  res.send(csv);
});

// ================= START SERVER =================

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
