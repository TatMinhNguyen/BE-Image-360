const Location = require("../models/location.model");
const slugify = require("slugify");

exports.createLocation = async (req, res) => {
  try {
    const { name, description, thumbnail } = req.body;

    const slug = slugify(name, { lower: true });

    const location = await Location.create({
      name,
      slug,
      description,
      thumbnail
    });

    res.json(location);    
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

};

exports.getLocationBySlug = async (req, res) => {
  try {
    const location = await Location.findOne({
      slug: req.params.slug,
      isActive: true
    });

    if (!location) return res.status(404).json({ message: "Not found" });

    res.json(location);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllLocations = async (req, res) => {
  try {
    const locations = await Location.find();
    if (!locations) return res.status(404).json({ message: "Not found" });
    res.json(locations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}