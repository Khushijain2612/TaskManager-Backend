const express= require("express");
const app= express();
const dotenv= require("dotenv");
const connectDB= require("./config/db");
const userRoutes = require("./routes/userRoutes");
const taskRoutes = require("./routes/taskRoutes");
dotenv.config();
app.use(express.json());
app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);
connectDB(process.env.MONGO_URI);
app.get("/", (req, res)=>{
    res.send("TaskApi is running");
});
app.listen(process.env.PORT,()=>{
    console.log(`server is running on ${process.env.PORT}`);
});
console.log("JWT_SECRET:", process.env.JWT_SECRET);