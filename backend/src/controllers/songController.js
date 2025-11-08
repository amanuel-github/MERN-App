const Song = require("../models/Song");

const getAllSongs = async (req, res) => {
  try {
    const { genre } = req.query;
    const filter = genre ? { genre } : {};
    const songs = await Song.find(filter);
    res.json(songs);
  } catch (error) {
    res.status(500).json({ message: "Error fetching songs", error });
  }
};

const createSong = async (req, res) => {
  try {
    const song = new Song(req.body);
    await song.save();
    res.status(201).json(song);
  } catch (error) {
    res.status(400).json({ message: "Error creating song", error });
  }
};

const updateSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!song) return res.status(404).json({ message: "Song not found" });
    res.json(song);
  } catch (error) {
    res.status(400).json({ message: "Error updating song", error });
  }
};

const deleteSong = async (req, res) => {
  try {
    const song = await Song.findByIdAndDelete(req.params.id);
    if (!song) return res.status(404).json({ message: "Song not found" });
    res.json({ message: "Song deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Error deleting song", error });
  }
};

const getStatistics = async (req, res) => {
  try {
    const totalSongs = await Song.countDocuments();
    const artists = await Song.distinct("artist");
    const albums = await Song.distinct("album");
    const genres = await Song.distinct("genre");

    const genreStats = await Song.aggregate([
      { $group: { _id: "$genre", count: { $sum: 1 } } }
    ]);

    const artistStats = await Song.aggregate([
      {
        $group: {
          _id: "$artist",
          songs: { $sum: 1 },
          albums: { $addToSet: "$album" }
        }
      },
      { $project: { _id: 1, songs: 1, albumCount: { $size: "$albums" } } }
    ]);

    res.json({
      totalSongs,
      totalArtists: artists.length,
      totalAlbums: albums.length,
      totalGenres: genres.length,
      genreStats,
      artistStats
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching statistics", error });
  }
};

module.exports = {
  getAllSongs,
  createSong,
  updateSong,
  deleteSong,
  getStatistics
};
