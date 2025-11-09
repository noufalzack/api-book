import express from "express";
import { getAllBooks, getBookById, addBook } from "../controllers/bookController.js";
import { validateBook } from "../middleware/validateBook.js";

const router = express.Router();

router.get("/", getAllBooks);
router.get("/:id", getBookById);
router.post("/", validateBook, addBook);

export default router;
