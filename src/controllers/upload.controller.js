const imagekit = require("../config/imagekit");

exports.getUploadAuth = (req, res) => {
  const result = imagekit.getAuthenticationParameters();
  res.json(result);
};