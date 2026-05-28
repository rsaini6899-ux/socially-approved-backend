const express = require("express");
const {
  getVideos,
  likeVideo,
  shareVideo,
  addComment,
  getComments,
} = require("../controllers/videoController");

const router = express.Router();

router.get("/", getVideos);

module.exports = router;