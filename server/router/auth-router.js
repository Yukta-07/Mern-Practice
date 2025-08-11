const express = require("express");
const router = express.Router();
const authcontrollers = require("../controller/auth-controller")
const validate = require("../middlewares/validate-middlewares")
const authMiddleware = require("../middlewares/auth-middleware");
const {signupSchema,loginSchema} = require("../validators/auth-validator");

router.route("/register").post(validate(signupSchema),authcontrollers.register);
router.route("/login").post(validate(loginSchema),authcontrollers.login);
router.route("/").get(authcontrollers.home);
router.route("/user").get(authMiddleware, authcontrollers.user);

module.exports = router;