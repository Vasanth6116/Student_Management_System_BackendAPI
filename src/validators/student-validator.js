import { body } from "express-validator";

export const StudentUpdateValidator = [
   body("dateOfBirth").notEmpty().withMessage("Date of birth is required"),

   body("bloodGroup")
      .notEmpty()
      .withMessage("Blood group is required")
      .isIn(["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"])
      .withMessage("Invalid blood group"),

   body("academic.cgpa")
      .notEmpty()
      .withMessage("CGPA is required")
      .isFloat({ min: 0, max: 10 })
      .withMessage("CGPA must be between 0 and 10"),
   body("gender")
      .notEmpty()
      .isIn(["Male", "Female", "Other"])
      .withMessage("Invalid gender value"),
   body("contact.collegeEmail")
      .notEmpty()
      .withMessage("College email is required")
      .isEmail()
      .withMessage("Invalid college email"),

   body("Name")
      .optional()
      .trim()
      .isString()
      .withMessage("Name must be a string"),
    
   body("bio")
      .optional()
      .isLength({ max: 500 })
      .withMessage("Bio cannot exceed 500 characters"),

   body("contact.personalEmail")
      .optional()
      .isEmail()
      .withMessage("Invalid personal email"),

   body("contact.phone")
      .optional()
      .isMobilePhone("any")
      .withMessage("Invalid phone number"),

   body("academic.attendancePercentage")
      .optional()
      .isFloat({ min: 0, max: 100 })
      .withMessage("Attendance must be between 0 and 100"),
];
