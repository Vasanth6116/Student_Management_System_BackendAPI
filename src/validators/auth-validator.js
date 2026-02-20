import { body } from "express-validator";

export const RegisterValidator = [
   body("name").trim().notEmpty().withMessage("name cannot be empty"),
   body("email")
      .trim()
      .notEmpty()
      .withMessage("email cannot be empty")
      .isEmail()
      .withMessage("enter a valid email"),
   body("password").trim().notEmpty().withMessage("password cannot be empty"),
];
export const LoginValidator = [
   body("email")
      .trim()
      .notEmpty()
      .withMessage("email cannot be empty")
      .isEmail()
      .withMessage("enter a valid email"),

   body("password").trim().notEmpty().withMessage("password cannot be empty"),
];
