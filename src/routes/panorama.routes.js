const router = require("express").Router();
const controller = require("../controllers/panorama.controller");
const auth = require("../middlewares/auth.middleware");

router.post("/", auth, controller.createPanorama);
router.get("/:slug", auth, controller.getPanoramasBySlug);

module.exports = router;