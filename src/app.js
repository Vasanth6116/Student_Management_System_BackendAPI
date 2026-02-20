import express from "express";
import cors from "cors";
import registerRouter from "./routes/auth-route.js";
import studentRouter from "./routes/student-route.js";
import { refreshAccessToken } from "./controllers/refreshToken-controller.js";
const app = express();
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(
   cors({
      origin: process.env.CORS_ORIGIN
         ? process.env.CORS_ORIGIN.split(",")
         : "*",
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
      allowedHeaders: ["Content-Type", "Authorization"],
   }),
);
//test
app.get("/route", (req, res) => {
   res.send("welcome to router");
});
app.post("/refresh-token", refreshAccessToken);

app.use("/api/v1/auth", registerRouter);
app.use("/api/v1/student", studentRouter);
export default app;
