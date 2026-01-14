const express = require("express");

const app = express();
const {adminAuth, userAuth} = require("../middlewares/auth.js");

app.use("/admin", adminAuth);
app.use("user", userAuth)

app.get("/admin/getAllData", (req, res) => {
  res.send("Access Granted");
}),

app.get("/user/yaya", userAuth, (req, res) => {
  res.send("Access Granted");
});

  app.get("/admin/deleteAllData", (req, res) => {
    res.send("User Deleted")
  });

app.listen(3000, () => {
  console.log("Welcome to the server");
});
 