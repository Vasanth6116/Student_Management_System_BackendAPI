import rateLimit from "express-rate-limit";

export const authLimiter = rateLimit({
   windowMs: 15 * 60 * 1000, // 15 minutes
   max: 5, // limit each IP to 5 requests per window
   message: "Too many login attempts. Please try again later.",
   standardHeaders: true,
   legacyHeaders: false,
});