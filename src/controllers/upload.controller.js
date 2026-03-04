const imagekit = require("../config/imagekit");

exports.getUploadAuth = (req, res) => {
  try {
    const result = imagekit.getAuthenticationParameters();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
