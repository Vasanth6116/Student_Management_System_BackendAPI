import Student from "../model/student-model.js";
import ApiError from "../utils/ApiError.js";
import { SendResponse } from "../utils/ApiResponse.js";
import asyncHandler from "../utils/AsyncHandler.js";
export const updateStudentProfile = asyncHandler(async (req, res) => {
   const userId = req.user.id; // from JWT
   console.log("JWT User ID:", userId);
    
   const student = await Student.findOne({ user: userId });
   
   if (!student) {
      throw new ApiError(404, "Student profile not found");
   }

   const allowedUpdates = [
      "Name",
      "bio",
      "gender",
      "dateOfBirth",
      "bloodGroup",
      "contact",
      "academic",
      "profile",
   ];

   for (let key of allowedUpdates) {
      if (req.body[key] !== undefined) {
         student[key] = req.body[key];
      }
   }

   await student.save();

   return SendResponse(res, 200, "Profile updated successfully", { student });
});
export const getStudentProfile = async (req, res) => {
   const userId = req.user.id; // from JWT

   const student = await Student.findOne({ user: userId }).populate(
      "user",
      "-password -__v",
   ); // exclude password

   if (!student) {
      throw new ApiError(404, "Student profile not found");
   }
   
   return SendResponse(res, 200, "Profile retrieved successfully", { student });
};
