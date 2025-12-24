import { signupService } from "./auth.service.js";

export const signup = async (req, res) => {
  try {
    const result = await signupService(req.body);
    res.status(201).json({
      message: "Signup successful",
      data: result,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};
