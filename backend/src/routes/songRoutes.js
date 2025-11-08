const express = require("express");
const router = express.Router();
const {
  getAllSongs,
  createSong,
  updateSong,
  deleteSong,
  getStatistics
} = require("../controllers/songController");

router.get("/", getAllSongs);
router.post("/", createSong);
router.put("/:id", updateSong);
router.delete("/:id", deleteSong);
router.get("/stats", getStatistics);

module.exports = router;
