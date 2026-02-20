import { SendResponse } from "../utils/ApiResponse.js";
import ApiError from "../utils/ApiError.js";
import User from "../model/user-model.js";
import asyncHandler from "../utils/AsyncHandler.js";
import {
   generateToken,
   generateRefreshToken,
} from "../utils/tokenGenerator.js";

import Student from "../model/student-model.js";
export const register = asyncHandler(async (req, res) => {
   const { name, email, password, studentId } = req.body;
   if (!name || !email || !password) {
      throw new ApiError(400, "All fields are required");
   }
   const existingUser = await User.findOne({ email });
   if (existingUser) {
      throw new ApiError(400, "Email already exists");
   }
   const user = await User.create({ name, email, password });
   await Student.create({
      user: user._id,
      studentId,
      Name: name,
   });

   return SendResponse(res, 201, "User registered successfully", { user });
});
export const login = asyncHandler(async (req, res) => {
   const { email, password } = req.body;
   if (!email || !password) {
      throw new ApiError("All fields are required", 400);
   }
   const user = await User.findOne({ email }).select("+password");
   if (!user) {
      throw new ApiError("Invalid email or password", 401);
   }
   const isMatch = await user.comparePassword(password);
   if (!isMatch) {
      throw new ApiError("Invalid email or password", 401);
   }
   const token = generateToken({
      id: user._id,
      email: user.email,
      expiresIn: process.env.JWT_EXPIRY || "1h",
   });
   const refreshToken = generateRefreshToken({
      id: user._id,
      email: user.email,
      expiresIn: process.env.JWT_REFRESH_EXPIRY || "7d",
   });
   user.refreshToken = refreshToken;
   await user.save();
   return SendResponse(res, 200, "Login successful", { token, refreshToken });
});
