const mongoose = require("mongoose");

const panoramaSchema = new mongoose.Schema({
  locationId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Location",
    required: true
  },
  imageUrl: { type: String, required: true },
  order: { type: Number, default: 0 },
  hotspots: [
    {
      pitch: Number,
      yaw: Number,
      targetPanoramaId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Panorama"
      },
      label: String
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model("Panorama", panoramaSchema);