const Panorama = require("../models/panorama.model");
const Location = require("../models/location.model");

exports.createPanorama = async (req, res) => {
  const { locationId, imageUrl, order } = req.body;

  const location = await Location.findById(locationId);
  if (!location) return res.status(404).json({ message: "Location not found" });

  const panorama = await Panorama.create({
    locationId,
    imageUrl,
    order
  });

  res.json(panorama);
};

exports.getPanoramasBySlug = async (req, res) => {
  const location = await Location.findOne({ slug: req.params.slug });

  if (!location) return res.status(404).json({ message: "Not found" });

  const panoramas = await Panorama.find({ locationId: location._id })
    .sort({ order: 1 });

  res.json(panoramas);
};