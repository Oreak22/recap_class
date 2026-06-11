const express = require("express");
const app = express();
require("dotenv").config();
const ejs = require("ejs");

const port = process.env.port;
console.log(port);
const userRouter = require("./routes/user.route");

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/api", userRouter);

app.get("/api/user", (req, res) => {
  res.send("Hello World!");
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
