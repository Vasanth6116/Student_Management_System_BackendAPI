import dotenv from "dotenv";
import app from "./app.js";
import connectDb from "./db/connect.js";
//import connectDb from "./db/connection.js";
dotenv.config({
   path: "./.env",
});
const port = process.env.PORT || 3000; //if the port avail use that or use 3000
//connecting to the database if connrcted start the server
connectDb()
   .then(() => {
      app.listen(port, () => {
         console.log(`app listening at port http://localhost:${port}`);
      });
   })
   .catch((err) => {
      console.error("mongo connection error", err);
      process.exit(1);
   });
