const imageService = require("../services/image.service");
const scriptService = require("../services/script.service");

exports.generateVideo = async (req, res) => {
  try {
    console.log("Received request body:", req.body);
    const { script, videoStyle, videoDuration } = req.body;
    const scenes = await scriptService.generateScenes(script, videoDuration);
    console.log("Generated scenes:", scenes);
    const images = await imageService.generateImages(scenes, videoStyle);
    return res.json({ success: true,  images });

  } catch (error) {
    console.error("Error generating video:", error);
    res.status(500).json({ error: "Failed to generate video" });
  }
}

// data: {
//   script: 'ss',
//   videoStyle: 'animated-cartoon',
//   narratorVoice: 'female-warm',
//   videoDuration: 'medium'
// }