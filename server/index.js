const express = require("express");

// app create by express
const application = express();

// port define
const port = process.env.PORT || 2040;

application.get("/", (req, res) => {
  res.send("hello user manager");
});

application.listen(port, () => {
  console.log("server is running on...", port);
});
