const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const path = require("path");

const authrouter = require("./Routes/auth.router");
const postrouter = require("./Routes/post.router");
const userrouter = require("./Routes/user.router");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/auth", authrouter);
app.use("/api/posts", postrouter);
app.use("/api/user", userrouter);

app.use(express.static(path.join(__dirname, "public/dist")));

app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public"));
});

module.exports = app;