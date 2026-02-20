import asyncHandler from "../utils/AsyncHandler.js";
import jwt from "jsonwebtoken";
import ApiError from "../utils/ApiError.js";
import { generateRefreshToken } from "../utils/tokenGenerator.js";
import { SendResponse } from "../utils/ApiResponse.js";
import User from "../model/user-model.js";
export const refreshAccessToken = asyncHandler(async (req, res) => {
   const { refreshToken } = req.body;

   if (!refreshToken) {
      throw new ApiError(401, "Refresh token required");
   }

   const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

   const user = await User.findById(decoded.id);

   if (!user || user.refreshToken !== refreshToken) {
      throw new ApiError(403, "Invalid refresh token");
   }

   const newAccessToken = generateRefreshToken(user);

   return SendResponse(res, 200, "Access token refreshed", {
      accessToken: newAccessToken,
   });
});
