const express = require("express");
const { createUser, loginUser } = require("../controllers/userController");

const router = express.Router();

router.post("/create", createUser); // User Registration
router.post("/login", loginUser); // User Login

module.exports = router;