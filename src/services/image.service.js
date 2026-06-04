// const axios = require("axios");
// const fs = require("fs");

// exports.generateImages = async (scenes, style) => {
//   const images = [];
//   const newScenes = scenes[0].scenes;
//     console.log("Generated scenes:", newScenes);

//   for (const scene of newScenes) {
//     const prompt = `
//     ${scene.imagePrompt},
//     style: ${style},
//     cinematic lighting,
//     ultra realistic
//     `;

//     const response = await axios.post(
//       "http://127.0.0.1:7860/sdapi/v1/txt2img",
//       {
//         prompt,
//         width: 1280,
//         height: 720,
//         steps: 30,
//       },
//     );

//     const image = response.data.images[0];

//     const path = `temp/${Date.now()}.png`;

//     fs.writeFileSync(path, image, "base64");

//     images.push(path);
//   }

//   return images;
// };

const axios = require("axios");
const fs = require("fs");
const path = require("path");

exports.generateImages = async (scenes, style) => {
  try {
    const images = [];

    // Handle both formats
    const sceneList = Array.isArray(scenes) ? scenes : scenes.scenes || [];

    // console.log("Generated scenes:", sceneList);

    // Create temp folder if not exists
    const tempDir = path.join(__dirname, "../../temp");

    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    for (let i = 0; i < sceneList.length; i++) {
      const scene = sceneList[i];

      console.log(`Generating image ${i + 1}/${sceneList.length}`);

      const prompt = `
          ${scene.imagePrompt},
          style: ${style},
          animated cartoon,
          cinematic lighting,
          high quality,
          detailed
          `;

      const response = await axios.post(
        "http://127.0.0.1:7860/sdapi/v1/txt2img",
        {
          prompt,
          width: 1280,
          height: 720,
          steps: 30,
        },
      );

      if (!response.data.images || !response.data.images.length) {
        throw new Error("No image returned from Stable Diffusion");
      }

      const imageBase64 = response.data.images[0];

      const filePath = path.join(tempDir, `scene_${Date.now()}_${i}.png`);

      fs.writeFileSync(filePath, imageBase64, "base64");

      images.push(filePath);

      console.log(`Saved: ${filePath}`);
    }

    return images;
  } catch (error) {
    console.error(
      "Image generation error:",
      error.response?.data || error.message,
    );

    throw new Error("Failed to generate images");
  }
};