import {
   updateStudentProfile,
   getStudentProfile,
} from "../controllers/student-controller.js";
import { Router } from "express";
import { validate } from "../middlewares/validation-middleware.js";
import { verifyJWT } from "../middlewares/auth-middleware.js";
import { StudentUpdateValidator } from "../validators/student-validator.js";

const studentRouter = Router();
studentRouter.use(verifyJWT);
studentRouter.put(
   "/CreateProfile",
   validate,
   StudentUpdateValidator,
   updateStudentProfile,
);
studentRouter.get("/ViewProfile", getStudentProfile);
export default studentRouter;
