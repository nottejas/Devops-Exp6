const express = require("express");
const app = express();
const PORT = process.env.PORT || 3001;

app.get("/users", (req, res) => {
  res.json([
    { id: 1, name: "tejas" },
    { id: 2, name: "ronaldo" }
  ]);
});

app.listen(PORT, () => {
  console.log(`User Service running on port ${PORT}`);
});
