import express from "express";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();
app.use(express.json());

// Root route (optional, for testing)
app.get("/", (req, res) => {
  res.send("Books API is running ");
});

app.use("/books", bookRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(` Server running at http://localhost:${PORT}`);
});
