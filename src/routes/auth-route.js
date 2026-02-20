import { register, login } from "../controllers/auth-controller.js";
import { Router } from "express";
import {
   RegisterValidator,
   LoginValidator,
} from "../validators/auth-validator.js";
import { validate } from "../middlewares/validation-middleware.js";
import { authLimiter } from "../utils/rateLimitor.js";
const registerRouter = Router();
registerRouter.post(
   "/register",
   authLimiter,
   RegisterValidator,
   validate,
   register,
);
registerRouter.post("/login", authLimiter, LoginValidator, validate, login);
export default registerRouter;
