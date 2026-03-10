const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let users = [];

app.get("/", (req, res) => {
  res.send("Backend working");
});

app.post("/save", (req, res) => {
  const { name, email } = req.body;
  users.push({ name, email });

  console.log("Saved:", name, email);

  res.json({
    message: "Data saved successfully",
    data: { name, email }
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});