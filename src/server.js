import express from "express";
import bookRoutes from "./routes/bookRoutes.js";

const app = express();
app.use(express.json()); // Enables JSON parsing

app.use("/books", bookRoutes); // Mount books route

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
