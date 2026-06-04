const router = require("express").Router();
const videoController = require("../controllers/video.controller");

router.post("/generate", videoController.generateVideo);

module.exports = router;