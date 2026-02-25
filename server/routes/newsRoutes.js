const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const {
  createNews,
  getAllNews,
  getSingleNews,
  deleteNews
} = require("../controllers/newsController");

router.get("/", getAllNews);
router.get("/:id", getSingleNews);
router.post("/", auth, createNews);
router.delete("/:id", auth, deleteNews);

module.exports = router;