const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/music", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const songSchema = new mongoose.Schema({
  title: String,
  artist: String,
  genre: String,
  username: String,
  comment: String,
}, { timestamps: true });

const Song = mongoose.model("Song", songSchema);

app.post("/songs", async (req, res) => {
  try {
    const song = new Song(req.body);
    await song.save();
    res.json(song);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/songs", async (req, res) => {
  const { sort } = req.query;
  let sortOption = { createdAt: -1 };

  if (sort === "genre") sortOption = { genre: 1 };

  try {
    const songs = await Song.find().sort(sortOption);
    res.json(songs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(5000, () => {
  console.log("Server je pokrenut na portu 5000");
});
