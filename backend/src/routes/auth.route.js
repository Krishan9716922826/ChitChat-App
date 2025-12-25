const express = require("express");
const { signup, login, logout, updateProfile } = require("../controllers/auth.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/update-profile",authMiddleware, updateProfile);
router.post("/logout", logout);
// router.get("/check",authMiddleware, (req, res) => {
//   res.status(200).json({ message: "Token is valid", user: req.user });
// });

module.exports = router;
