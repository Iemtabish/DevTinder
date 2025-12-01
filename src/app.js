const express = require("express");

const app = express();

app.use("/admin", (req, res, next) => {
  const token = "Tabish";
  const authorized = token === "Tabish";
  if (!authorized) {
    res.send("Unauthorized access");
  } else {
    next();
  }
});

app.get("/admin/getAllData", (req, res) => {
  res.send("Access Granted");
}),

  app.get("/admin/deleteAllData", (req, res) => {
    res.send("User Deleted")
  });

app.listen(3000, () => {
  console.log("Welcome to the server");
});
