const router = require("express").Router();
const controller = require("../controllers/location.controller");
const auth = require("../middlewares/auth.middleware");

router.post("/", auth, controller.createLocation);
router.get('/', auth, controller.getAllLocations)
router.get("/:slug", auth, controller.getLocationBySlug);

module.exports = router;