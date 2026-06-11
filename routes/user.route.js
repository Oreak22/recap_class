const express = require("express");
const { gethello } = require("../controllers/user.controller");


const router = express.Router();

router.get("/gethello", gethello);

module.exports = router;
