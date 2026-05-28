let videos = require("../data/videos");

exports.getVideos = (req, res) => {
  res.json(videos);
};