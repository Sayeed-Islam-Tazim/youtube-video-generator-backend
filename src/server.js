require("dotenv").config();

const express = require("express");
const cors = require("cors");

const videoRoutes = require("./routes/video.routes");

const app = express();

app.use(cors());
app.use(express.json({ limit: "50mb" }));

app.post("/generate-video", (req, res) => {
  const incomingData = req.body; 
  console.log("Received data:", incomingData);
  res.send("Hello World!");
});

app.use("/api/video", videoRoutes);

const PORT = 8000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
