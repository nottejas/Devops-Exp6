const express = require("express");
const app = express();
const PORT = process.env.PORT || 3002;

app.get("/orders", (req, res) => {
  res.json([
    { id: 101, product: "Mac", qty: 1 },
    { id: 102, product: "", qty: 2 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Order Service running on port ${PORT}`);
});
