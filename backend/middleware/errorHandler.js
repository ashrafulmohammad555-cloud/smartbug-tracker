export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  if (error.name === "CastError") return res.status(400).json({ message: "Invalid ID" });
  if (error.name === "ValidationError") {
    const errors = Object.values(error.errors).reduce((messages, item) => {
      messages[item.path] = item.message;
      return messages;
    }, {});
    return res.status(400).json({ message: "Validation failed", errors });
  }
  console.error(error);
  res.status(error.statusCode || 500).json({ message: error.message || "Internal Server Error" });
}
