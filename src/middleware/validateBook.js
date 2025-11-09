export function validateBook(req, res, next) {
  const { title, author, year } = req.body;

  if (!title || !author || !year) {
    return res.status(400).json({ message: "Please provide title, author, and year" });
  }

  next();
}
