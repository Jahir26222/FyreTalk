import express from "express"
import dotenv from "dotenv"
import authRoutes from "./routes/auth.route.js"
import messageRoutes from "./routes/message.route.js"

dotenv.config();
const app = express();
const port = process.env.PORT || 7000;

app.use("/api/auth", authRoutes);
app.use("/api/message", messageRoutes);


app.listen(port, ()=>{
   console.log(`app running successfully on port ${port}`);
   
})