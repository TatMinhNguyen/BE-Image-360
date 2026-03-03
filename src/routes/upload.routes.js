const router = require("express").Router();
const controller = require("../controllers/upload.controller");
const auth = require("../middlewares/auth.middleware");

router.get("/auth", auth, controller.getUploadAuth);

module.exports = router;