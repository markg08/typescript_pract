import express from "express";

const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Root route
app.get("/", (req, res) => {
  const name = req.query.name;

  res.json({
    message: "Hello " + name,
  });
});

app.listen(port, () => {
  console.log("Server is running on port " + port);
});
