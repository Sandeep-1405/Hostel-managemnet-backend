import express from "express";
const router = express.Router();

import { signup, login } from "./auth.controller.js";
import { signupSchema, loginSchema } from "./auth.validation.js";
import { validate } from "../../middlewares/validate.middleware.js";

router.post("/signup", validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);

export default router;
