const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth");

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get('/login', (req, res) => {
  res.send('Login page');
});

app.use("/auth", authRoutes);

app.listen(3001, () => {
  console.log("Server running on port 3001");
});
