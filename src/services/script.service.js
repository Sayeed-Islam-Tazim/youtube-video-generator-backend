// const axios = require("axios");
// // const ollama = require("ollama");
// exports.generateScenes = async (script, duration) => {
//     const prompt = `Split the following script into scenes for a video of approximately ${duration} duration. Script: ${script}`;
//     try {
//         const response = await axios.post("http://localhost:11434/api/generate", {
//             model: "llama3",
//             prompt,
//             stream: false
//         });
//         console.log("Scene generation response:", JSON.parse(response.data.response));
//         // return JSON.parse(response.data.response);
//     } catch (error) {
//         console.error("Error generating scenes:", error);
//         throw new Error("Failed to generate scenes");
//     }
// }

const axios = require("axios");

exports.generateScenes = async (script, duration) => {
  const prompt = `
You are a JSON generator.

Split the following story into cinematic video scenes.

Return ONLY valid JSON array.

Format:
[
  {
    "scene": "Narration text",
    "imagePrompt": "Detailed animated cartoon image prompt"
  }
]

Story:
${script}
`;

  try {
    const response = await axios.post("http://localhost:11434/api/generate", {
      model: "llama3",
      prompt,
      stream: false,
      format: "json",
    });

    // console.log("FULL RESPONSE:");
    // console.log(response.data);

    const raw = response.data.response;

    // console.log("RAW:");
    // console.log(raw);

    let scenes = JSON.parse(raw);

    // if (!Array.isArray(scenes)) {
    // scenes = [scenes];
    // }

    return scenes;
  } catch (error) {
    console.log("========== ERROR ==========");

    if (error.response) {
      console.log(error.response.data);
    } else {
      console.log(error.message);
    }

    console.log("===========================");

    throw error;
  }
};