require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require('cookie-parser')
const connectDB = require("./config/db");
const userRouter = require("./routes/user.route")
const postRouter = require("./routes/post.route");

const app = express();
const PORT = process.env.PORT || 8001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));
app.use(cookieParser())


app.get("/", (req, res) => {
    res.send("Hello From Server");
})
app.use("/api/user", userRouter)
app.use("/api/post", postRouter);


connectDB();
app.listen(PORT, () => {
    console.log("Server is running on", PORT);
})