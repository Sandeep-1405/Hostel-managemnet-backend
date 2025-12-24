import express from "express";
const router = express.Router();

import { signup } from "./auth.controller.js";
import { signupSchema } from "./auth.validation.js";
import { validate } from "../../middlewares/validate.middleware.js";

router.post("/signup", validate(signupSchema), signup);

export default router;
