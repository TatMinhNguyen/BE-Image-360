const Location = require("../models/location.model");
const slugify = require("slugify");

exports.createLocation = async (req, res) => {
  const { name, description, thumbnail } = req.body;

  const slug = slugify(name, { lower: true });

  const location = await Location.create({
    name,
    slug,
    description,
    thumbnail
  });

  res.json(location);
};

exports.getLocationBySlug = async (req, res) => {
  const location = await Location.findOne({
    slug: req.params.slug,
    isActive: true
  });

  if (!location) return res.status(404).json({ message: "Not found" });

  res.json(location);
};